"""Reassemble RiftBuild from editable sources and embedded Data Dragon assets."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / 'src'
page = root / 'index.html'
old = page.read_text(encoding='utf-8')
template = (src / 'app.html').read_text(encoding='utf-8')
fonts = re.findall(r'font/ttf;base64,([A-Za-z0-9+/=]+)', old)
assert len(fonts) == 3, 'Expected three embedded fonts'
for index, font in enumerate(fonts, 1):
    template = template.replace('FONT' + str(index), font)
background = re.search(r'data:image/webp;base64,([A-Za-z0-9+/=]+)', old)[1]
template = template.replace('BACKGROUND', background)
template = template.replace('FONTLICENSE', (src / 'license').read_text(encoding='utf-8'))
raw, items = re.search(r'const C=(\{[^\n]+?\}), I=(\{[^\n]+?\});', old).groups()
champs = json.loads(raw)
seen = set()
for row in (src / 'roster').read_text(encoding='utf-8').splitlines():
    key, role, kind, a, b, ad, flags = row.split()
    assert key in champs and key not in seen
    champs[key].update(role=role, type=kind, core=[int(a), int(b)], ad=int(ad), flags=flags)
    seen.add(key)
assert set(champs) == seen, 'Incomplete roster'
data = json.dumps(champs, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
template = template.replace('/*ASSETS*/', f'const C={data}, I={items};')
for part in ['logic', 'ui']:
    template = template.replace('/*' + part.upper() + '*/', (src / (part + '.js')).read_text(encoding='utf-8'))
page.write_text(template, encoding='utf-8')
