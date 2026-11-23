#!/usr/bin/env python3
"""Spoken-word counter for Arabic (and mixed Arabic/English) voiceover scripts and cleaned captions.

ONE method, used for the reference-channel transcripts AND for new scripts, so the numbers compare:
  1. Remove non-spoken material (see strip_non_spoken): [bracketed] directions/labels, {notes},
     <!-- comments -->, markdown headings (#), note lines (> , NOTE:, SOURCE:, ملاحظة:, مصدر:),
     timestamps (00:12 / 1:02:03), URLs.
  2. Unicode NFKC normalisation; delete tatweel (U+0640) and zero-width/bidi control characters.
  3. Split on whitespace.
  4. Count a token only if it contains at least one letter or digit (Unicode category L* or N*).
     Standalone punctuation, '>>' speaker markers and lone diacritics are not words.
  5. Attached Arabic particles stay as written: "وبالتالي", "بالبيت", "عالأرض" = 1 word each.
     Nothing is split or merged beyond whitespace.

Usage:
  python word_count.py FILE [--target N] [--wpm 155,170] [--json]
  python word_count.py - < script.txt
  python word_count.py --text "شو القصة؟ خلّينا نشوف"
Options:
  --raw     count FILE as-is (skip strip_non_spoken), e.g. for already-clean caption text
  --target  report difference from a target whole-word count
  --wpm     comma list of words-per-minute rates for runtime estimates
Exit code 0 always (it is a measuring tool, not a gate).
"""
import argparse, json, re, sys, unicodedata

ZW = dict.fromkeys(map(ord, 'ـ​‌‍‎‏‪‫‬‭‮'
                       '⁦⁧⁨⁩﻿'), None)
NOTE_LINE = re.compile(r'^\s*(#|>(?!>)|//|NOTE:|SOURCE:|SOURCES:|REF:|ملاحظة\s*:|مصدر\s*:|المصادر\s*:)', re.I)
TIMESTAMP = re.compile(r'(?<!\d)(\d{1,2}:)?\d{1,2}:\d{2}(?!\d)')
URL = re.compile(r'https?://\S+|www\.\S+')


def strip_non_spoken(text: str) -> str:
    """Remove everything that is not voiceover. Keep spoken lines intact."""
    text = re.sub(r'<!--.*?-->', ' ', text, flags=re.S)
    text = re.sub(r'\[[^\]]*\]', ' ', text)          # [stage direction], [موسيقى], [B-roll: ...]
    text = re.sub(r'\{[^}]*\}', ' ', text)           # {editor note}
    kept = []
    for line in text.splitlines():
        if NOTE_LINE.match(line):
            continue
        kept.append(line)
    text = '\n'.join(kept)
    text = URL.sub(' ', text)
    text = TIMESTAMP.sub(' ', text)
    return text


def normalise(text: str) -> str:
    return unicodedata.normalize('NFKC', text).translate(ZW)


def is_word(tok: str) -> bool:
    return any(unicodedata.category(ch)[0] in 'LN' for ch in tok)


def words(text: str, raw: bool = False):
    if not raw:
        text = strip_non_spoken(text)
    return [t for t in normalise(text).split() if is_word(t)]


def count(text: str, raw: bool = False) -> int:
    return len(words(text, raw))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('file', nargs='?', help='UTF-8 text file, or - for stdin')
    ap.add_argument('--text', help='count this string instead of a file')
    ap.add_argument('--raw', action='store_true')
    ap.add_argument('--target', type=int)
    ap.add_argument('--wpm', default='')
    ap.add_argument('--json', action='store_true')
    a = ap.parse_args()
    if a.text is not None:
        src = a.text
    elif a.file in (None, '-'):
        src = sys.stdin.read()
    else:
        src = open(a.file, encoding='utf-8-sig').read()
    n = count(src, a.raw)
    out = {'spoken_words': n}
    if a.target is not None:
        out['target'] = a.target
        out['difference'] = n - a.target
    if a.wpm:
        out['runtime_min'] = {w: round(n / float(w), 1) for w in a.wpm.split(',') if w.strip()}
    if a.json:
        print(json.dumps(out, ensure_ascii=False))
    else:
        for k, v in out.items():
            print(f'{k}: {v}')


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    main()
