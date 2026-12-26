"""Reassemble RiftBuild from editable sources and embedded Data Dragon assets."""
import argparse
import base64
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / 'src'
page = root / 'index.html'
old = page.read_text(encoding='utf-8')
template = (src / 'app.html').read_text(encoding='utf-8')
template = template.replace('/*CSS*/', (src / 'app.css').read_text(encoding='utf-8'))
template = template.replace('SPECTRALFONT', base64.b64encode((src / 'spectral.woff2').read_bytes()).decode())
template = template.replace('SPECTRALLICENSE', (src / 'spectral-license').read_text(encoding='utf-8'))
fonts = re.findall(r'font/ttf;base64,([A-Za-z0-9+/=]+)', old)
assert len(fonts) == 3, 'Expected three embedded fonts'
for index, font in enumerate(fonts, 1):
    template = template.replace('FONT' + str(index), font)
background = re.search(r'data:image/webp;base64,([A-Za-z0-9+/=]+)', old)[1]
template = template.replace('BACKGROUND', background)
template = template.replace('FONTLICENSE', (src / 'license').read_text(encoding='utf-8'))
raw, items = re.search(r'const C=(\{[^\n]+?\}), I=(\{[^\n]+?\});', old).groups()
champs = json.loads(raw)
catalog = json.loads(items)
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--data-dir', type=Path, help='Directory with ru_RU item.json and champion.json from Data Dragon 16.24.1')
args = parser.parse_args()
logic_file = src / 'logic.js'
logic = logic_file.read_text(encoding='utf-8')
if args.data_dir:
    def riot_data(name):
        data = json.loads((args.data_dir / name).read_text(encoding='utf-8'))
        if data['version'] != '16.24.1':
            raise ValueError(f'Unexpected Data Dragon version in {name}')
        return data['data']

    riot_items = riot_data('item.json')
    riot_champs = riot_data('champion.json')
    for key in list(catalog):
        item = riot_items.get(key)
        if not (item and item['maps'].get('11') and item['gold']['purchasable']
                and item.get('inStore', True)):
            del catalog[key]
            continue
        # Keep recipe prices separate from finished-item prices and the shop list.
        parts = [riot_items[i] for i in dict.fromkeys(item.get('from', []))
                 if riot_items[i]['gold']['purchasable'] and riot_items[i]['maps'].get('11')]
        catalog[key]['parts'] = [[part['name'], part['gold']['total']] for part in parts]
        stats = item['stats']
        catalog[key].update(name=item['name'], price=item['gold']['total'], defense=[
            stats.get(field, 0) for field in ('FlatHPPoolMod', 'FlatArmorMod', 'FlatSpellBlockMod')])
    for key, champ in champs.items():
        stats = riot_champs[key]['stats']
        champ['base18'] = [round(stats[field] + 17 * stats[field+'perlevel'], 4)
                           for field in ('hp', 'armor', 'spellblock')]
    allow = ','.join(sorted(catalog, key=int))
    logic = re.sub(r'const shop = new Set\(\[[0-9,]*\]\)', f'const shop = new Set([{allow}])', logic)

approved = set(re.search(r'const shop = new Set\(\[([0-9,]+)\]\)', logic)[1].split(','))
if approved != set(catalog) or any('defense' not in x or 'parts' not in x for x in catalog.values()):
    raise ValueError('Embedded catalog differs from the verified shop. Run with --data-dir.')
items = json.dumps(catalog, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
seen = set()
for row in (src / 'roster').read_text(encoding='utf-8').splitlines():
    key, role, kind, a, b, ad, flags = row.split()
    assert key in champs and key not in seen
    champs[key].update(role=role, type=kind, core=[int(a), int(b)], ad=int(ad), flags=flags)
    if a not in approved or b not in approved:
        raise ValueError(f'{key} has an unavailable core item')
    seen.add(key)
assert set(champs) == seen, 'Incomplete roster'
data = json.dumps(champs, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
template = template.replace('/*ASSETS*/', f'const C={data}, I={items};')
if args.data_dir:
    logic_file.write_text(logic, encoding='utf-8')
for part in ['logic', 'styles', 'ui']:
    template = template.replace('/*' + part.upper() + '*/', (src / (part + '.js')).read_text(encoding='utf-8'))
page.write_text(template, encoding='utf-8')
