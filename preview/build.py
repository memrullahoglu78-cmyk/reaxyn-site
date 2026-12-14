"""Builds a single-file clickable preview (preview/dist/index.html) from the site's data, texts and CSS.
Run: node --experimental-strip-types --no-warnings preview/export-data.mts > /tmp/dict.json && python3 preview/build.py /tmp/dict.json"""
import base64, csv, json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
meta = json.load(open(sys.argv[1]))
def uri(rel):
    return 'data:image/svg+xml;base64,' + base64.b64encode(open(os.path.join(root, 'public', rel.lstrip('/')), 'rb').read()).decode()
cats = [{'slug': r['slug'], 'name': {'tr': r['name_tr'], 'en': r['name_en']}, 'desc': {'tr': r['desc_tr'], 'en': r['desc_en']},
         'image': {l: uri(r['image'].replace('{lang}', l)) for l in ('tr', 'en')} if r.get('image') else None,
         'theme': 'light' if r.get('theme') == 'light' else 'dark',
         'apps': {'tr': [a for a in (r.get('apps_tr') or '').split('|') if a], 'en': [a for a in (r.get('apps_en') or '').split('|') if a]}}
        for r in csv.DictReader(open(os.path.join(root, 'data/categories.csv'), encoding='utf-8'))]
prods = []
for r in csv.DictReader(open(os.path.join(root, 'data/products.csv'), encoding='utf-8')):
    sizes = [s.strip() for s in r['sizes'].split('|') if s.strip()]
    prices = [p.strip() for p in (r.get('prices') or '').split('|')]
    cur = (r.get('currency') or 'EUR').upper()
    svgp = os.path.join(root, 'public/structures', r['code'].lower() + '.svg')
    svg = 'data:image/svg+xml;base64,' + base64.b64encode(open(svgp, 'rb').read()).decode() if r.get('smiles') and os.path.exists(svgp) else None
    prods.append({'code': r['code'], 'category': r['category'], 'name': {'tr': r['name_tr'], 'en': r['name_en'] or r['name_tr']},
                  'description': {'tr': r['description_tr'], 'en': r['description_en'] or r['description_tr']},
                  'cas': r['cas'], 'formula': r['formula'], 'mw': r['mw'], 'purity': {'tr': r['purity'], 'en': r.get('purity_en') or r['purity']}, 'svg': svg,
                  'restricted': r['restricted'].lower() in ('1', 'true', 'evet', 'yes'),
                  'sizes': [{'size': s, 'price': float(prices[i].replace(',', '.')) if i < len(prices) and prices[i] else None, 'currency': cur} for i, s in enumerate(sizes)]})
data = {'dict': meta['dict'], 'company': meta['company'], 'version': meta.get('version', ''), 'categories': cats, 'products': prods, 'homeFluo': uri('illustrations/fluorescent-cells-home.svg')}
css = open(os.path.join(root, 'app/globals.css'), encoding='utf-8').read()
css += '\n.preview-bar{background:#FDBA74;color:#0B1F33;text-align:center;font-size:13px;font-weight:600;padding:6px}\n.site-header{top:0}\n'
js = open(os.path.join(root, 'preview/app.js'), encoding='utf-8').read()
html = f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>REAXYN site önizlemesi</title>
<meta name="claude:search" content="Clickable private preview of the REAXYN fine chemicals web shop: home page, catalog with category menu, product pages with chemical structures, quote list and request forms, in Turkish and English. Navy and orange look with a molecule logo.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body><div id="app"></div>
<script>window.__DATA__ = {json.dumps(data, ensure_ascii=False).replace('</', '<\\/')};</script>
<script>{js}</script></body></html>'''
os.makedirs(os.path.join(root, 'preview/dist'), exist_ok=True)
open(os.path.join(root, 'preview/dist/index.html'), 'w', encoding='utf-8').write(html)
print('ok', len(html))
