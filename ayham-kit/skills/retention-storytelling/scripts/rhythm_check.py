#!/usr/bin/env python3
"""rhythm_check.py - the "jagged edge" check for scripts, plus connector and hook-teaser flags.

Puts every sentence on its own line with a bar for its word count, so you can see whether
sentence lengths vary (good: jagged) or drone at the same length (bad: flat edge). It also:
  * flags monotone runs (N+ consecutive sentences of near-identical length),
  * flags very long sentences (breath/clarity check),
  * counts "and then" joins vs "but" / "therefore" joins (English + spoken/standard Arabic),
  * flags opaque hook teasers ("you won't believe...", "مش رح تصدق...") - loudly if in the opening.

Ignored as non-spoken: lines starting with '#', '>', '|', and text inside [ ] or { }.
Connector and teaser matching is keyword-based and approximate (e.g. "so" and "بس" have
other meanings); treat the counts as pointers to lines worth re-reading, not verdicts.

Usage:
  python rhythm_check.py SCRIPT.md [--run 4] [--tolerance 2] [--long 30] [--paragraphs] [--json]
  python rhythm_check.py - < script.txt
"""
import argparse
import json
import re
import statistics
import sys

AND_THEN = [
    r"\band then\b", r"\bafter that\b", r"\bafterwards\b",
    r"\bو?بعدين\b", r"\bو?بعد هيك\b", r"\bو?بعدها\b", r"\bثم\b", r"\bو?بعد ذلك\b",
]
BUT = [
    r"\bbut\b", r"\bhowever\b", r"\bexcept\b", r"\bunless\b", r"\bthe problem (?:is|was)\b",
    r"\bو?بس\b", r"\bو?لكن\b", r"\bإلا إن[وه]?\b", r"\bالا ان[وه]?\b", r"\bإلا أن\b",
    r"\bالمشكلة\b", r"\bبينما\b",
]
THEREFORE = [
    r"\btherefore\b", r"\bso\b", r"\bwhich (?:means|meant)\b", r"\b(?:that's|that is|which is) why\b",
    r"\bas a result\b", r"\bbecause of that\b",
    r"\bلهيك\b", r"\bم?ن?شان هيك\b", r"\bعشان هيك\b", r"\bعلشان كد[هة]\b", r"\bعشان كد[هة]\b",
    r"\bلذلك\b", r"\bو?بالتالي\b", r"\bفبالتالي\b",
]
TEASERS = [
    r"you won'?t believe", r"you will not believe", r"you(?:'re| are) not going to believe",
    r"you'?ll never guess", r"wait (?:till|until) you see", r"something crazy",
    r"this changes everything", r"things were about to change", r"blow your mind",
    r"(?:مش|ما|مو) ?رح ت?صدق", r"مش هتصدق", r"لن تصدق", r"رح تنصدم", r"ستُ?صدم", r"ستنصدم",
    r"شي مجنون", r"شيء مجنون", r"رح يغيّ?ر كل شي", r"سيغيّ?ر كل شيء", r"استن[ىا] (?:لـ?)?تشوف",
]

SENT_SPLIT = re.compile(r"(?<=[.!?؟…])\s+|(?<=[!?؟…])(?=[^\s.!?؟…])")
LIST_MARKER = re.compile(r"^\s*(?:[-*•]\s+|\d+[.)]\s+)")
WORD = re.compile(r"\w", re.UNICODE)


def clean_line(line: str) -> str:
    line = re.sub(r"\[[^\]]*\]", " ", line)
    line = re.sub(r"\{[^}]*\}", " ", line)
    line = LIST_MARKER.sub("", line)
    line = re.sub(r"[*_`]+", "", line)
    return re.sub(r"\s+", " ", line).strip()


def load_units(text: str, paragraphs: bool):
    """Yield (line_no, cleaned_text) units, skipping non-spoken lines."""
    units, buf, buf_start = [], [], None
    for no, raw in enumerate(text.splitlines(), 1):
        s = raw.strip()
        if not s or s.startswith(("#", ">", "|")):
            if paragraphs and buf:
                units.append((buf_start, " ".join(buf)))
                buf, buf_start = [], None
            continue
        c = clean_line(s)
        if not c:
            continue
        if paragraphs:
            if buf_start is None:
                buf_start = no
            buf.append(c)
        else:
            units.append((no, c))
    if buf:
        units.append((buf_start, " ".join(buf)))
    return units


def split_sentences(units):
    out = []
    for no, text in units:
        for part in SENT_SPLIT.split(text):
            part = part.strip()
            if part and WORD.search(part):
                out.append((no, part))
    return out


def word_count(s: str) -> int:
    return sum(1 for tok in s.split() if WORD.search(tok))


def find(patterns, s):
    low = s.lower().replace("’", "'").replace("‘", "'")
    return [m.group(0) for p in patterns for m in re.finditer(p, low)]


def monotone_runs(counts, min_run, tol):
    runs, i, n = [], 0, len(counts)
    while i < n:
        j, lo, hi = i, counts[i], counts[i]
        while j + 1 < n and max(hi, counts[j + 1]) - min(lo, counts[j + 1]) <= tol:
            j += 1
            lo, hi = min(lo, counts[j]), max(hi, counts[j])
        if j - i + 1 >= min_run:
            runs.append((i, j))
            i = j + 1
        else:
            i += 1
    return runs


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file", help="script file (.md/.txt) or '-' for stdin")
    ap.add_argument("--run", type=int, default=4, help="min consecutive similar sentences to flag (default 4)")
    ap.add_argument("--tolerance", type=int, default=2, help="max word-count spread inside a monotone run (default 2)")
    ap.add_argument("--long", type=int, default=30, help="flag sentences longer than this many words (default 30)")
    ap.add_argument("--hook", type=int, default=3, help="sentences counted as 'the opening' for teaser warnings (default 3)")
    ap.add_argument("--paragraphs", action="store_true", help="join consecutive non-blank lines (for hard-wrapped prose)")
    ap.add_argument("--preview", type=int, default=70, help="characters of each sentence to show (default 70)")
    ap.add_argument("--no-bars", action="store_true", help="skip the per-sentence bar view")
    ap.add_argument("--json", action="store_true", help="print machine-readable JSON instead")
    a = ap.parse_args()

    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except AttributeError:
        pass

    if a.file == "-":
        text = sys.stdin.read()
    else:
        with open(a.file, encoding="utf-8-sig", errors="replace") as fh:
            text = fh.read()

    sents = split_sentences(load_units(text, a.paragraphs))
    if not sents:
        print("No spoken sentences found.")
        return 1
    counts = [word_count(s) for _, s in sents]
    runs = monotone_runs(counts, a.run, a.tolerance)
    longs = [i for i, c in enumerate(counts) if c > a.long]
    conn = {"and_then": [], "but": [], "therefore": []}
    teasers = []
    for i, (_, s) in enumerate(sents):
        for key, pats in (("and_then", AND_THEN), ("but", BUT), ("therefore", THEREFORE)):
            for hit in find(pats, s):
                conn[key].append((i, hit))
        for hit in find(TEASERS, s):
            teasers.append((i, hit))

    total = sum(counts)
    mean = statistics.mean(counts)
    sd = statistics.pstdev(counts) if len(counts) > 1 else 0.0
    cv = sd / mean if mean else 0.0
    short = sum(c <= 7 for c in counts)
    medium = sum(8 <= c <= 17 for c in counts)
    long_ = sum(c >= 18 for c in counts)
    in_runs = sum(j - i + 1 for i, j in runs)

    if a.json:
        print(json.dumps({
            "sentences": len(counts), "words": total, "mean": round(mean, 2),
            "median": statistics.median(counts), "stdev": round(sd, 2), "cv": round(cv, 3),
            "min": min(counts), "max": max(counts),
            "mix": {"short_le7": short, "medium_8_17": medium, "long_ge18": long_},
            "monotone_runs": [{"from": i + 1, "to": j + 1, "line": sents[i][0], "lengths": counts[i:j + 1]} for i, j in runs],
            "share_in_monotone_runs": round(in_runs / len(counts), 3),
            "long_sentences": [{"n": i + 1, "line": sents[i][0], "words": counts[i]} for i in longs],
            "connectors": {k: [{"n": i + 1, "line": sents[i][0], "match": h} for i, h in v] for k, v in conn.items()},
            "teasers": [{"n": i + 1, "line": sents[i][0], "match": h, "in_opening": i < a.hook} for i, h in teasers],
        }, ensure_ascii=False, indent=2))
        return 0

    run_of = {}
    for i, j in runs:
        for k in range(i, j + 1):
            run_of[k] = True

    if not a.no_bars:
        print("JAGGED-EDGE VIEW  (#  line  words  bar  sentence)   ~ = inside a monotone run, ! = long")
        width = len(str(len(counts)))
        for i, ((no, s), c) in enumerate(zip(sents, counts)):
            mark = "!" if i in longs else ("~" if i in run_of else " ")
            prev = s if len(s) <= a.preview else s[: a.preview - 1] + "…"
            print(f"{i + 1:>{width}} L{no:<4} {c:>3} {mark} {'█' * min(c, 50):<50} {prev}")
        print()

    print("STATS")
    print(f"  sentences {len(counts)} | words {total} | mean {mean:.1f} | median {statistics.median(counts)} "
          f"| stdev {sd:.1f} | CV {cv:.2f} | min {min(counts)} | max {max(counts)}")
    print(f"  mix: short (<=7) {short} ({short / len(counts):.0%}) | medium (8-17) {medium} ({medium / len(counts):.0%}) "
          f"| long (>=18) {long_} ({long_ / len(counts):.0%})")
    run_share = in_runs / len(counts)
    if cv < 0.35:
        verdict = "flat edge - lengths too uniform, rhythm will drone"
    elif run_share >= 0.15:
        verdict = "varied overall, but with monotone stretches - break up the runs listed below"
    elif cv < 0.5:
        verdict = "somewhat even - add more short punches and the occasional long build"
    else:
        verdict = "jagged (good variety)"
    print(f"  rhythm verdict: {verdict}  [heuristic: CV>=0.5 and <15% of sentences in monotone runs]")
    print()

    print(f"MONOTONE RUNS (>= {a.run} consecutive sentences within {a.tolerance} words): {len(runs)}"
          f"  ({in_runs / len(counts):.0%} of sentences)")
    for i, j in runs:
        print(f"  sentences {i + 1}-{j + 1} (from line {sents[i][0]}): lengths {counts[i:j + 1]}")
    print()

    print(f"LONG SENTENCES (> {a.long} words): {len(longs)}")
    for i in longs:
        print(f"  #{i + 1} line {sents[i][0]}: {counts[i]} words")
    print()

    at, b, t = len(conn["and_then"]), len(conn["but"]), len(conn["therefore"])
    print(f"CONNECTORS (approximate): and-then {at} | but {b} | therefore {t}")
    if at:
        print("  'and then' joins to re-check (replace with BUT / THEREFORE or a re-hook):")
        for i, h in conn["and_then"]:
            print(f"    #{i + 1} line {sents[i][0]}: \"{h}\"")
    if b + t == 0:
        print("  no but/therefore joins found - the story may be a list of events, not a dance")
    print()

    print(f"OPAQUE TEASERS: {len(teasers)}")
    for i, h in teasers:
        where = "IN THE OPENING - replace with the specific what + why" if i < a.hook else "mid-script"
        print(f"  #{i + 1} line {sents[i][0]}: \"{h}\"  [{where}]")
    return 0


if __name__ == "__main__":
    sys.exit(main())
