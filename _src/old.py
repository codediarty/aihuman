# 예전 'AI 글 수정' 사이트 보존: 태그 text-site-20261222 의 화면을 그대로 두되, 첫 화면과 겹치는 쪽만 /text/ 아래로 옮기고 검색에서는 뺀다
import os, re, subprocess, io, tarfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = ROOT + '/docs'; TAG = 'text-site-20261222'
MOVE = {'/': '/text/', '/faq/': '/text/faq/', '/about/': '/text/about/', '/terms/': '/text/terms/', '/privacy/': '/text/privacy/', '/guide/': '/text/guide/'}
BAR = '<div style="background:#1560FF;color:#fff;font:600 15px/1.5 Pretendard,-apple-system,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;text-align:center;padding:11px 16px;word-break:keep-all">여기는 AI휴먼의 AI 글 수정 서비스예요. <a href="https://aihuman.ai.kr/" style="color:#fff;text-decoration:underline;text-underline-offset:3px">새로 문을 연 증명사진 서비스, 오늘증명 보러 가기</a></div>'
def link(m):
    q, u = m.group(1), m.group(2); base = u.split('#')[0].split('?')[0]
    return f'href={q}{MOVE[base]}{u[len(base):]}{q}' if base in MOVE else m.group(0)
def run(skip):
    raw = subprocess.run(['git', '-C', ROOT, 'archive', TAG, 'docs'], capture_output=True, check=True).stdout; t = tarfile.open(fileobj=io.BytesIO(raw)); n = 0; done = []
    for f in t.getmembers():
        if not f.name.endswith('/index.html'): continue
        path = '/' + f.name[len('docs/'):-len('index.html')]; new = MOVE.get(path, path)
        if new in skip: continue
        s = t.extractfile(f).read().decode('utf-8')
        s = re.sub(r'href=(["\'])(/[^"\']*)\1', link, s)
        s = re.sub(r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="noindex,follow">', s)
        s = s.replace(f'<link rel="canonical" href="https://aihuman.ai.kr{path}">', f'<link rel="canonical" href="https://aihuman.ai.kr{new}">')
        s = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', '', s)
        s = re.sub(r'<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
        s = re.sub(r'<meta name="(?:naver-site-verification|msvalidate\.01|google-site-verification)" content="[^"]*">', '', s)
        s = re.sub(r'(<body[^>]*>)', lambda m: m.group(1) + BAR, s, count=1)
        o = OUT + new; os.makedirs(o, exist_ok=True); open(o + 'index.html', 'w', encoding='utf-8').write(s); n += 1; done.append(new)
    return n, done
