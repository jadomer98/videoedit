#!/usr/bin/env python3
"""repetition_check.py - catch repetition and "AI-sounding" writing in an Arabic (or English) script.

Reports, on the SPOKEN text only (headings, [directions], {notes}, > notes and cue emoji ignored):
  1. Repeated phrases: any 4+ word sequence that appears more than once (normalised Arabic
     spelling), longest first - the main signal of a script that says the same thing twice.
  2. Repeated sentence openers: the first two words of sentences used 3+ times.
  3. Most frequent content words (stop-words removed) - review the top ones for overuse.
  4. AI-isms / clichés: a list of stock phrases in Arabic and English that make a script sound
     machine-written or like a school essay (counts + lines).
  5. Crutch counters: "تخيّل", "مو بس … (بل|كمان)", "يعني", "حرفياً", "بصراحة" per 1,000 words.

It's a reviewing aid: every hit is a line to re-read, not an automatic error (a deliberate
callback can repeat a phrase on purpose). Exit code 0 always.

Usage: python repetition_check.py SCRIPT.md [--min-n 4] [--top 25]
"""
import argparse
import collections
import re
import sys
import unicodedata

DIAC = re.compile(r'[ً-ْٰـ]')
CUE = re.compile(r'[\U0001F300-\U0001FAFF☀-➿⏩-⏺⬀-⯿️─-╿]')

STOP = set('''و في من على عن إلى الى لـ ل ب بـ ك هاد هاي هيك هون هنيك هلّق هلق هو هي هنّي هني انا أنا إنت انت انتو إنتو
نحنا نحنا احنا إحنا يلي اللي الي إنّو انو إنو أنو ما مو لا لأ إي اي بس كمان كتير شي شو ليش كيف وين مين قدّيش قديش
كان كانت كانو صار صارت عم رح راح بدّو بدو بدي بدّي بدك فيه في فيك فيني يعني طيب لك يا مع عند عندو عندها تبع تبعو
the a an and or but of to in on at for with is are was were be it this that you i we they he she not so as by from'''.split())

AI_ISMS = [
    # Arabic essay / machine-translation stock phrases
    'في عالم', 'عالم مليء', 'لا شك', 'لا شكّ', 'مما لا شك فيه', 'في الختام', 'ختاماً', 'ختاما', 'في نهاية المطاف',
    'على حد سواء', 'أكثر من أي وقت مضى', 'اكثر من اي وقت مضى', 'نقلة نوعية', 'ثورة حقيقية', 'يفتح الباب', 'فتح الباب أمام',
    'حجر الأساس', 'قواعد اللعبة', 'سلاح ذو حدين', 'سلاح ذو حدّين', 'مستقبل مشرق', 'المستقبل بين إيدينا', 'رحلة مثيرة',
    'دعونا', 'هيا بنا', 'سنتعرف', 'سنكتشف', 'سوف', 'يُعد', 'يعد من', 'يعتبر', 'يُعتبر', 'قام بـ', 'قام ب', 'يتم',
    'بشكل كبير', 'بشكل ملحوظ', 'الجدير بالذكر', 'جدير بالذكر', 'هل تساءلت يوماً', 'هل تساءلت يوما', 'صدق أو لا تصدق',
    'الحقيقة الصادمة', 'ما سيصدمك', 'رح تنصدم', 'مش رح تصدق', 'ما رح تصدق', 'حرفياً', 'على الرغم من أن', 'بالإضافة إلى ذلك',
    # English
    'delve', 'tapestry', 'game-changer', 'game changer', "in today's world", 'it is important to note', "it's important to note",
    'let\'s dive in', 'buckle up', 'journey', 'unlock the', 'not just', 'in conclusion', 'ever-evolving', 'navigate the',
]
CRUTCHES = {
    'تخيّل/تخيل': r'\bتخي[ّ]?ل(?:و|وا)?\b',
    'مو بس…(بل|كمان)': r'\bمو بس\b',
    'يعني': r'\bيعني\b',
    'بصراحة': r'\bبصراح[ةه]\b',
    'حرفياً': r'\bحرفي[اًا]+\b',
}


def norm(s):
    s = unicodedata.normalize('NFKC', s)
    s = DIAC.sub('', s)
    s = re.sub('[أإآ]', 'ا', s).replace('ة', 'ه').replace('ى', 'ي')
    return s.lower()


def spoken_lines(text):
    text = re.sub(r'<!--.*?-->', ' ', text, flags=re.S)
    out = []
    for no, line in enumerate(text.splitlines(), 1):
        s = line.strip()
        if not s or s.startswith(('#', '>', '|')):
            continue
        s = re.sub(r'\[[^\]]*\]', ' ', s)
        s = re.sub(r'\{[^}]*\}', ' ', s)
        s = CUE.sub(' ', s)
        s = re.sub(r'[*_`«»"“”]', ' ', s)
        s = re.sub(r'\s+', ' ', s).strip()
        if s:
            out.append((no, s))
    return out


def tokens(s):
    return [t for t in re.findall(r'\w+', norm(s)) if t]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('file')
    ap.add_argument('--min-n', type=int, default=4)
    ap.add_argument('--top', type=int, default=25)
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    text = open(a.file, encoding='utf-8-sig').read()
    lines = spoken_lines(text)

    seq = []  # (token, line_no)
    for no, s in lines:
        seq += [(t, no) for t in tokens(s)]
    words = [t for t, _ in seq]
    total = len(words) or 1
    print(f'SPOKEN WORDS (approx): {len(words)}\n')

    # 1. repeated n-grams, longest first, suppress sub-grams of longer repeats
    print(f'1) REPEATED PHRASES ({a.min_n}+ words, more than once)')
    found, covered = [], set()
    for n in range(12, a.min_n - 1, -1):
        pos = collections.defaultdict(list)
        for i in range(len(seq) - n + 1):
            gram = tuple(words[i:i + n])
            if all(g in STOP for g in gram):
                continue
            pos[gram].append(i)
        for gram, idx in pos.items():
            if len(idx) < 2:
                continue
            if any(all((j + k) in covered for k in range(n)) for j in idx):
                continue
            for j in idx:
                covered.update(range(j, j + n))
            found.append((n, gram, [seq[j][1] for j in idx]))
    if not found:
        print('   none')
    for n, gram, where in found[:a.top]:
        print(f'   [{n}w x{len(where)}] "{" ".join(gram)}"  lines {where}')
    print()

    # 2. sentence openers
    print('2) REPEATED SENTENCE OPENERS (first two words, 3+ times)')
    openers = collections.Counter()
    where_open = collections.defaultdict(list)
    for no, s in lines:
        for sent in re.split(r'(?<=[.!?؟…])\s+', s):
            tk = tokens(sent)
            if len(tk) >= 2:
                key = ' '.join(tk[:2])
                openers[key] += 1
                where_open[key].append(no)
    hits = [(k, c) for k, c in openers.most_common() if c >= 3]
    print('   none' if not hits else '')
    for k, c in hits[:a.top]:
        print(f'   x{c} "{k}…"  lines {where_open[k][:12]}')
    print()

    # 3. content words
    print('3) MOST FREQUENT CONTENT WORDS (per 1,000)')
    cw = collections.Counter(w for w in words if w not in STOP and len(w) > 2 and not w.isdigit())
    print('   ' + ' · '.join(f'{w} {c} ({c * 1000 / total:.1f})' for w, c in cw.most_common(20)))
    print()

    # 4. AI-isms
    print('4) AI-ISMS / CLICHÉS')
    any_hit = False
    for phrase in AI_ISMS:
        p = norm(phrase).strip()
        # whole-word match, so "تم" doesn't fire inside "معتم" and "سوف" not inside "فيلسوف"
        pat = re.compile(r'(?<!\w)' + re.escape(p) + r'(?!\w)')
        ln = [no for no, s in lines if pat.search(norm(s))]
        if ln:
            any_hit = True
            print(f'   "{phrase}" x{len(ln)}  lines {ln[:10]}')
    if not any_hit:
        print('   none')
    print()

    # 5. crutches
    print('5) CRUTCH WORDS (per 1,000 words; review if high)')
    for label, pat in CRUTCHES.items():
        c = sum(len(re.findall(pat, s)) for _, s in lines)
        print(f'   {label}: {c} ({c * 1000 / total:.1f})')
    return 0


if __name__ == '__main__':
    sys.exit(main())
