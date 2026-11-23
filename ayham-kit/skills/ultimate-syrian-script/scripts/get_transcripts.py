#!/usr/bin/env python3
"""get_transcripts.py - download YouTube transcripts (any language) as compact, timestamped text.

For each video ID it picks, in order: manual subtitles in the video's original language,
automatic captions in the original language ('<lang>-orig' or '<lang>'), then English
(manual, then automatic). It merges caption events into ~30-second paragraphs so long videos
stay readable, and writes one file per video with a header (title, URL, channel, date, views,
duration, transcript language). Metadata + captions only; never downloads media.

Usage (needs yt_dlp; on this PC use Agent Reach's interpreter):
  "C:\\Users\\Ayham\\AppData\\Roaming\\uv\\tools\\agent-reach\\Scripts\\python.exe" get_transcripts.py OUT_DIR -- ID [ID ...]
  options: --block 30  (seconds per paragraph)   --prefer en  (force a language first)
Put `--` before IDs because some IDs start with '-'.
"""
import argparse
import json
import re
import sys
import urllib.request

import yt_dlp


def pick_track(info, prefer=None):
    orig = (info.get('language') or '').split('-')[0] or None
    manual = info.get('subtitles') or {}
    auto = info.get('automatic_captions') or {}
    order = []
    for lang in [prefer, orig, 'en']:
        if not lang:
            continue
        order += [('manual', manual, k) for k in manual if k == lang or k.startswith(lang + '-')]
        order += [('auto', auto, k) for k in (f'{lang}-orig', lang) if k in auto]
    for kind, src, key in order:
        tracks = src.get(key) or []
        j = next((t for t in tracks if t.get('ext') == 'json3'), None)
        if j:
            return kind, key, j['url']
    return None, None, None


def fetch_events(url):
    data = json.loads(urllib.request.urlopen(url, timeout=60).read().decode('utf-8'))
    out = []
    for ev in data.get('events', []):
        segs = ev.get('segs')
        if not segs:
            continue
        txt = ''.join(s.get('utf8', '') for s in segs).replace('\n', ' ').strip()
        if txt:
            out.append((ev.get('tStartMs', 0) / 1000.0, txt))
    return out


def merge(events, block):
    paras, cur, start, last = [], [], None, None
    for t, txt in events:
        if txt == last:
            continue
        last = txt
        if start is None:
            start = t
        if t - start >= block and cur:
            paras.append((start, ' '.join(cur)))
            cur, start = [], t
        cur.append(txt)
    if cur:
        paras.append((start, ' '.join(cur)))
    return paras


def stamp(sec):
    sec = int(sec)
    h, m, s = sec // 3600, (sec % 3600) // 60, sec % 60
    return f'{h}:{m:02d}:{s:02d}' if h else f'{m:02d}:{s:02d}'


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('out_dir')
    ap.add_argument('ids', nargs='+')
    ap.add_argument('--block', type=int, default=30)
    ap.add_argument('--prefer')
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    for vid in a.ids:
        try:
            with yt_dlp.YoutubeDL({'quiet': True, 'skip_download': True, 'no_warnings': True}) as y:
                info = y.extract_info(f'https://www.youtube.com/watch?v={vid}', download=False)
            kind, key, url = pick_track(info, a.prefer)
            if not url:
                print(f'{vid}\tNO TRANSCRIPT\t{info.get("title")}')
                continue
            paras = merge(fetch_events(url), a.block)
            words = sum(len(p.split()) for _, p in paras)
            path = f'{a.out_dir}/{vid}.txt'
            with open(path, 'w', encoding='utf-8') as fh:
                fh.write(f'TITLE: {info.get("title")}\nURL: https://www.youtube.com/watch?v={vid}\n'
                         f'CHANNEL: {info.get("channel")}\nDATE: {info.get("upload_date")}\n'
                         f'VIEWS: {info.get("view_count")}\nDURATION_MIN: {round((info.get("duration") or 0) / 60, 1)}\n'
                         f'TRANSCRIPT: {kind} {key}\nWORDS: {words}\n\n')
                fh.write('\n'.join('[' + stamp(t) + '] ' + re.sub(r'\s+', ' ', p) for t, p in paras))
            print(f'{vid}\t{kind} {key}\t{words} words\t{info.get("upload_date")}\t{info.get("view_count")} views\t{info.get("title")}')
        except Exception as ex:  # keep going on one bad video
            print(f'{vid}\tERROR\t{str(ex)[:150]}')


if __name__ == '__main__':
    main()
