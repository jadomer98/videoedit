#!/usr/bin/env python3
"""YouTube metadata helper for coverage checks and outlier scans (metadata only; never downloads media).
Needs the yt_dlp module. On this PC run it with Agent Reach's bundled interpreter:
  "C:\\Users\\Ayham\\AppData\\Roaming\\uv\\tools\\agent-reach\\Scripts\\python.exe" yt_search.py ...

  search  "query 1" "query 2" ... [--n 20] [--out file.json]
      Direct YouTube search per query, deduplicated by video ID (records which queries found each ID).
  verify  -- ID [ID ...]      (put `--` before IDs: some YouTube IDs start with '-')
      Per video: original spoken language ('language' field; '<lang>-orig' ASR tracks also appear for YouTube's
      AI auto-dubbed audio tracks, so many '-orig' keys = dubbed versions, not the original language),
      upload date, duration, views, channel ID, original title, start of description.
      Search results can show MACHINE-TRANSLATED titles, so never judge language from the title script.
  outliers @handle [@handle ...] [--n 30]
      Last N uploads per channel; ratio = views / channel median of those N. Flat lists have no dates and a
      single snapshot cannot show growth: verify dates of interesting rows with `verify`.
  titles @handle [--n 0]
      Dump a channel's Videos-tab titles (dedup check against a channel's back catalogue).
"""
import argparse, json, statistics, sys, time
try:
    import yt_dlp
except ImportError:
    sys.exit('yt_dlp not importable: run with Agent Reach\'s python (see docstring) or `pip install yt-dlp`.')

FLAT = {'extract_flat': True, 'quiet': True, 'no_warnings': True}


def search(queries, n, out):
    seen = {}
    with yt_dlp.YoutubeDL(FLAT) as y:
        for q in queries:
            for e in (y.extract_info(f'ytsearch{n}:{q}', download=False).get('entries') or []):
                if e and e.get('id'):
                    v = seen.setdefault(e['id'], {'id': e['id'], 'title': e.get('title'), 'channel': e.get('channel') or e.get('uploader'),
                                                  'channel_id': e.get('channel_id'), 'views': e.get('view_count'),
                                                  'dur_min': round((e.get('duration') or 0) / 60, 1), 'queries': []})
                    v['queries'].append(q)
            time.sleep(2)
    rows = sorted(seen.values(), key=lambda v: (-len(v['queries']), -(v['views'] or 0)))
    if out:
        json.dump(rows, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    for v in rows:
        print(f"{v['id']}\t{len(v['queries'])}q\t{v['views']}\t{v['dur_min']}m\t{v['channel']}\t{v['title']}")


def verify(ids):
    with yt_dlp.YoutubeDL({'skip_download': True, 'quiet': True, 'no_warnings': True}) as y:
        for vid in ids:
            try:
                i = y.extract_info(f'https://www.youtube.com/watch?v={vid}', download=False)
            except Exception as ex:
                print(f'{vid}\tERROR\t{str(ex)[:100]}'); continue
            orig = sorted(k for k in (i.get('automatic_captions') or {}) if k.endswith('-orig'))
            lang = (i.get('language') or '').split('-')[0]
            # 'language' = original spoken language. Several '-orig' tracks = YouTube AI auto-dubbed audio tracks.
            spoken = lang or (orig[0][:-5].split('-')[0] if len(orig) == 1 else 'unknown')
            print(json.dumps({'id': vid, 'spoken': spoken, 'arabic_autodub': 'ar-orig' in orig and spoken != 'ar',
                              'audio_tracks': len(orig), 'orig_asr': orig, 'language': i.get('language'),
                              'manual_subs': sorted(i.get('subtitles') or {}), 'date': i.get('upload_date'),
                              'dur_min': round((i.get('duration') or 0) / 60, 1), 'views': i.get('view_count'),
                              'channel': i.get('channel'), 'channel_id': i.get('channel_id'), 'title': i.get('title'),
                              'desc': (i.get('description') or '')[:200].replace('\n', ' ')}, ensure_ascii=False))
            time.sleep(1.2)


def outliers(handles, n):
    with yt_dlp.YoutubeDL({**FLAT, 'playlistend': n}) as y:
        for h in handles:
            info = y.extract_info(f'https://www.youtube.com/{h}/videos', download=False)
            ents = [e for e in info.get('entries', []) if e.get('view_count')]
            if not ents:
                continue
            med = statistics.median(e['view_count'] for e in ents)
            for r, e in enumerate(ents):
                print(f"{round(e['view_count'] / med, 2)}x\trank{r}\t{e['view_count']}\t{info.get('channel')}\t{e['id']}\t{e.get('title')}")
            time.sleep(1.5)


def titles(handle, n):
    opts = dict(FLAT)
    if n:
        opts['playlistend'] = n
    with yt_dlp.YoutubeDL(opts) as y:
        info = y.extract_info(f'https://www.youtube.com/{handle}/videos', download=False)
        for e in info.get('entries', []):
            print(f"{e.get('id')}\t{e.get('title')}")


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('mode', choices=['search', 'verify', 'outliers', 'titles'])
    ap.add_argument('args', nargs='+')
    ap.add_argument('--n', type=int, default=20)
    ap.add_argument('--out')
    a = ap.parse_args()
    {'search': lambda: search(a.args, a.n, a.out), 'verify': lambda: verify(a.args),
     'outliers': lambda: outliers(a.args, a.n), 'titles': lambda: titles(a.args[0], a.n)}[a.mode]()
