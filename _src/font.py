# 화면에 쓰인 글자만 담은 웹폰트 만들기 (Wanted Sans, OFL). 원본 ttf 경로는 WS_TTF 로 준다
import os, re, glob, html
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
HERE = os.path.dirname(os.path.abspath(__file__)); DOCS = os.path.join(os.path.dirname(HERE), 'docs')
SRC = os.environ.get('WS_TTF', '/home/claude/work/npm/ws/package/fonts/variable/WantedSansVariable.ttf')
import json
pages = [p['path'] for p in json.load(open(HERE + '/pages.out.json'))]
t = ''
for p in pages:
    f = DOCS + '/' + (p.strip('/') + '/index.html').lstrip('/'); s = open(f, encoding='utf-8').read(); t += html.unescape(re.sub(r'<(style)[\s\S]*?</\1>', '', s))
for f in glob.glob(DOCS + '/assets/js/*.js'): t += open(f, encoding='utf-8').read()
chars = {c for c in t if ord(c) >= 32} | set(map(chr, range(32, 127))) | set('“”‘’…·×→←℃~±°©®™※○●△▲▽▼◇◆□■☆★①②③④⑤⑥⑦⑧⑨⑩월일시분오전후원장명요일월화수목금토')
f = TTFont(SRC); f = instancer.instantiateVariableFont(f, {'wght': (400, 800)})
gv = f['gvar'].variations
for g in f.getGlyphOrder():
    if g not in gv: gv[g] = []
o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'case']; o.name_IDs = ['*']; o.notdef_outline = True; o.hinting = False
s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
out = DOCS + '/assets/fonts/ws.woff2'; f.flavor = 'woff2'; f.save(out); print(len(chars), 'glyphs', os.path.getsize(out) // 1024, 'KB')
# 글자가 늘면 글꼴 주소도 바뀌게 해서, 예전 글꼴이 남아 있는 브라우저에서 새 글자만 다른 모양으로 보이지 않게 한다
import hashlib
v = hashlib.sha1(''.join(sorted(chars)).encode()).hexdigest()[:8]; n = 0
for f in glob.glob(DOCS + '/**/*.html', recursive=True) + glob.glob(DOCS + '/assets/css/*.css'):
    s = open(f, encoding='utf-8').read(); r = re.sub(r'(fonts/ws\.woff2)(?:\?v=[0-9a-f]+)?', r'\1?v=' + v, s)
    if r != s: open(f, 'w', encoding='utf-8').write(r); n += 1
print('글꼴 주소', v, n, '개 파일')
