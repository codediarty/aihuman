# -*- coding: utf-8 -*-
"""형제 세 곳(Humani · AIHuman · 카피체크) 첫 화면: 'AI 작성률 자동 개선' 판매 화면과 검색어 쪽 조각(2026.12.01)
대표 09:41 'Humani, AIHuman 은 카피클린 한 것처럼 풀 자동화로 19,900원 … 매혹적으로 구매전환률을 높이고 구매까지 간단하게 이탈없이'
     10:36 '정가는 휴머나이 · ai휴먼 · 카피체크는 39,000원에서 19,900원으로 하는 걸로 보여줘'
- 원본은 copycheck 저장소 _src/auto/auto_home.py. mk_auto.py 가 세 저장소 _src/ 로 그대로 복사함(각 저장소에서 고치지 말 것)
- 검사 칸 · 결과 · 결제 뒤 흐름은 카피클린과 같은 스크립트(assets/auto.js, mk_auto.py 가 만듦)가 맡음. 이 파일은 그 둘레 화면만 그림
- 쓰는 곳: 각 저장소 build.py 의 build_home() · build_niche()
- 2026.12.07 한국휴머나이징(hg, 아임웹 260, 19,000원) 더함(대표 17:26). 값은 브랜드마다(BR[k]['price'], 없으면 PRICE),
  hg 는 손님 글에 '자동'을 쓰지 않음(12.03 대표 규칙, _na). hm · ah · cc 가 만드는 글자는 예전과 한 글자도 다르지 않음
- 2026.12.14 대표 '메인(카피휴먼 · AIMarker · 한국휴머나이저 · 카피클린) 검색이랑 색인 겹치면 안 돼': 넷 모두 noauto, 상품 이름은 BR[k]['label']
  (카피체크 AI 패턴 문장 개선 · Humani AI 말투 다듬기 · AIHuman AI 글 수정 · 한국휴머나이징 AI 윤문). 첫 화면 제목 · 설명에서 메인 검색어를 뺌
"""
import html
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
KC_API = "https://script.google.com/macros/s/AKfycbyxjGaM4T0uijCQtR6RHHfxTvkzdex1aYvqaq3pRy_Xlc2NvPojXdsgoAmrw-3GkURYnw/exec"
PRICE = 39000   # 아임웹 252 · 253 · 254 · 260 판매가와 같아야 함. 2026.12.14 16:15 대표 '자동개선은 이제 금액 39000원으로 통일해줘 정가는 30만원'(예전 19,900)
WAS = 300000    # 아임웹 정상가(줄 그어 보여 줌). 12.14 30만 원(예전 39,000). 2026.12.12 대표 '61% 할인돼서 60,000원 할인 혜택처럼 … 다른 할인 상품도': 할인율 · 할인 금액도 보여 줌(예전: 할인율 숫자는 쓰지 않음)
MAX_CHARS = "50만 자(A4 약 400쪽)"   # 2026.12.18 한도 50만 자(손님 글에는 쓰지 않음, 대표 '20만자 이런건 굳이 적지마')

esc = lambda s: html.escape(str(s), quote=True)
won = lambda n: "{:,}원".format(n)

# 브랜드 색: kc.css(카피클린 초록)를 이 값으로 바꿔 씀. pal 의 키는 kc.css 에 있는 초록 값
BR = {
    "hm": {"key": "hm", "name": "Humani", "full": "Humani(휴머나이)", "idx": 252, "site": "https://humanai.io.kr", "mail": "token@humanai.io.kr", "tag": "Humani",
           "tool_word": "토큰 도구", "label": "AI 말투 다듬기", "noauto": True,   # 12.14(도구 이름도 메인 검색어 '휴머나이징' 대신)
           "c": {"b": "#155eef", "d": "#0948d8", "ink": "#0b3a9e", "l": "#eff4ff", "m": "#d1e0ff", "g1": "#2f6bf3", "g2": "#1546c6", "g3": "#0b1f5c", "acc": "#a9c5ff"},
           "pal": {"#0b7a4b": "#155eef", "#10a366": "#2970ff", "#0e9a62": "#1d63ed", "#08663f": "#0948d8", "#0a5a39": "#0b3a9e", "#0b6b43": "#1849c6", "#0b3b2a": "#0b1f5c",
                   "#7ee2b2": "#a9c5ff", "#ecf8f2": "#eff4ff", "#d9efe4": "#d1e0ff", "#f6fbf8": "#f5f8ff", "#fbfdfc": "#fbfcff",
                   "rgba(16,163,102,": "rgba(41,112,255,", "rgba(11,122,75,": "rgba(21,94,239,", "rgba(8,70,44,": "rgba(11,31,92,", "rgba(52,211,153,": "rgba(120,160,255,", "rgba(236,248,242,": "rgba(239,244,255,"}},
    "ah": {"key": "ah", "name": "AIHuman", "full": "AIHuman(에이아이휴먼)", "idx": 253, "site": "https://aihuman.ai.kr", "mail": "token@aihuman.ai.kr", "tag": "AIHuman",
           "tool_word": "토큰 도구", "label": "AI 글 수정", "noauto": True, "ro": "으로",   # 12.14(받침 있는 이름 '으로')
           "c": {"b": "#0b63f6", "d": "#0650d6", "ink": "#0846b5", "l": "#eaf2ff", "m": "#c5daff", "g1": "#1c7bff", "g2": "#0a3fd1", "g3": "#00113a", "acc": "#64d2ff"},
           "pal": {"#0b7a4b": "#0b63f6", "#10a366": "#1c7bff", "#0e9a62": "#0a57e0", "#08663f": "#0650d6", "#0a5a39": "#0846b5", "#0b6b43": "#0a3fd1", "#0b3b2a": "#00113a",
                   "#7ee2b2": "#64d2ff", "#ecf8f2": "#eaf2ff", "#d9efe4": "#c5daff", "#f6fbf8": "#f4f8ff", "#fbfdfc": "#fafcff",
                   "rgba(16,163,102,": "rgba(28,123,255,", "rgba(11,122,75,": "rgba(11,99,246,", "rgba(8,70,44,": "rgba(0,17,58,", "rgba(52,211,153,": "rgba(28,166,254,", "rgba(236,248,242,": "rgba(234,242,255,"}},
    "cc": {"key": "cc", "name": "카피체크", "full": "카피체크(CopyCheck)", "idx": 254, "site": "https://copycheck.skkc.co.kr", "mail": "contact@skkc.co.kr", "tag": "카피체크",
           "tool_word": "토큰 개선 도구", "label": "AI 패턴 문장 개선", "noauto": True,   # 12.14
           "c": {"b": "#0d9a6c", "d": "#087a55", "ink": "#066a4a", "l": "#e7f7f0", "m": "#bfe8d6", "g1": "#16b07c", "g2": "#0d9a6c", "g3": "#087a55", "acc": "#c9f5e1"},
           "pal": {"#0b7a4b": "#087a55", "#10a366": "#0d9a6c", "#0e9a62": "#0b8f63", "#08663f": "#066a4a", "#0a5a39": "#066a4a", "#0b6b43": "#16b07c", "#0b3b2a": "#087a55",
                   "#7ee2b2": "#c9f5e1", "#ecf8f2": "#e7f7f0", "#d9efe4": "#bfe8d6", "#f6fbf8": "#f3fbf7", "#fbfdfc": "#fbfdfc",
                   "rgba(16,163,102,": "rgba(13,154,108,", "rgba(11,122,75,": "rgba(8,122,85,", "rgba(8,70,44,": "rgba(6,90,62,", "rgba(52,211,153,": "rgba(94,230,180,", "rgba(236,248,242,": "rgba(231,247,240,"}},
    # 2026.12.07 한국휴머나이징: 남색 #082657 · 파랑 #145CE0(사이트 hg.css 와 같은 색). 값 19,000원(아임웹 260), 손님 글에 '자동' 없음(noauto)
    "hg": {"key": "hg", "name": "한국휴머나이징", "full": "한국휴머나이징(Korean Humanizing)", "idx": 260, "site": "https://humanizing.ai.kr", "mail": "token@humanizing.ai.kr", "tag": "한국휴머나이징",
           "tool_word": "토큰 도구", "price": 39000, "noauto": True, "ro": "으로", "label": "AI 티 없애기",   # 12.14 16:15 값 39,000(예전 19,000) · 16:16 대표 'AI 윤문은 좀 이상하다 AI 티 없애기'
           "c": {"b": "#145ce0", "d": "#0f4fc4", "ink": "#0b3a8f", "l": "#eef3fd", "m": "#cddcf6", "g1": "#1a56d6", "g2": "#0e3a99", "g3": "#082657", "acc": "#a8c4f5"},
           "pal": {"#0b7a4b": "#145ce0", "#10a366": "#2a6ff0", "#0e9a62": "#1a62e6", "#08663f": "#0f4fc4", "#0a5a39": "#0b3a8f", "#0b6b43": "#1450c8", "#0b3b2a": "#082657",
                   "#7ee2b2": "#a8c4f5", "#ecf8f2": "#eef3fd", "#d9efe4": "#cddcf6", "#f6fbf8": "#f5f8fe", "#fbfdfc": "#fbfcff",
                   "rgba(16,163,102,": "rgba(42,111,240,", "rgba(11,122,75,": "rgba(20,92,224,", "rgba(8,70,44,": "rgba(8,38,87,", "rgba(52,211,153,": "rgba(120,165,250,", "rgba(236,248,242,": "rgba(238,243,253,"}},
}


def _pr(k=None):
    """브랜드마다 값(없으면 PRICE). k 가 없으면 예전처럼 PRICE"""
    return BR[k].get("price", PRICE) if k in BR else PRICE


# 2026.12.07 hg: 손님에게 보이는 글에 '자동'을 쓰지 않음(대표 12.03 · 12.05). 결과로 씀. 순서대로 바꾸고, 남으면 빌드를 멈춤
NOAUTO = [
    ("올린 파일과 같은 형식 · 이메일 자동 발송", "올린 파일과 같은 형식 · 이메일로도 발송"),
    ("<b>자동 개선</b>", "<b>문서 개선</b>"),
    ("문서 전체를 자동으로 다듬어요", "문서 전체를 바로 다듬어요"),
    ("이메일로도 자동으로 받아요", "이메일로도 받아요"),
    ("결제하는 순간 자동으로 시작돼요", "결제하는 순간 바로 시작돼요"),
    ("주문할 때 적은 이메일로 결과 파일 자동 발송", "주문할 때 적은 이메일로 결과 파일 발송"),
    ("문서 전체를 자동으로 다듬어 같은 형식의 파일로", "문서 전체를 바로 다듬어 같은 형식의 파일로"),
    ("AI 패턴 문장을 자동으로 다듬어", "AI 패턴 문장을 바로 다듬어"),
    ('"자동 개선"', '"문서 개선"'),
]


def _na(k, s):
    if not (k in BR and BR[k].get("noauto")):
        return s
    lb = BR[k]["label"]   # 12.14 상품 이름(메인 검색어에 없는 말)
    s = s.replace("AI 작성률 자동 개선", lb).replace("자동 개선 문서 1건", lb + " 문서 1건")
    for a, b in NOAUTO:
        s = s.replace(a, b)
    s2 = s.replace("자동 삭제", "")   # 2026.12.20 대표: 문서 보관 안내는 '자동 삭제'로(대표가 정한 말이라 예외)
    assert "자동" not in s2, ("%s 글에 '자동'이 남음" % k, s2[max(0, s2.find("자동") - 60):s2.find("자동") + 30])
    return s

# 아이콘(선 그림)
_I = {
    "check": '<path d="m5 12 5 5L20 7"/>',
    "lock": '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    "shield": '<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    "bolt": '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    "scan": '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    "card": '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    "down": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "file": '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    "arrow": '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    "spark": '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    "q": '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',
}


def ic(name, cls="au-ic"):
    return '<svg class="%s" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % (cls, _I[name])


def parts():
    return json.load(open(os.path.join(HERE, "auto_kc.json"), encoding="utf-8"))


def asset_ver():
    return parts().get("js_ver", "")


# ---------------- 사이트마다 다른 글 ----------------
COPY = {
    "hm": {
        "title": "AI 말투 다듬기 · 논문 · 레포트 말투 손질 | Humani(휴머나이)",   # 12.14 메인과 겹치지 않게(예전: AI 말투 없애기 · AI 문체 변환 | Humani(휴머나이))
        "desc": "AI 말투 다듬기, Humani(휴머나이)에서 무료로 먼저 확인하세요. 문서를 올리면 AI 작성률과 AI 말투가 남은 문장을 바로 보여 주고, 결제하면 문서 전체의 AI 말투를 사람 문체로 다듬어 같은 형식의 파일로 드립니다. 문서 1건 39,000원.",
        "eyebrow": "AI 말투 · 문체 다듬기",
        "h1": "AI 말투는 다듬고,<br>원문의 의미는 그대로.",   # 12.14 메인 검색어(AI 작성률 낮추기) 가까운 말 뺌
        "lead": "문서를 올리면 AI 작성률과 AI 말투가 남은 문장을 무료로 보여 드려요. 결제하면 문서 전체의 AI 말투를 사람 문장으로 다듬어, 올린 것과 같은 형식의 파일로 드립니다.",
        "niche_kick": "AI 말투",
        "niche_h": "AI 말투는<br><em>이런 곳에서 드러나요</em>",
        "niche_sub": "Humani 는 문장 끝 · 접속사 · 상투어 · 번역투처럼 AI 말투가 남는 자리를 찾아 사람 문장으로 바꿔요.",
        "niche": [
            ("같은 문장 끝이 이어져요", "'~합니다.'로 끝나는 문장이 서너 번 이어지면 기계가 쓴 글처럼 읽혀요.", "끝맺음을 섞고, 짧은 문장과 긴 문장을 번갈아 둡니다."),
            ("문단을 접속사로 열어요", "'또한', '더불어', '나아가'로 시작하는 문단이 유난히 많아요.", "앞 문장과 바로 이어지면 접속사를 빼도 뜻이 통해요."),
            ("두루뭉술한 상투어", "'중요한 역할을 합니다', '다양한 측면에서' 같은 말이 문장마다 붙어요.", "무엇이, 얼마나, 왜 중요한지 구체적인 말로 바꿉니다."),
            ("번역투 문체", "'~에 있어서', '~를 통해', '~하는 것이 가능하다'가 자주 보여요.", "'~에서', '~로', '~할 수 있다'처럼 우리말 어순으로 고칩니다."),
        ],
        "niche_links": [("ai-tone/", "AI 말투 특징과 다듬는 순서"), ("ai-style/", "AI 문체 특징과 다듬는 순서"), ("ai-converter/", "문체 변환기 쓰기 전에 볼 것")],
    },
    "ah": {
        "title": "AI 글 수정 · AI가 쓴 글 다듬기 | AIHuman(에이아이휴먼 · AI휴먼)",   # 12.14 메인과 겹치지 않게(예전: AI 글 자연스럽게 바꾸기 · AI 글 수정 | AIHuman 휴머나이저(에이아이휴먼 · AI휴먼), 11.26 대표 이름 '에이아이휴먼'으로도 찾히게)
        "desc": "AI가 쓴 한국어 글을 다듬는 AI 글 수정 서비스 AIHuman(에이아이휴먼 · AI휴먼). 문서를 올리면 AI 작성률을 무료로 검사하고, 결제하면 문서 전체를 사람이 쓴 글처럼 다듬어 같은 형식의 파일로 드립니다. 문서 1건 39,000원.",
        "eyebrow": "AI가 쓴 글 · AI 글 수정",
        "h1": "<span class=\"au-kw\">AI가 쓴 글 수정</span>원문의 의미는 유지하고,<br><em>어색한 문장만 고치고</em>.",   # 12.14
        "lead": "AIHuman(AI휴먼)은 AI가 쓴 한국어 글을 사람이 쓴 글처럼 자연스럽게 다듬어요. 문서를 올리면 AI 작성률을 무료로 검사하고, 결제하면 문서 전체를 다듬어 같은 형식의 파일로 드립니다.",
        "niche_kick": "AI 글 자연스럽게",
        "niche_h": "AI 글이 어색한 까닭,<br><em>네 가지만 고쳐도 달라져요</em>",
        "niche_sub": "AIHuman 은 아래 네 가지를 기준으로 문서 전체를 사람이 쓴 글처럼 다듬어요.",
        "niche": [
            ("문장 길이가 똑같아요", "비슷한 길이의 문장이 줄지어 있으면 읽는 맛이 사라져요.", "짧게 끊을 곳과 이어 쓸 곳을 나눠 리듬을 만듭니다."),
            ("일반론으로 시작해요", "'현대 사회에서', '많은 사람들이'처럼 누구나 쓸 수 있는 첫 문장.", "내 경험, 장면, 숫자처럼 그 글에만 있는 말로 엽니다."),
            ("요약을 되풀이해요", "문단마다 '즉', '결론적으로'로 앞 내용을 다시 정리해요.", "한 번 말한 내용은 다시 요약하지 않고 다음 이야기로 넘어갑니다."),
            ("홍보 문구 같은 낱말", "'혁신적인', '효율적인', '획기적인'이 근거 없이 붙어요.", "평소 쓰는 말과 구체적인 근거로 바꿉니다."),
        ],
        "niche_links": [("ai-natural-rewrite/", "어색한 AI 문장 고치는 체크리스트"), ("ai-text-edit/", "AI 글 수정 사이트 · 프로그램 고르는 법"), ("ai-rate-meaning/", "AI 작성률이란? 뜻과 계산 방식")],
    },
    "cc": {
        "title": "AI 판별기 무료 검사 · AI 패턴 문장 개선 | 카피체크",   # 12.14 메인과 겹치지 않게(예전: AI 판별기 · AI 판독기 무료 검사, AI 작성률 낮추기 | 카피체크)
        "desc": "카피체크(CopyCheck)는 회원가입 없이 쓰는 무료 AI 판별기입니다. 문서를 올리면 문장마다 AI 패턴을 찾아 AI 작성률을 보여 주고, 결제하면 문서 전체의 AI 패턴 문장을 고쳐 같은 형식의 파일로 드립니다. 문서 1건 39,000원.",
        "eyebrow": "무료 AI 판별기 · AI 패턴 문장 개선",
        "h1": "<span class=\"au-kw\">AI 판별부터 AI 패턴 문장 개선까지</span>원문의 의미는 그대로,<br><em>AI 패턴 문장만 고치세요</em>.",   # 12.14
        "lead": "카피체크는 문장마다 AI 패턴을 찾아 AI 작성률을 무료로 판별해요. 높게 나오면 결제 한 번으로 문서 전체의 AI 패턴 문장을 고쳐, 같은 형식의 파일로 드립니다.",
        "niche_kick": "AI 판별기",
        "niche_h": "AI 판별기는<br><em>무엇을 보고 판단할까요</em>",
        "niche_sub": "AI 판독기는 글 전체의 인상이 아니라 문장 하나하나의 패턴을 셉니다. 카피체크도 같은 방식으로 문장마다 판정해요.",
        "niche": [
            ("문장마다 점수를 매겨요", "글 전체를 한 번에 보지 않고 문장 단위로 AI 패턴 점수를 매긴 뒤 모아서 AI 작성률을 냅니다.", "그래서 몇 문장만 고쳐도 수치가 크게 달라질 수 있어요."),
            ("뻔하게 이어지는 말", "다음에 올 낱말이 너무 쉽게 예측되면 AI 쪽 점수가 올라가요.", "내 경험, 구체적인 숫자처럼 예측하기 어려운 말이 들어가면 내려갑니다."),
            ("같은 짜임의 반복", "같은 구조의 문장, 같은 어미가 이어지면 AI 패턴으로 잡혀요.", "문장 길이와 끝맺음을 섞으면 패턴이 흐려집니다."),
            ("판별기마다 기준이 달라요", "같은 글도 판별기마다 수치가 다르게 나올 수 있어요.", "제출처에서 쓰는 검사기 기준을 먼저 확인하는 것이 좋아요."),
        ],
        "niche_links": [("ai-reader/", "AI 판별기 원리와 정확도"), ("ai-check-free-guide/", "무료 AI 판별 사이트 고르는 기준"), ("resume-ai-check/", "자소서 AI 판별기 · 자기소개서 AI 검사")],
    },
    # 2026.12.07 한국휴머나이징: 형제 · AIMarker · 카피휴먼과 겹치지 않는 주제 'AI 윤문 · AI 문장 교정 · 문서 교정 · 한글 파일'(대표 17:26 '지금까지 색인 없었던 키워드')
    "hg": {
        "title": "AI 윤문 · AI 문장 교정, 한글 파일 그대로 | 한국휴머나이징",
        "desc": "AI가 쓴 한국어 문서를 우리말답게 윤문하는 한국휴머나이징. 한글(HWP) · 워드 · PDF 파일을 올리면 AI 작성률과 고칠 문장을 무료로 보여 주고, 결제하면 문서 전체를 윤문해 같은 형식의 파일로 드립니다. 문서 1건 39,000원.",
        "eyebrow": "한국어 AI 윤문 · 한글 파일 그대로",
        "h1": "<span class=\"au-kw\">AI 윤문 · AI 문장 교정</span>AI가 쓴 문서를 우리말답게,<br><em>문장은 매끄럽게</em>.",   # 12.14
        "lead": "한국휴머나이징은 AI가 쓴 한국어 문서의 번역투, 명사 나열, 늘어진 문장을 우리말답게 고쳐요. 문서를 올리면 AI 작성률과 고칠 문장을 무료로 보여 드리고, 결제하면 문서 전체를 윤문해 올린 것과 같은 형식의 파일로 드립니다.",
        "niche_kick": "AI 윤문",
        "niche_h": "AI가 쓴 문서,<br><em>여기를 고치면 우리말다워져요</em>",
        "niche_sub": "한국휴머나이징은 AI가 쓴 한국어 문서에서 자주 보이는 네 가지를 찾아 우리말 문장으로 고쳐요.",
        "niche": [
            ("번역투가 남아요", "'~에 있어서', '~를 통해', '~하는 것이 가능하다'처럼 영어 문장을 옮긴 듯한 표현이 이어져요.", "'~에서', '~로', '~할 수 있다'처럼 우리말 어순으로 짧게 고칩니다."),
            ("명사만 늘어놓아요", "'업무 효율성 향상 방안 마련 필요'처럼 명사를 이어 붙이면 누가 무엇을 하자는 건지 흐려져요.", "누가 무엇을 하는지 드러나게 동사를 살려 풀어 씁니다."),
            ("한 문장이 너무 길어요", "'~하며, ~하고, ~함으로써'로 이어지는 문장은 끝까지 읽어야 뜻이 잡혀요.", "뜻이 바뀌는 곳에서 끊어 한 문장에 한 가지만 담습니다."),
            ("겹말과 군더더기", "'미리 예약', '다양한 여러 가지', '~할 수 있을 것으로 보인다'처럼 같은 뜻이 겹치거나 끝맺음이 늘어져요.", "겹친 말은 하나만 남기고, 늘어진 끝맺음은 짧게 줄입니다."),
        ],
        "niche_links": [("ai-polish/", "AI 윤문이란 · 교정 · 교열과 차이"), ("sentence-correction/", "AI 문장 교정 · 어색한 문장 고치기"), ("document-correction/", "보고서 · 기획서 AI 문서 교정"), ("hwp-ai-check/", "한글(HWP) 파일 AI 작성률 검사")],
    },
}

FAQ = [
    ("검사만 무료로 해도 되나요?", "네. AI 작성률 검사는 회원가입 없이 무료입니다. 결과를 보고 개선이 필요할 때만 결제하면 됩니다."),
    ("결제하면 어떻게 진행되나요?", "결제가 끝나면 이 화면으로 돌아와 문서 개선이 바로 시작됩니다. 보통 5분 이내에 끝나고, 올린 것과 같은 형식의 파일과 AI 작성률 검사 결과확인서(PDF)를 화면에서 받고, 주문할 때 적은 이메일로도 함께 보내 드립니다."),
    ("어떤 파일을 올릴 수 있나요?", "한글(HWP · HWPX), 워드(DOCX), PDF, 텍스트 파일입니다. 한 번 결제로 문서 1건 전체를 개선합니다. 글을 붙여 넣어도 됩니다."),
    ("원문의 의미가 바뀌지 않나요?", "AI 패턴이 남은 문장을 중심으로 다듬고 숫자 · 인용 · 고유명사는 그대로 두도록 만들었습니다. 받은 뒤 중요한 부분은 원문과 한 번 대조해 주세요."),
    ("AI 작성률이 꼭 낮아지나요?", "AI 작성률은 판별 모델이 매긴 추정값이라 검사기마다 결과가 다를 수 있습니다. 개선 전후 AI 작성률을 같은 기준으로 다시 재서 함께 보여 드립니다."),
    ("결제는 어디서 하나요?", "운영사 성균관컨설팅의 안전결제 화면에서 회원가입 없이 이메일만 적고 결제합니다. 카드와 간편결제를 쓸 수 있고, 영수증은 성균관컨설팅 이름으로 나옵니다."),
    ("창을 닫았거나 화면이 넘어가지 않았어요.", "결제 완료 안내 메일의 버튼을 누르면 같은 주문으로 이어서 받을 수 있습니다. 검사한 파일을 다시 올려 달라는 안내가 나오면 그 파일을 올려 주세요."),
    ("내 글은 저장되나요?", "무료 검사에 넣은 글은 자동 삭제됩니다. 문서 개선을 결제한 문서는 이어서 받기와 다시 개선을 위해 7일 동안만 보관한 뒤 자동 삭제합니다. 결과 파일과 결과확인서는 메일로 보내는 데만 씁니다."),
]


def faq_extra(k):
    w = BR[k]["tool_word"]
    out = [("토큰 코드가 있어요.", "이미 받은 토큰 코드는 %s(<a href=\"/humanize/\">/humanize/</a>)에서 그대로 쓸 수 있습니다. 메일의 버튼을 누르면 그 화면으로 바로 열립니다." % w)]
    if k == "hg":   # 2026.12.07 한국휴머나이징만: 파일 형식 · 맞춤법(사실대로)
        out += [("한글(HWP) 파일도 그대로 돌려받나요?", "네. 한글(HWP · HWPX)과 워드(DOCX)는 올린 파일에서 바뀐 문단만 고쳐 같은 형식의 파일로 드립니다. PDF는 본문 글로 새 PDF를 만들어 드려서 원래 꾸밈은 달라질 수 있어요. 텍스트(TXT · MD)는 같은 형식으로 드립니다."),
                ("맞춤법 검사도 해 주나요?", "한국휴머나이징은 맞춤법 검사기가 아니에요. AI가 쓴 티가 나는 번역투 · 명사 나열 · 긴 문장 · 겹말을 우리말답게 고치는 윤문 서비스입니다. 띄어쓰기와 표기는 받은 뒤 맞춤법 검사기로 한 번 더 확인해 주세요.")]
    return out


# ---------------- 조각 ----------------
def cfg_json(k):
    b = BR[k]
    cfg = {"api": KC_API, "demo": False, "brand": b["name"], "fileTag": b["tag"], "prem": False, "chatUrl": "mailto:" + b["mail"],
           "price": _pr(k), "was": WAS, "priceNote": "문서 1건 · 결제 즉시 시작",
           "fine": "결제는 %s 운영사 성균관컨설팅의 안전결제로 진행돼요." % b["name"],   # 12.01 12:21 대표 쿠션 문구(결제 버튼 바로 아래)
           "inc": ["블라인드된 문장까지 문서 전체 개선", "올린 파일과 같은 형식 · 이메일 자동 발송", "AI 작성률 검사 결과확인서(PDF) 함께 제공", "보통 5분 이내 개선 완료"],   # 12.02 13:00 대표 결과확인서 함께 제공
           "buy": "https://skkc.co.kr/shop_view/?idx=%d&kc=1" % b["idx"], "root": "/",
           "txt": {"done": "AI 작성률 분석이 끝났어요.", "go": "지금 문서 개선하기", "view": "상세 결과 보기", "again": "새 문서 검사"}}
    return _na(k, json.dumps(cfg, ensure_ascii=False, separators=(",", ":")))


def tool_html(k):
    t = parts()["tool"]
    return t


def off_pct(k=None):
    """정가 대비 할인율(반올림). 12.14 39,000원 · 정가 300,000원 87(예전 19,900원 49 · 19,000원 51)"""
    return int(round((WAS - _pr(k)) * 100.0 / WAS))


def was_html(k=None):
    """(% 는 &#37; 로 씀: 요금 쪽처럼 이 글을 다시 % 로 채우는 곳이 있어서)
    2026.12.12 대표 '줄 찍 하나 그어져 있는 게 정가 금액도 잘 안 보임 · 담백하지만 구매욕구 있게': '정가' 글자를 보이게, 진한 회색 얇은 줄 + 작은 빨간 할인율 알약"""
    return '<span class="au-was"><span class="au-was__lb">정가</span><s>%s</s></span><span class="au-off">%d&#37; 할인</span>' % (won(WAS), off_pct(k))


def price_inline(k=None):
    return '%s<b>%s</b>' % (was_html(k), won(_pr(k)))


def hero(k):
    C = COPY[k]
    steps = [("1", "무료 검사", "파일만 올리면 바로"), ("2", "결제 즉시 시작", "문서 1건 " + won(_pr(k))), ("3", "파일 받기", "같은 형식 · 이메일 발송")]
    trust = [("user", "회원가입 없이"), ("file", "한글 · 워드 · PDF · 텍스트"), ("lock", "문서 자동 삭제")]
    # 휴대폰에서는 제목 · 설명 → 검사 칸 → 진행 순서 · 값 · 믿음 줄 순서(첫 화면에 파일 올리기가 보이게), 넓은 화면은 왼쪽 글 · 오른쪽 검사 칸
    return _na(k, ('<section class="au-hero" id="top"><div class="au-hero__bg" aria-hidden="true"><i></i><i></i></div><div class="au-wrap au-hero__in">'
            '<div class="au-copy"><p class="au-eyebrow"><span class="au-live"></span>%s</p><h1 class="au-h1">%s</h1><p class="au-lead">%s</p></div>'
            '<div class="au-toolw" id="tool">%s</div>'
            '<div class="au-copy2"><ol class="au-steps" aria-label="진행 순서">%s</ol>'
            '<div class="au-pricebar"><span class="au-pricebar__lb">%sAI 작성률 자동 개선</span><span class="au-pricebar__v">%s</span><small>문서 1건</small></div>'
            '<ul class="au-trust">%s</ul></div></div></section>'
            '<div class="au-wrap au-resw"><div class="kc kc-resx" id="kcRes" hidden aria-live="polite"></div></div>') % (
        C["eyebrow"], C["h1"], C["lead"], tool_html(k),
        "".join('<li><b>%s</b><span>%s<small>%s</small></span></li>' % s for s in steps),
        ic("bolt"), price_inline(k),
        "".join("<li>%s%s</li>" % (ic(i), t) for i, t in trust)))


HOW = [("scan", "무료 검사", "문서를 올리면 문장마다 AI 패턴을 찾아 AI 작성률을 바로 보여 드려요."),
       ("card", "간편 결제", "결과 화면에서 바로 결제해요. 회원가입 없이 이메일만 적으면 돼요."),
       ("bolt", "자동 개선", "결제가 끝나면 문서 전체를 자동으로 다듬어요. 보통 5분 이내에 끝나요."),
       ("down", "파일 받기", "같은 형식의 파일과 AI 작성률 검사 결과확인서(PDF)를 받고, 이메일로도 자동으로 받아요.")]


def how(k=None):
    li = "".join('<li%s><span class="au-flow__n">STEP %02d</span><span class="au-flow__ic">%s</span><b>%s</b><p>%s</p></li>' % (
        ' class="is-key"' if i == 3 else "", i + 1, ic(a), b, c) for i, (a, b, c) in enumerate(HOW))
    return ('<section class="au-sec" id="how"><div class="au-wrap"><div class="au-head"><p class="au-kick">HOW IT WORKS</p>'
            '<h2 class="au-h2">결제부터 파일 받기까지,<br><em>보통 5분이면 끝나요</em></h2><p class="au-sub">상담이나 기다림 없이, 결제하는 순간 자동으로 시작돼요.</p></div>'
            '<ol class="au-flow">%s</ol></div></section>') % li if k is None else _na(k, how())


def price(k):
    # 2026.12.01 11:44 대표: 카드 알약 '이메일 자동 발송' → '개선 결과물 이메일로 10분 이내 발송'(상품 그림 render_auto.py 와 같게)
    # 2026.12.01 12:18 대표: '1분이라면 10분으로 하지말고 5분 이내로 안내를 바꿔' → 카드 · 알약 · 안내 글의 10분을 5분으로(예전 값 10)
    # 2026.12.01 12:27 대표: 'AI 패턴 제거 원문 의미 유지가 더 중요한건데 5분 이내 개선 완료 이거 위치를 서로 바꿔야할것같은데' → 큰 글씨 'AI 패턴 제거 / 원문 의미 유지', 아래 오른쪽 '5분 이내 개선 완료'
    inc = ["블라인드된 AI 패턴 문장까지 문서 전체 개선", "올린 파일과 같은 형식(한글 · 워드 · PDF · 텍스트)으로 받기", "AI 작성률 검사 결과확인서(PDF) 함께 제공", "개선 전후 AI 작성률을 같은 기준으로 비교", "주문할 때 적은 이메일로 결과 파일 자동 발송"]
    return _na(k, ('<section class="au-sec au-sec--soft" id="price"><div class="au-wrap au-price">'
            '<div class="au-card" role="img" aria-label="AI 작성률 자동 개선: 결제 즉시 시작, 문서 전체 개선, 개선 결과물 이메일로 5분 이내 발송, AI 작성률 개선 · 원문 의미 유지, 한글 · 워드 · PDF · 텍스트, 5분 이내 개선 완료">'
            '<p class="au-card__t"><span>%s</span>AI 작성률 자동 개선</p><div class="au-card__chips"><span>결제 즉시 시작</span><span>문서 전체 개선</span><span>개선 결과물 이메일로 5분 이내 발송</span></div>'
            '<p class="au-card__big au-card__big--t"><b>AI 작성률 개선</b><b>원문 의미 유지</b></p>'   # 12.14 17:58 대표 'AI 패턴 제거라고 하면 너무 문장을 삭제하는 느낌' → 'AI 작성률 개선'(예전 AI 패턴 제거)
            '<div class="au-card__ft"><span>한글 · 워드 · PDF · 텍스트</span><b>5분 이내 개선 완료</b></div></div>'
            '<div class="au-buy"><p class="au-kick">PRICE</p><h2 class="au-h2">문서 1건,<br><em>결제 한 번으로 끝</em></h2>'
            '<p class="au-buy__was">%s</p><p class="au-buy__price"><b>%s<i>원</i></b></p>'
            '<p class="au-buy__note">부가세 포함 · 문서 1건</p>'   # 12.12 15:18 대표 '글씨가 너무 많은데': 할인 금액 줄은 뺌(정가 · 할인율은 위 줄)
            '<ul class="au-buy__inc">%s</ul>'
            '<a class="au-btn au-btn--p" href="#tool" data-tool>%s무료 검사부터 하기</a>'
            '<p class="au-buy__fine">%s결제는 운영사 성균관컨설팅 안전결제로 진행돼요. 회원가입 없이 이메일만 적으면 돼요.</p>'
            '<p class="au-buy__tok">토큰 코드가 있다면 <a href="/humanize/">%s</a>에서 그대로 쓰세요.</p></div></div></section>') % (
        ic("bolt"), was_html(k), "{:,}".format(_pr(k)), "".join("<li>%s%s</li>" % (ic("check"), x) for x in inc), ic("scan"), ic("shield"), BR[k]["tool_word"]))


def niche(k):
    C = COPY[k]
    cards = "".join('<article class="au-nc"><span class="au-nc__n">%02d</span><h3>%s</h3><p>%s</p><p class="au-nc__fix">%s%s</p></article>' % (
        i + 1, esc(t), esc(a), ic("check"), esc(f)) for i, (t, a, f) in enumerate(C["niche"]))
    links = "".join('<a class="au-chip" href="/%s">%s%s</a>' % (u, esc(t), ic("arrow")) for u, t in C["niche_links"])
    return _na(k, ('<section class="au-sec" id="niche"><div class="au-wrap"><div class="au-head"><p class="au-kick">%s</p><h2 class="au-h2">%s</h2><p class="au-sub">%s</p></div>'
            '<div class="au-ncs">%s</div><div class="au-chips">%s</div></div></section>') % (esc(C["niche_kick"]), C["niche_h"], esc(C["niche_sub"]), cards, links))


def faq_items(k):
    return FAQ + faq_extra(k)


def faq(k):
    qa = "".join('<details class="au-qa"%s><summary>%s<span>%s</span><i aria-hidden="true"></i></summary><p>%s</p></details>' % (
        " open" if i == 0 else "", ic("q"), esc(q), a) for i, (q, a) in enumerate(faq_items(k)))
    return _na(k, ('<section class="au-sec au-sec--soft" id="faq"><div class="au-wrap au-faqw"><div class="au-head au-head--l"><p class="au-kick">FAQ</p>'
            '<h2 class="au-h2">결제 전에<br><em>가장 많이 묻는 것</em></h2><p class="au-sub">더 궁금한 점은 <a href="/faq/">자주 묻는 질문</a>이나 <a href="mailto:%s">%s</a>로 물어보세요.</p></div>'
            '<div class="au-faq">%s</div></div></section>') % (BR[k]["mail"], BR[k]["mail"], qa))


def final(k):
    return ('<section class="au-final"><div class="au-wrap"><div class="au-final__in"><h2>제출 전에, AI 작성률부터 확인하세요</h2>'
            '<p>무료로 검사하고, 높게 나오면 그 자리에서 바로 낮추세요. 문서 1건 %s</p>'
            '<a class="au-btn au-btn--w" href="#tool" data-tool>%s무료로 검사하기</a></div></div></section>') % (price_inline(k), ic("scan"))


def home_body(k, example_html=""):
    """첫 화면 본문. example_html: 사이트의 실제 측정 예시 구역(있으면 가운데에 둠)"""
    return (hero(k) + how(k) + price(k) + (example_html or "") + niche(k) + faq(k) + final(k) +
            '<div hidden data-kc-cfg="%s"></div>' % esc(cfg_json(k)))


def head_extra(k):
    """첫 화면 머리: 토큰 손님 주소(?pass= · 결제 돌아옴 · #buy 등)는 /humanize/ 로 넘김 + 자동 개선 스타일"""
    v = parts()["css_ver"][k]
    return ('<script>(function(){try{var s=location.search,h=location.hash;if(/[?&](pass|pay|paymentKey|orderId|pack|code)=/.test(s)||/^#(buy|charge|code)(-|$)/.test(h)){location.replace("/humanize/"+s+h);}}catch(e){}})();</script>'
            '<link rel="stylesheet" href="/assets/auto.css?v=%s">' % v)


def tail_scripts(textin_ver):
    return ('<script src="/assets/textin.js?v=%s" defer></script><script src="/assets/auto.js?v=%s" defer></script>'
            '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-tool]");if(!a)return;setTimeout(function(){var t=document.getElementById("kcText");if(t)try{t.focus({preventScroll:true})}catch(x){}},500)});</script>') % (textin_ver, asset_ver())


def ld(k, site_name=None):
    b, C = BR[k], COPY[k]
    prod = {"@type": "Product", "@id": b["site"] + "/#auto", "name": _na(k, "%s AI 작성률 자동 개선" % b["name"]), "brand": {"@type": "Brand", "name": b["name"]},
            "description": "문서를 올리면 AI 작성률을 무료로 검사하고, 결제하면 문서 전체의 AI 패턴 문장을 자동으로 다듬어 같은 형식(한글 · 워드 · PDF · 텍스트)의 파일과 이메일로 드립니다.",
            "image": b["site"] + "/assets/img/auto-card.jpg",
            "offers": {"@type": "Offer", "price": str(_pr(k)), "priceCurrency": "KRW", "availability": "https://schema.org/InStock", "url": b["site"] + "/#price",
                       "priceSpecification": [{"@type": "UnitPriceSpecification", "price": str(_pr(k)), "priceCurrency": "KRW"},
                                              {"@type": "UnitPriceSpecification", "priceType": "https://schema.org/ListPrice", "price": str(WAS), "priceCurrency": "KRW"}],
                       "seller": {"@type": "Organization", "name": "성균관컨설팅"}}}
    howto = {"@type": "HowTo", "name": "%s%s %s" % (b["name"], b.get("ro", "로"), b.get("label", "AI 작성률 낮추기")),   # 12.14 메인 검색어 대신 상품 이름
             "totalTime": "PT5M",   # 12.07 받침 있는 이름(한국휴머나이징)은 '으로'(BR ro)
             "step": [{"@type": "HowToStep", "position": i + 1, "name": t, "text": d, "url": b["site"] + "/#how"} for i, (_, t, d) in enumerate(HOW)]}
    strip = lambda s: html.unescape(__import__("re").sub(r"<[^>]+>", "", s))
    faqld = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip(a)}} for q, a in faq_items(k)]}
    out = [prod, howto, faqld]
    if BR[k].get("noauto"):
        out = json.loads(_na(k, json.dumps(out, ensure_ascii=False)))
    return out


# ---------------- 검색어 쪽(새 쪽 · 다시 쓴 쪽) ----------------
def art(k, crumbs, h1, lead, sections, faq_list, cta_h="내 문서로 바로 확인해 보세요"):
    """검색어 쪽 본문. sections: [(h2, html)], faq_list: [(q, a)]"""
    toc = "".join('<li><a href="#s%d">%s</a></li>' % (i + 1, esc(h)) for i, (h, _) in enumerate(sections))
    body = "".join('<section id="s%d"><h2>%s</h2>%s</section>' % (i + 1, esc(h), x) for i, (h, x) in enumerate(sections))
    qa = "".join('<details class="au-qa"><summary>%s<span>%s</span><i aria-hidden="true"></i></summary><p>%s</p></details>' % (ic("q"), esc(q), a) for q, a in faq_list)
    return _na(k, ('<section class="au-ph"><div class="au-wrap au-wrap--n">%s<h1 class="au-h1 au-h1--s">%s</h1><p class="au-lead">%s</p>'
            '<div class="au-ph__cta"><a class="au-btn au-btn--p" href="/#tool">%s무료로 검사하기</a><span class="au-ph__price">자동 개선 문서 1건 %s</span></div></div></section>'
            '<div class="au-wrap au-wrap--n au-art"><nav class="au-toc" aria-label="이 글의 차례"><b>이 글의 차례</b><ol>%s</ol></nav>%s'
            '<section class="au-art__faq"><h2>자주 묻는 질문</h2><div class="au-faq">%s</div></section>'
            '<div class="au-artcta"><b>%s</b><p>문서를 올리면 AI 작성률과 AI 패턴 문장을 무료로 보여 드려요. 결제하면 문서 전체를 자동으로 다듬어 같은 형식의 파일로 드립니다.</p>'
            '<a class="au-btn au-btn--p" href="/#tool">%s무료로 검사하기</a></div></div>') % (
        crumbs, h1, lead, ic("scan"), price_inline(k), toc, body, qa, esc(cta_h), ic("scan")))


def ld_article(k, path, h1, desc, faq_list, today):
    b = BR[k]
    strip = lambda s: html.unescape(__import__("re").sub(r"<[^>]+>", "", s))
    a = {"@type": "Article", "headline": strip(h1)[:110], "description": desc, "inLanguage": "ko", "datePublished": today, "dateModified": today,
         "author": {"@type": "Organization", "name": b["full"]}, "publisher": {"@type": "Organization", "name": b["full"]}, "mainEntityOfPage": b["site"] + "/" + path}
    f = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip(x)}} for q, x in faq_list]}
    return [a, f]

def cfg_div(k):
    return '<div hidden data-kc-cfg="%s"></div>' % esc(cfg_json(k))


def land_hero(k, eyebrow, h1, lead, crumbs=""):
    """검색어 쪽 첫 화면: 그 쪽의 제목 · 설명 + 같은 검사 칸(결과 · 결제 흐름은 첫 화면과 같음)"""
    steps = [("1", "무료 검사", "파일만 올리면 바로"), ("2", "결제 즉시 시작", "문서 1건 " + won(_pr(k))), ("3", "파일 받기", "같은 형식 · 이메일 발송")]
    return _na(k, ('<section class="au-hero au-hero--land" id="top"><div class="au-hero__bg" aria-hidden="true"><i></i><i></i></div><div class="au-wrap au-hero__in">'
            '<div class="au-copy">%s<p class="au-eyebrow"><span class="au-live"></span>%s</p><h1 class="au-h1 au-h1--s">%s</h1><p class="au-lead">%s</p></div>'
            '<div class="au-toolw" id="tool">%s</div>'
            '<div class="au-copy2"><ol class="au-steps" aria-label="진행 순서">%s</ol>'
            '<div class="au-pricebar"><span class="au-pricebar__lb">%sAI 작성률 자동 개선</span><span class="au-pricebar__v">%s</span><small>문서 1건</small></div></div></div></section>'
            '<div class="au-wrap au-resw"><div class="kc kc-resx" id="kcRes" hidden aria-live="polite"></div></div>') % (
        crumbs, eyebrow, h1, lead, tool_html(k), "".join('<li><b>%s</b><span>%s<small>%s</small></span></li>' % s for s in steps), ic("bolt"), price_inline(k)))


def css_link(k):
    return '<link rel="stylesheet" href="/assets/auto.css?v=%s">' % parts()["css_ver"][k]
