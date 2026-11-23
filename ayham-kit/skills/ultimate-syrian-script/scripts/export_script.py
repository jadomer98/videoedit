#!/usr/bin/env python3
"""export_script.py - turn the working script (script-master.md) into the user's two final files.

Writes next to --out-dir (default: the master's parent folder if the master sits in /working, else
the master's folder):
  script.md   readable script: section headings, visual notes in italics, delivery cues as
              English labels in brackets, NO sources/notes, NO emoji
  script.txt  ready to copy-paste into the teleprompter: spoken words + cue labels only

Layout (both files):
  * every sentence starts on a new line and is followed by an empty line, so it's always clear
    where a sentence ends;
  * a sentence longer than --wrap words is broken at commas / colons / "…" onto separate lines
    WITHOUT an empty line between the parts (it's still one sentence);
  * a tone cue is printed on its own line right above the sentence it applies to;
    (Pause) and (Breathe) stand alone between sentences.
Cue emoji in the master -> Arabic labels: ⏸ (وقفة)  🫁 (خود نفس)  🤫 (غموض)  🔥 (حماس)
  ⚡ (أسرع)  🐢 (على مهل)  😏 (مزح)  ❓ (سؤال)  ❗ (شدّد)   [user: no English anywhere, 2026-11-04]
Removed: {sources/notes} (an {اختياري: …} placeholder is kept in script.md as an italic note),
  > note lines, <!-- -->, markdown marks. Lines that start with an English word get an invisible
  right-to-left mark so mixed Arabic/English lines display in the right order.
Checks: warns about digits left in spoken text (numbers must be written as words) and any emoji.

Usage: python export_script.py working/script-master.md [--wrap 8] [--out-dir DIR] [--name script]
"""
import argparse
import os
import re
import sys

LABELS = {'⏸': 'وقفة', '🫁': 'خود نفس', '🤫': 'غموض', '🔥': 'حماس', '⚡': 'أسرع',
          '🐢': 'على مهل', '😏': 'مزح', '❓': 'سؤال', '❗': 'شدّد'}
CUE_RE = re.compile('(' + '|'.join(map(re.escape, LABELS)) + ')️?')
ANY_EMOJI = re.compile('[\U0001F300-\U0001FAFF☀-➿⏩-⏺⬀-⯿️]')
RLM = '‏'


def rtl_fix(line):
    m = re.search(r'[A-Za-z؀-ۿ]', line)
    if m and re.match(r'[A-Za-z]', m.group(0)) and re.search(r'[؀-ۿ]', line):
        return RLM + line
    return line


def sentences(par):
    return [s.strip() for s in re.split(r'(?<=[.!?؟])\s+', par) if s.strip()]


def chunks(sent, wrap):
    if len(sent.split()) <= wrap:
        return [sent]
    parts = [p.strip() for p in re.split(r'(?<=[،,:…])\s+', sent) if p.strip()]
    # glue tiny fragments (1-2 words) onto the previous part so lines stay meaningful
    out = []
    for p in parts:
        if out and len(p.split()) <= 2:
            out[-1] = out[-1] + ' ' + p
        else:
            out.append(p)
    return out


def parse(master_lines):
    """Yield blocks: ('h', title) ('v', visual) ('opt', note) ('cue', label) ('s', [lines])."""
    text = re.sub(r'<!--.*?-->', ' ', '\n'.join(master_lines), flags=re.S)
    for raw in text.splitlines():
        s = raw.strip()
        if not s or s.startswith(('>', '|')):
            continue
        if s.startswith('#'):
            yield ('h', s.lstrip('#').strip())
            continue
        if re.fullmatch(r'\[[^\]]*\]', s):
            yield ('v', s)
            continue
        if re.fullmatch(r'\{[^}]*\}', s):
            if s.startswith('{اختياري'):
                yield ('opt', s.strip('{}'))
            continue
        s = re.sub(r'\{[^}]*\}', ' ', s)
        s = re.sub(r'\[[^\]]*\]', ' ', s)
        s = re.sub(r'[*_`«»"“”]', '', s)
        s = re.sub(r'\s+', ' ', s).strip()
        if not s:
            continue
        lead = CUE_RE.match(s)
        if lead and not CUE_RE.sub('', s).strip():
            for m in CUE_RE.finditer(s):
                yield ('cue', LABELS[m.group(1)])
            continue
        if lead:
            yield ('cue', LABELS[lead.group(1)])
            s = s[lead.end():].strip()
        s = CUE_RE.sub('', s).strip()
        for sent in sentences(s):
            yield ('s', sent)


def render(blocks, md, wrap):
    out = []
    first_heading = True
    for kind, val in blocks:
        if kind == 'h':
            if md:
                out += ['' if first_heading else '\n', f'## {val}', '']
            else:
                out += ['', ''] if not first_heading else []
            first_heading = False
        elif kind == 'v':
            if md:
                out += [f'*{val}*', '']
        elif kind == 'opt':
            if md:
                out += [f'*({val})*', '']
        elif kind == 'cue':
            label = f'({val})'
            if val in ('وقفة', 'خود نفس'):
                out += [f'**{label}**' if md else label, '']
            else:
                out.append(f'**{label}**' + ('  ' if md else '') if md else label)
        else:
            lines = [rtl_fix(x) for x in chunks(val, wrap)]
            sep = '  \n' if md else '\n'
            out += [sep.join(lines), '']
    txt = '\n'.join(out)
    return re.sub(r'\n{5,}', '\n\n\n\n', txt).strip() + '\n'


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('master')
    ap.add_argument('--wrap', type=int, default=8)
    ap.add_argument('--out-dir')
    ap.add_argument('--name', default='script')
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    src = open(a.master, encoding='utf-8-sig').read().splitlines()
    blocks = list(parse(src))
    mdir = os.path.dirname(os.path.abspath(a.master))
    out_dir = a.out_dir or (os.path.dirname(mdir) if os.path.basename(mdir) == 'working' else mdir)
    p_md = os.path.join(out_dir, f'{a.name}.md')
    p_txt = os.path.join(out_dir, f'{a.name}.txt')
    if os.path.abspath(p_md) == os.path.abspath(a.master):
        sys.exit('refusing to overwrite the master; keep the master in a working/ folder or pass --name')
    md_txt, plain = render(blocks, True, a.wrap), render(blocks, False, a.wrap)
    with open(p_md, 'w', encoding='utf-8') as fh:
        fh.write(md_txt)
    with open(p_txt, 'w', encoding='utf-8') as fh:
        fh.write(plain)
    sents = [v for k, v in blocks if k == 's']
    cues = {}
    for k, v in blocks:
        if k == 'cue':
            cues[v] = cues.get(v, 0) + 1
    print(f'wrote {p_md}\nwrote {p_txt}')
    print(f'sentences: {len(sents)} | cues: ' + ', '.join(f'{k} {n}' for k, n in sorted(cues.items(), key=lambda x: -x[1])))
    for label, body in (('script.md', md_txt), ('script.txt', plain)):
        # a digit is fine inside an English name (P1, Formula 1, Beinao-1) and in visual notes
        digits = [ln for ln in body.splitlines()
                  if not ln.startswith(('##', '*['))
                  and re.search(r'[0-9٠-٩]', re.sub(r'[A-Za-z][A-Za-z\-]*\s?-?[0-9]+', '', ln))]
        emo = ANY_EMOJI.findall(body)
        print(f'{label}: digits-in-lines {len(digits)} | emoji {len(emo)} | braces {body.count("{")}')
        for ln in digits[:5]:
            print('   digit:', ln[:80])
    return 0


if __name__ == '__main__':
    sys.exit(main())
