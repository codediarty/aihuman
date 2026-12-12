# -*- coding: utf-8 -*-
"""대학 과제 · 자소서 무료 도구 쪽(2026.12.12 대표 11:28 '사이트마다 거기에만 있는 기능이나 자료를 하나씩 … 형제들과 겹치지도 않게 대학과제, 자소서 쪽으로').
이 사이트만 맡는 도구: 참고문헌 만들기(APA 7판)(/apa-reference/).
- 형제 4곳이 서로 겹치지 않게 나눔: 한국휴머나이징 자소서 글자수 세기 · AIHuman 참고문헌 만들기 · Humani 레포트 · 자소서 말투 점검 · 카피체크 레포트 표지 만들기
- 주력 4곳(카피클린 · AIMarker · 카피휴먼 · 한국휴머나이저)의 검색어(AI 작성률 검사 · 낮추기, 휴머나이저, 카피킬러, AI 활용 증빙서)는 제목 · 설명에 쓰지 않음
- 도구는 브라우저 안에서만 동작(글 · 개인 정보를 서버로 보내지 않음). 모양 assets/tools.css, 동작 assets/apa.js(원본 저장소 밖 _tools1212 와 같음)
- 손님 글에 '자동' · 긴 줄표를 쓰지 않음. 쓰는 곳: build.py __main__ 의 TK.build(globals())
"""
import json
import re

TKV = "20261212a"
K = 'ah'
PATH = 'apa-reference/'

S = {
 "title": "참고문헌 만들기 · APA 7판 형식 · 본문 인용까지 무료 | AIHuman 휴머나이저",
 "desc": "참고문헌 만들기: 학술지 논문 · 책 · 학위논문 · 웹페이지 · 보고서 정보를 넣으면 APA 7판 형식의 참고문헌과 본문 인용을 바로 만들어 드려요. 국문 · 영문 모두, 목록 정렬과 복사까지 무료입니다.",
 "eyebrow": "무료 도구 · 국문 · 영문",
 "h1": "참고문헌 만들기 (APA 7판)",
 "lead": "문헌 정보를 넣으면 APA 7판 형식의 참고문헌과 본문 인용을 바로 만들어 드려요. 여러 문헌을 모아 가나다 · ABC순으로 정렬하고, 기울임까지 그대로 복사할 수 있습니다.",
 "tool": "<div class=\"tk tk-ref\" id=\"tkRef\"><div class=\"tk-card\"><form data-form onsubmit=\"return false\" autocomplete=\"off\"><div class=\"tk-row\"><b>문헌 종류</b><div class=\"tk-seg\" role=\"radiogroup\" aria-label=\"문헌 종류\"><label><input type=\"radio\" name=\"type\" value=\"journal\" checked><span>학술지 논문</span></label><label><input type=\"radio\" name=\"type\" value=\"book\"><span>책</span></label><label><input type=\"radio\" name=\"type\" value=\"thesis\"><span>학위논문</span></label><label><input type=\"radio\" name=\"type\" value=\"web\"><span>웹페이지</span></label><label><input type=\"radio\" name=\"type\" value=\"report\"><span>보고서</span></label></div></div><div class=\"tk-row\"><b>언어</b><div class=\"tk-seg\" role=\"radiogroup\" aria-label=\"문헌 언어\"><label><input type=\"radio\" name=\"lang\" value=\"ko\" checked><span>국문</span></label><label><input type=\"radio\" name=\"lang\" value=\"en\"><span>영문</span></label></div><label class=\"tk-chk\" data-lang-only=\"ko\">국문 강조 <select class=\"tk-sel\" name=\"emph\" aria-label=\"국문 강조 방식\"><option value=\"i\">기울임</option><option value=\"b\">굵게</option><option value=\"n\">없음</option></select></label></div><div class=\"tk-grid\"><div class=\"tk-full\"><label class=\"tk-lb\" for=\"tk_authors\">저자 <small>한 줄에 한 명</small></label><textarea class=\"tk-ta\" id=\"tk_authors\" name=\"authors\" rows=\"3\"></textarea><label class=\"tk-chk\" style=\"margin-top:8px\"><input type=\"checkbox\" name=\"org\"> 기관 · 단체가 저자예요</label></div><div><label class=\"tk-lb\" for=\"tk_year\">발행 연도</label><input class=\"tk-in\" id=\"tk_year\" type=\"text\" name=\"year\" placeholder=\"예: 2025\" inputmode=\"numeric\" maxlength=\"12\"></div><div data-for=\"web\"><label class=\"tk-lb\" for=\"tk_date\">게시일 <small>(선택)</small></label><input class=\"tk-in\" id=\"tk_date\" type=\"date\" name=\"date\"></div><div class=\"tk-full\"><label class=\"tk-lb\" for=\"tk_title\">제목</label><input class=\"tk-in\" id=\"tk_title\" type=\"text\" name=\"title\" placeholder=\"논문 · 책 · 글의 제목\"></div><div data-for=\"journal\"><label class=\"tk-lb\" for=\"tk_journal\">학술지명</label><input class=\"tk-in\" id=\"tk_journal\" type=\"text\" name=\"journal\" placeholder=\"예: 교육학연구\"></div><div data-for=\"journal\"><label class=\"tk-lb\" for=\"tk_vol\">권 · 호</label><div style=\"display:flex;gap:8px\"><input class=\"tk-in\" id=\"tk_vol\" name=\"vol\" placeholder=\"권\" style=\"width:50%\"><input class=\"tk-in\" name=\"issue\" placeholder=\"호\" aria-label=\"호\" style=\"width:50%\"></div></div><div data-for=\"journal\"><label class=\"tk-lb\" for=\"tk_pages\">쪽</label><input class=\"tk-in\" id=\"tk_pages\" type=\"text\" name=\"pages\" placeholder=\"예: 45-67\"></div><div data-for=\"book\"><label class=\"tk-lb\" for=\"tk_edition\">판 <small>(선택)</small></label><input class=\"tk-in\" id=\"tk_edition\" type=\"text\" name=\"edition\" placeholder=\"예: 2\"></div><div data-for=\"book report\"><label class=\"tk-lb\" for=\"tk_publisher\">출판사 · 발행처</label><input class=\"tk-in\" id=\"tk_publisher\" type=\"text\" name=\"publisher\"></div><div data-for=\"thesis\"><label class=\"tk-lb\" for=\"tk_degree\">학위</label><select class=\"tk-sel\" id=\"tk_degree\" name=\"degree\" style=\"width:100%\"><option value=\"ms\">석사</option><option value=\"doc\">박사</option></select></div><div data-for=\"thesis\"><label class=\"tk-lb\" for=\"tk_univ\">대학교</label><input class=\"tk-in\" id=\"tk_univ\" type=\"text\" name=\"univ\" placeholder=\"예: 성균관대학교\"></div><div data-for=\"thesis\"><label class=\"tk-lb\" for=\"tk_db\">데이터베이스 <small>(선택)</small></label><input class=\"tk-in\" id=\"tk_db\" type=\"text\" name=\"db\" placeholder=\"예: RISS\"></div><div data-for=\"web\"><label class=\"tk-lb\" for=\"tk_site\">사이트 이름</label><input class=\"tk-in\" id=\"tk_site\" type=\"text\" name=\"site\"></div><div data-for=\"report\"><label class=\"tk-lb\" for=\"tk_repno\">보고서 번호 <small>(선택)</small></label><input class=\"tk-in\" id=\"tk_repno\" type=\"text\" name=\"repno\"></div><div class=\"tk-full\"><label class=\"tk-lb\" for=\"tk_doi\">DOI 또는 주소(URL) <small>(선택)</small></label><input class=\"tk-in\" id=\"tk_doi\" type=\"text\" name=\"doi\" placeholder=\"예: 10.1234/abcd.2025.001\"></div><div data-for=\"web\"><label class=\"tk-lb\" for=\"tk_retrieved\">검색한 날 <small>(선택, 내용이 자주 바뀌는 쪽)</small></label><input class=\"tk-in\" id=\"tk_retrieved\" type=\"date\" name=\"retrieved\"></div></div></form><div class=\"tk-res\"><div class=\"tk-out\"><small>참고문헌</small><p class=\"tk-hang\" data-out-ref></p></div><div class=\"tk-cite\"><div><small>본문 인용 · 괄호</small><span data-out-p>-</span></div><div><small>본문 인용 · 서술</small><span data-out-n>-</span></div></div><div class=\"tk-acts\"><button type=\"button\" class=\"tk-btn tk-btn--p\" data-copy>복사하기</button><button type=\"button\" class=\"tk-btn\" data-add>목록에 넣기</button><button type=\"button\" class=\"tk-btn tk-btn--g\" data-reset>입력 지우기</button></div><p class=\"tk-msg\" data-msg aria-live=\"polite\"></p></div><div class=\"tk-list\" data-listwrap hidden><div class=\"tk-bar\"><b>내 참고문헌 목록 (<span data-count>0</span>)</b><div class=\"tk-acts\" style=\"margin:0\"><button type=\"button\" class=\"tk-btn\" data-sort>가나다 · ABC순 정렬</button><button type=\"button\" class=\"tk-btn tk-btn--p\" data-copyall>목록 전체 복사</button><button type=\"button\" class=\"tk-btn tk-btn--g\" data-clearall>비우기</button></div></div><ol data-list></ol><p class=\"tk-note\">목록은 이 브라우저에만 남아요.</p></div></div></div>",
 "faq": [
  [
   "참고문헌 만들기는 무료인가요?",
   "네. 회원가입 없이 무료로 쓸 수 있고, 모은 목록은 이 브라우저에만 남습니다."
  ],
  [
   "APA 7판은 6판과 무엇이 다른가요?",
   "7판에서는 책의 출판 지역을 쓰지 않고, DOI를 https://doi.org/ 주소로 적으며, 저자가 세 명 이상이면 첫 본문 인용부터 'et al.'(국문은 '외')을 씁니다. 참고문헌 목록에는 저자를 20명까지 적습니다."
  ],
  [
   "국문 문헌도 기울임으로 써야 하나요?",
   "APA 원칙은 학술지명 · 권과 책 제목을 기울임으로 쓰는 것이지만, 국문 문헌은 학회에 따라 굵게 쓰거나 강조 없이 쓰기도 합니다. 학과 양식을 확인하고 '국문 강조'에서 고르세요."
  ],
  [
   "영문 저자 이름은 어떻게 넣나요?",
   "한 줄에 한 명씩 '성, 이름'(예: Kim, Min-su)으로 넣으면 'Kim, M.-S.'처럼 바꿔 드립니다. '이름 성' 순서로 넣으면 마지막 낱말을 성으로 봅니다."
  ],
  [
   "웹페이지에 날짜가 없으면 어떻게 하나요?",
   "연도 칸을 비워 두면 국문은 '연도 미상', 영문은 'n.d.'로 적습니다. 내용이 자주 바뀌는 쪽이라면 '검색한 날'을 함께 넣으세요."
  ],
  [
   "워드나 한글에 붙여 넣으면 모양이 유지되나요?",
   "'복사하기'는 기울임과 내어쓰기를 함께 복사합니다. 프로그램에 따라 내어쓰기가 빠지면 문단 모양에서 내어쓰기를 지정해 주세요."
  ]
 ],
 "related": [
  [
   "ai-rate-meaning/",
   "AI 작성률이란"
  ],
  [
   "ai-natural-rewrite/",
   "AI 글 자연스럽게 바꾸기"
  ],
  [
   "guide/",
   "가이드 전체"
  ]
 ],
 "cta": [
  "레포트를 다 썼다면, AI 작성률도 확인해 보세요",
  "참고문헌까지 정리했다면 마지막으로 AI 작성률을 확인해 보세요. 파일을 올리면 AI 작성률과 AI 패턴이 남은 문장을 무료로 보여 드립니다.",
  "무료로 AI 작성률 검사"
 ],
 "js": "apa.js",
 "crumb": "참고문헌 만들기",
 "app": "APA 참고문헌 만들기",
 "sections": [
  [
   "APA 참고문헌, 기본 순서부터",
   "<p>APA 7판의 참고문헌은 <strong>저자 → 발행 연도 → 제목 → 출처</strong> 순서로 씁니다. 문헌 종류마다 출처에 들어가는 정보만 조금씩 달라요.</p><table class=\"au-tbl\"><thead><tr><th>문헌 종류</th><th>형식</th></tr></thead><tbody><tr><td>학술지 논문</td><td>저자. (연도). 논문 제목. <i>학술지명, 권</i>(호), 쪽. https://doi.org/…</td></tr><tr><td>책</td><td>저자. (연도). <i>책 제목</i> (판). 출판사.</td></tr><tr><td>학위논문</td><td>저자. (연도). <i>논문 제목</i> [박사학위논문, 대학교]. 데이터베이스.</td></tr><tr><td>웹페이지</td><td>저자. (연도, 월 일). <i>제목</i>. 사이트 이름. 주소</td></tr><tr><td>보고서</td><td>기관. (연도). <i>보고서 제목</i> (보고서 번호). 주소</td></tr></tbody></table><p>국문 문헌은 학과와 학회에 따라 '홍길동 (2023).'처럼 저자 뒤에 마침표 없이 연도를 쓰는 경우가 많아, 이 도구도 국문은 그렇게 만듭니다.</p>"
  ],
  [
   "본문 인용은 이렇게",
   "<p>본문에서 문헌을 가리킬 때는 괄호 인용과 서술 인용을 씁니다. 저자 수에 따라 쓰는 법이 달라요.</p><table class=\"au-tbl\"><thead><tr><th>저자 수</th><th>괄호 인용</th><th>서술 인용</th></tr></thead><tbody><tr><td>1명</td><td>(홍길동, 2023) · (Kim, 2023)</td><td>홍길동(2023) · Kim (2023)</td></tr><tr><td>2명</td><td>(홍길동, 김철수, 2023) · (Kim &amp; Lee, 2023)</td><td>홍길동과 김철수(2023) · Kim and Lee (2023)</td></tr><tr><td>3명 이상</td><td>(홍길동 외, 2023) · (Kim et al., 2023)</td><td>홍길동 외(2023) · Kim et al. (2023)</td></tr></tbody></table><p>문장을 그대로 옮긴 직접 인용에는 쪽 번호를 붙입니다. 예: (Kim, 2023, p. 15)</p>"
  ],
  [
   "국문 문헌과 영문 문헌을 함께 쓸 때",
   "<p>참고문헌 목록은 보통 <strong>국문 문헌을 가나다순으로 먼저</strong>, 영문 문헌을 ABC순으로 그 뒤에 둡니다. '가나다 · ABC순 정렬'을 누르면 이 순서로 정리돼요.</p><p>각 문헌은 둘째 줄부터 들여 쓰는 내어쓰기로 씁니다. '복사하기'로 붙여 넣으면 기울임과 내어쓰기가 함께 들어가요. 프로그램에 따라 내어쓰기가 빠지면 문단 모양에서 내어쓰기를 지정해 주세요.</p>"
  ],
  [
   "자주 하는 실수 다섯 가지",
   "<ul><li><strong>DOI를 'doi:'로 적기</strong>: APA 7판은 https://doi.org/ 로 시작하는 주소로 씁니다. 이 도구는 DOI만 넣어도 주소 형태로 바꿔 드려요.</li><li><strong>책에 출판 지역 적기</strong>: '서울: 출판사'처럼 지역을 쓰던 방식은 7판에서 없어졌습니다.</li><li><strong>영문 이름을 풀어 쓰기</strong>: 성은 그대로 두고 이름은 머리글자로 줄입니다(Kim, M.-S.).</li><li><strong>저자 세 명 이상을 본문에 모두 쓰기</strong>: 7판은 첫 인용부터 '외' 또는 'et al.'로 줄입니다.</li><li><strong>본문 인용과 목록이 맞지 않음</strong>: 본문에 인용한 문헌이 모두 목록에 있는지, 목록의 문헌이 본문에 나오는지 확인하세요.</li></ul>"
  ],
  [
   "학과 · 학회 양식이 먼저예요",
   "<p>이 도구는 APA 7판을 바탕으로 한 형식입니다. 학과 · 학회 · 학술지가 따로 정한 양식(국문 문헌의 강조 표시, 저자 사이 구분 기호 등)이 있다면 그 양식을 따르세요. 국문 문헌의 강조는 위에서 기울임 · 굵게 · 없음 가운데 고를 수 있어요.</p><p>넣은 정보는 이 브라우저 안에서만 다루며, '목록에 넣기'로 모은 목록도 이 브라우저에만 남습니다.</p>"
  ]
 ]
}


def _tbl(head, rows):
    return '<table class="au-tbl"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (
        "".join("<th>%s</th>" % h for h in head), "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % c for c in r) for r in rows))


def _strip(s):
    return re.sub(r"<[^>]+>", "", s).replace("&middot;", "·").replace("&amp;", "&")


def body(ns):
    esc, AH = ns["esc"], ns["AH"]
    crumbs = ns["crumbs_html"]([(S["crumb"], PATH)])
    head = ('<section class="au-ph"><div class="au-wrap au-wrap--n">%s<p class="au-kick tk-kick">%s</p><h1 class="au-h1 au-h1--s">%s</h1><p class="au-lead">%s</p></div></section>'
            % (crumbs, esc(S["eyebrow"]), esc(S["h1"]), S["lead"]))
    tool = '<section class="tk-sec" aria-label="%s"><div class="au-wrap">%s</div></section>' % (esc(S["h1"]), S["tool"])
    toc = "".join('<li><a href="#s%d">%s</a></li>' % (i + 1, esc(h)) for i, (h, _) in enumerate(S["sections"]))
    secs = "".join('<section id="s%d"><h2>%s</h2>%s</section>' % (i + 1, esc(h), x) for i, (h, x) in enumerate(S["sections"]))
    qa = "".join('<details class="au-qa"><summary>%s<span>%s</span><i aria-hidden="true"></i></summary><p>%s</p></details>' % (AH.ic("q"), esc(q), a) for q, a in S["faq"])
    rel = "".join('<a class="au-chip" href="/%s">%s%s</a>' % (u, esc(t), AH.ic("arrow")) for u, t in S["related"])
    cta = ('<div class="au-artcta"><b>%s</b><p>%s</p><a class="au-btn au-btn--p" href="/#tool" data-tool>%s%s</a></div>'
           % (esc(S["cta"][0]), S["cta"][1], AH.ic("scan"), esc(S["cta"][2])))
    art = ('<div class="au-wrap au-wrap--n au-art"><nav class="au-toc" aria-label="이 글의 차례"><b>이 글의 차례</b><ol>%s</ol></nav>%s'
           '<section class="au-art__faq"><h2>자주 묻는 질문</h2><div class="au-faq">%s</div></section>'
           '<section class="au-art__rel"><h2>함께 보면 좋은 글</h2><div class="au-chips">%s</div></section>%s</div>') % (toc, secs, qa, rel, cta)
    return head + tool + art


def build(ns):
    SITE, BRAND = ns["SITE"], ns["BRAND"]
    url = SITE + "/" + PATH
    app = {"@type": "WebApplication", "@id": url + "#app", "name": S["app"], "url": url, "description": S["desc"],
           "applicationCategory": "UtilitiesApplication", "operatingSystem": "Web", "inLanguage": "ko-KR", "isAccessibleForFree": True,
           "offers": {"@type": "Offer", "price": "0", "priceCurrency": "KRW"}, "publisher": {"@type": "Organization", "name": BRAND}}
    faq = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": _strip(a)}} for q, a in S["faq"]]}
    ns["page"](PATH, S["title"], S["desc"], body(ns), ld=[ns["ld_crumbs"]([(S["crumb"], PATH)]), app, faq], priority="0.8", lastmod="2026-12-12",
               extra_head=ns["AH"].css_link(K) + '<link rel="stylesheet" href="/assets/tools.css?v=%s">' % TKV,
               tail='<script src="/assets/%s?v=%s" defer></script>' % (S["js"], TKV))


def llms_lines(site):
    return ["- [%s](%s/%s): %s" % (S["title"].split(" | ")[0], site, PATH, S["desc"])]
