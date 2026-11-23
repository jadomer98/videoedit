#!/usr/bin/env python3
"""Free momentum signals for a candidate topic (stdlib only; no keys, no logins).

  python trend_check.py wiki "Optogenetics" "Karl Bushby" [--end 2026-11-02]
      English + Arabic Wikipedia daily user pageviews (Arabic page found via interlanguage link):
      last-7-day avg, previous-30-day avg, baseline avg (the ~53 days before that), peak day.
  python trend_check.py hn "supermarket fridge hack" [--days 30]
      Hacker News stories in the window (points, date, title) via the Algolia API.
  python trend_check.py gtrends US GB SA AE EG JO [--grep keyword]
      Google Trends "Trending now" RSS per country (approx. traffic for the last ~24 h).

Interpretation: Wikipedia views measure attention, not search volume; a spike that is already decaying
means the window is closing. Record the dates and numbers you report. Verified working 2026-11-03.
"""
import argparse, json, re, sys, time, urllib.error, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from datetime import date, datetime, timedelta, timezone

UA = {'User-Agent': 'syrian-youtube-scripts/1.0 (personal research script)'}


def get(url, raw=False):
    for k in range(4):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
            return data if raw else json.loads(data)
        except urllib.error.HTTPError as ex:
            if ex.code == 429 and k < 3:
                time.sleep(15 * (k + 1)); continue
            raise


def wiki(titles, end):
    E = end; S = E - timedelta(days=89)
    for t in titles:
        q = urllib.parse.urlencode({'action': 'query', 'titles': t, 'redirects': 1, 'prop': 'langlinks', 'lllang': 'ar', 'format': 'json'})
        page = next(iter(get(f'https://en.wikipedia.org/w/api.php?{q}')['query']['pages'].values()))
        out = {'topic': t, 'en_title': page.get('title'), 'ar_title': (page.get('langlinks') or [{}])[0].get('*')}
        for lang, title in (('en', out['en_title']), ('ar', out['ar_title'])):
            if not title or 'missing' in page and lang == 'en':
                continue
            tt = urllib.parse.quote(title.replace(' ', '_'), safe='')
            try:
                items = get(f'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/{lang}.wikipedia/all-access/user/{tt}/daily/{S:%Y%m%d}/{E:%Y%m%d}')['items']
            except Exception:
                continue
            s = {i['timestamp'][:8]: i['views'] for i in items}

            def avg(a, b):
                days = [(a + timedelta(d)).strftime('%Y%m%d') for d in range((b - a).days + 1)]
                return round(sum(s.get(x, 0) for x in days) / len(days), 1)
            l7 = avg(E - timedelta(6), E); p30 = avg(E - timedelta(36), E - timedelta(7)); base = avg(S, E - timedelta(37))
            pk = max(s.items(), key=lambda z: z[1]) if s else None
            out[lang] = {'last7_avg': l7, 'prev30_avg': p30, 'baseline_avg': base, 'peak': pk,
                         'last7_vs_base': round(l7 / base, 2) if base else None, 'prev30_vs_base': round(p30 / base, 2) if base else None,
                         'window': f'{S} .. {E}'}
        print(json.dumps(out, ensure_ascii=False))
        time.sleep(2.5)


def hn(query, days):
    since = int((datetime.now(timezone.utc) - timedelta(days=days)).timestamp())
    q = urllib.parse.urlencode({'query': query, 'tags': 'story', 'numericFilters': f'created_at_i>{since}', 'hitsPerPage': 20})
    for h in sorted(get(f'https://hn.algolia.com/api/v1/search?{q}')['hits'], key=lambda x: -(x.get('points') or 0)):
        print(f"{h.get('points')}\t{h['created_at'][:10]}\t{h.get('title')}\t{h.get('url')}")


def gtrends(geos, grep):
    ns = {'ht': 'https://trends.google.com/trending/rss'}
    for g in geos:
        root = ET.fromstring(get(f'https://trends.google.com/trending/rss?geo={g}', raw=True))
        for it in root.iter('item'):
            line = f"{g}\t{it.findtext('ht:approx_traffic', namespaces=ns)}\t{it.findtext('title')}\t{it.findtext('pubDate')}"
            if not grep or re.search(grep, line, re.I):
                print(line)
        time.sleep(1)


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('mode', choices=['wiki', 'hn', 'gtrends'])
    ap.add_argument('args', nargs='+')
    ap.add_argument('--end', help='last day for wiki window (YYYY-MM-DD); default = yesterday (UTC)')
    ap.add_argument('--days', type=int, default=30)
    ap.add_argument('--grep')
    a = ap.parse_args()
    if a.mode == 'wiki':
        wiki(a.args, date.fromisoformat(a.end) if a.end else date.today() - timedelta(1))
    elif a.mode == 'hn':
        hn(' '.join(a.args), a.days)
    else:
        gtrends(a.args, a.grep)
