'use strict';
if (window.top !== window.self) { document.body.textContent = '다른 사이트 안에서는 열 수 없습니다.'; throw new Error('framed'); }

/* 신상 정보는 출력 행 순서대로 [키, 출력 라벨, 입력 라벨(다를 때만)] */
const ID_ROWS = [
  [['nameKo', '이름', '이름(한국어)'], ['nameOrig', '원어', '이름(원문)']],
  [['gender', '성별'], ['age', '나이']],
  [['height', '키'], ['weight', '몸무게']],
  [['country', '거주지'], ['birthplace', '출생지']],
  [['job', '직업']],
  [['birth', '생일']],
  [['quote', '한마디']]
];
const LOOK = ['look', '외관', '', 1];

/* [제목, 영문, 항목들]  항목: "소제목" 또는 [키, 라벨, 안내, 긴글=1] */
const S = [
['신상 정보','Identification',[...ID_ROWS.flat().map(([key, label, editorLabel = label]) => [key, editorLabel]), LOOK]],
['상세 정보','Profile',['성격',['mbti','MBTI'],['habitSpeech','말버릇'],['personality','성격 상세','',1],'신념',['motto','좌우명'],['align','선악 성향'],['values','가치관','',1],['pursuit','인생에서 추구하는 것','',1],'판단 기준',['priority','최우선 판단 기준','돈, 명예, 건강, 사랑, 자유 등'],['priorityD','상세 설명','',1],'능력',['ability','특출난 능력'],['abilityD','상세 및 부연 설명','',1],['pros','장점','성격적, 능력적 장점',1],['cons','단점','성격적, 능력적 결함',1],'건강',['health','총체적 건강 상태'],['diet','식습관'],['smokeH','흡연 여부'],['drinkH','음주 여부'],['disease','보유 질병과 병증','',1],'트라우마',['trauma','회피·집착 대상, 공포증'],['traumaW','원인','',1],['traumaS','증세','',1],['traumaL','심각도'],'이력',['edu','학력','',1],['career','이력','',1],['special','특이사항','',1]]],
['감정과 반응','Emotional Responses',[
  '감정 표현',
  ['joy','기쁠 때','',1], ['sadness','슬플 때','',1], ['anger','화났을 때','',1],
  ['embarrassment','당황했을 때','',1], ['nervousness','긴장했을 때','',1],
  ['jealousy','질투할 때','',1], ['loneliness','외로울 때','',1],
  ['tears','울음','눈물을 보이는 상황과 우는 방식',1],
  '상황별 반응',
  ['lying','거짓말할 때','무의식적으로 드러나는 행동',1],
  ['stress','스트레스 대처','',1], ['defense','방어기제','',1],
  ['breakingPoint','감정의 한계','평정심을 잃는 순간',1]
]],
['생활 양식','Lifestyle',[
  '일상',
  ['routine','하루 일과','',1], ['sleepTime','기상·취침 시간'], ['sleepHabits','수면 습관과 잠버릇','',1],
  ['punctuality','시간 관념'], ['daysOff','휴일을 보내는 방법','',1],
  ['contact','연락 빈도와 답장 속도'], ['socialMedia','SNS 사용 성향','',1],
  '생활 환경',
  ['home','주거 공간과 인테리어','',1], ['hygiene','위생 관념'], ['tidiness','정리정돈 수준'],
  ['housework','집안일 숙련도'], ['places','자주 가는 장소','',1]
]],
['자아 인식','Self-Perception',[
  '자기 평가',
  ['selfImage','스스로 보는 모습','자신을 어떤 사람이라고 생각하는가',1],
  ['selfEsteem','자존감'], ['pride','자존심'], ['inferiority','열등감','',1], ['superiority','우월감','',1],
  ['proudOf','자랑스러운 점','',1], ['selfDislike','스스로 싫어하는 점','',1],
  '이상과 현실',
  ['recognition','인정받고 싶은 부분','',1], ['idealSelf','이상적인 자아','',1],
  ['rationalization','자기합리화','',1], ['contradictions','자각하지 못한 모순','',1],
  ['denial','인정하기 힘든 감정','',1]
]],
['재정 상황','Financial Status',['보유 자산',['asset','자산 수준'],['assetL','자산 목록','저축, 현물, 부동산, 주식, 코인 등',1],'소득',['income','소득 수준'],['incomeL','금액과 출처','월급·연봉, 비정기·불로·부가소득, 연금',1],'지출',['spend','지출 정도'],['spendL','주 소비 항목','',1],['brand','선호 브랜드'],['spendH','소비 습관 및 씀씀이','',1]]],
['비밀 정보','Classified',['목적',['goal','목표, 추구하는 바','',1],['goalW','목표를 갖게 된 이유','',1],['goalM','노력과 수단','',1],'약점',['weak','치명적인 약점','신체적 약점, 사회적 비밀, 개인적 상처',1],['weakK','아는 사람과 인원','',1],['weakH','들킨 사정','',1],['weakA','행한 대처','',1],'결핍',['lack','원했으나 갖지 못한 것','',1],['lackW','갖지 못한 이유','',1],['lackC','생긴 변화','',1],'충족',['got','원하는 대로 가진 것','',1],['gotW','얻어낼 수 있었던 이유','',1],['gotC','생긴 변화','',1],'비밀',['secret','숨기고 있는 것','',1],['secretW','생긴 시기와 까닭','',1],['secretR','숨기는 이유','',1],['secretK','아는 사람과 인원','',1],['secretH','들킨 사정','',1],['secretA','행한 대처','',1]]],
['대인관계','Relationships',[
  '관계 형성',
  ['socialCircle','관계의 넓이와 깊이','',1], ['openness','마음을 여는 속도'],
  ['familiarity','친해진 뒤의 변화','처음 만났을 때와의 차이',1],
  ['affection','친밀감 표현 방식','',1], ['trust','신뢰의 기준','',1],
  ['boundaries','타인과의 거리감','',1], ['expectations','타인에게 기대하는 점','',1],
  '타인과의 상호작용',
  ['publicImage','보이고 싶은 모습','',1], ['reputation','주변의 평판','',1],
  ['statusAttitude','나이·지위에 따른 태도','',1],
  '타인을 대하는 태도',
  ['firstMeeting','초면','',1], ['closePeople','친한 사람','',1],
  ['superiors','윗사람','',1], ['juniors','아랫사람','',1],
  '갈등과 화해',
  ['conflict','갈등 해결 방식','',1], ['apology','사과하는 방식','',1],
  ['forgiveness','용서의 기준','',1], ['cutoff','관계를 끊는 기준','',1]
]],
['선호','Preferences',[['like','선호 사항','',1],['dislike','불호 사항','',1],['hobby','취미','',1]]],
['입맛','Palate',[['taste','선호하는 맛','예: 단맛, 쓴맛'],['picky','편식','예: 가지, 당근'],['amount','식사량','대식가 / 소식가'],['coffee','커피','예: 아메리카노'],['alcohol','술','예: 소주, 무알콜'],['limit','주량','예: 소주 기준 2병'],['tobacco','담배','예: 0.3mg 하루 1갑, 비흡연']]],
['인생 타임라인','Timeline',[]],
['소지품과 상징·이미지','Belongings & Motifs',[
  '상징과 이미지',
  ['symbolColor','대표 색상'], ['symbolAnimal','상징 동물'], ['symbolFlower','상징 식물·꽃'],
  ['flowerMeaning','꽃말'], ['symbolGem','상징 보석'], ['season','어울리는 계절'],
  ['weather','어울리는 날씨'], ['timeOfDay','어울리는 시간대'], ['keywords','대표 키워드'],
  ['themeSong','테마곡','곡명과 아티스트'], ['themeLine','캐릭터를 관통하는 문장','',1],
  ['inspiration','모티브와 영감의 출처','',1]
]],
['그 외 설정','Additional Notes',[['quirk','가치관·버릇','',1],['etc','기타','',1]]]
];
const CHAPTERS = new Map(S.map(section => [section[1], section]));
const orderedChapters = () => data.order.map(id => CHAPTERS.get(id));
/* 이전 저장본의 제외 목록은 당시의 섹션 순서로 기록되어 있다. */
const LEGACY_ORDER = ['Identification', 'Profile', 'Financial Status', 'Classified', 'Development',
  'Preferences & Relations', 'Palate', 'Timeline', 'Additional Notes'];
function chapterId(id) {
  if (id === 'Interpersonal Traits') return 'Relationships';
  if (id === 'Preferences & Relations') return 'Preferences';
  return id;
}
const ITEM = [
  ['name','물건 이름'], ['appearance','외형과 상태','',1], ['origin','입수 경위','',1],
  ['use','사용 목적','',1], ['meaning','소중히 여기는 이유','',1], ['loss','분실 시 반응','',1]
];
const T = [['when','시간대'],['what','사건','출생 경위, 가정·주변 환경 등',1],['result','결과와 변화','',1]];
const KEYS = ['title', 'fileNo','author','photoUrl', ...S.flatMap(s => s[2].filter(Array.isArray).map(f => f[0]))];
const REL = [
  ['kind','관계','예: 가장 소중한 사람, 스승, 라이벌'], ['name','이름'],
  ['addressOthers','호칭','상대를 부르는 방식'], ['nicknames','불리는 별명','상대가 나를 부르는 이름'],
  ['desc','관계 설명','',1]
];
const COLOR = /^#[0-9a-f]{6}$/i;
const STORE = 'characterFile.v1', MAX = 20000, PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const $ = id => document.getElementById(id);
const blank = () => ({ f: {}, t: [], photo: '', order: [...CHAPTERS.keys()], off: [], crop: { z: 1, x: 50, y: 50 }, r: [], items: [], color: { bg: '#ffffff', title: '#1a1a1a', section: '#1a1a1a', label: '#666666', line: '#1a1a1a', soft: '#dddddd' } });
let data = blank(), canSave = true, timer;

/* 불러온 데이터는 정해진 키와 문자열만 받는다 */
function clean(raw) {
  if (!raw || typeof raw !== 'object' || !raw.f || typeof raw.f !== 'object') throw new Error('형식 오류');
  const str = v => typeof v === 'string' ? v.slice(0, MAX) : '';
  const d = blank();
  KEYS.forEach(k => d.f[k] = str(raw.f[k]));
  const rows = (list, fields) => (Array.isArray(list) ? list : []).slice(0, 100)
    .map(row => Object.fromEntries(fields.map(([key]) => [key, str(row?.[key])])));
  d.t = rows(raw.t, T);
  d.items = rows(raw.items, ITEM);
  if (typeof raw.photo === 'string' && raw.photo.length < 2e6 && PHOTO.test(raw.photo)) d.photo = raw.photo;
  if (Array.isArray(raw.order)) {
    const saved = raw.order.map(chapterId).filter(id => CHAPTERS.has(id));
    d.order = [...new Set([...saved, ...d.order])];
  }
  const excluded = (Array.isArray(raw.off) ? raw.off : [])
    .map(id => Number.isInteger(id) ? LEGACY_ORDER[id] : id);
  const num = (v, lo, hi, def) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def;
  d.crop = { z: num(raw.crop?.z, 0.5, 4, 1), x: num(raw.crop?.x, 0, 100, 50), y: num(raw.crop?.y, 0, 100, 50) };
  const old = raw.color?.ink, saved = { ...(old && { title: old, section: old, label: old }), ...raw.color };
  Object.keys(d.color).forEach(k => { if (COLOR.test(saved[k])) d.color[k] = saved[k]; });
  /* 이전 버전의 고정 관계 3칸은 새 목록으로 옮긴다 */
  const rel = Array.isArray(raw.r) ? raw.r : [['dear', '가장 소중한 사람'], ['hate', '가장 증오하는 사람'], ['hurt', '가장 상처가 된 사람']]
    .map(([k, kind]) => ({ kind, name: raw.f[k], desc: raw.f[k + 'D'] })).filter(r => r.name || r.desc);
  d.r = rows(rel, REL);
  /* 이전에 내보내지 않던 관계가 챕터 이동으로 공개되지 않도록 한다. */
  if (excluded.includes('Preferences & Relations') && d.r.some(r => r.name.trim() || r.desc.trim())) {
    excluded.push('Relationships');
  }
  d.off = [...new Set(excluded.map(chapterId).filter(id => CHAPTERS.has(id)))];
  const addressOthers = str(raw.f.addressOthers), nicknames = str(raw.f.nicknames);
  if (addressOthers.trim() || nicknames.trim()) {
    d.r.push({ kind: '공통 호칭', name: '', addressOthers, nicknames, desc: '' });
  }
  return d;
}

/* 원본은 그대로 두고, 3:4로 자른 결과(shot)를 만들어 보고서에 넣는다 */
let srcImg = null, shot = '';
function bake() {
  if (!srcImg) { shot = ''; return; }
  const { z, x, y } = data.crop, W = 600, H = 800;
  const cw = Math.min(srcImg.width, srcImg.height * 3 / 4) / z, k = W / cw;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = data.color.bg;
  g.fillRect(0, 0, W, H);
  g.drawImage(srcImg, -(srcImg.width - cw) * x / 100 * k, -(srcImg.height - cw * 4 / 3) * y / 100 * k, srcImg.width * k, srcImg.height * k);
  shot = c.toDataURL('image/jpeg', 0.85);
}
function loadPhoto() {
  srcImg = null; shot = '';
  if (!data.photo) return;
  const img = new Image(), src = data.photo;
  img.onload = () => { if (src === data.photo) { srcImg = img; bake(); render(); } };
  img.src = src;
}

function save() {
  clearTimeout(timer);
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
    canSave = true;
    $('status').textContent = '저장됨 ' + new Date().toLocaleTimeString();
  } catch { $('status').textContent = '저장 실패: 백업 파일을 내려받으세요'; }
}
function changed() {
  $('status').textContent = canSave ? '저장 대기' : '자동 저장 꺼짐';
  clearTimeout(timer);
  timer = setTimeout(() => { if (canSave) save(); render(); }, 500);
}

/* 모든 입력은 textContent로만 넣는다 (innerHTML 미사용) */
function el(doc, tag, css, text) {
  const e = doc.createElement(tag);
  if (css) e.style.cssText = css + 'letter-spacing:-0.02em;';
  if (text) e.textContent = text;
  return e;
}

function input(obj, [key, label, hint, long]) {
  const wrap = el(document, 'label', '', label);
  wrap.className = 'field';
  const i = el(document, long ? 'textarea' : 'input');
  if (!long) i.type = 'text';
  i.placeholder = hint || '';
  i.maxLength = MAX;
  i.value = obj[key] || '';
  i.oninput = () => { obj[key] = i.value; changed(); };
  wrap.append(i);
  return wrap;
}

const chapterPanels = () => [...$('editor').querySelectorAll('details[data-chapter]')];

function refreshChapterJump() {
  const jump = $('chapter-jump');
  jump.replaceChildren(new Option('챕터 바로가기', ''));
  for (const [title, id] of orderedChapters()) jump.add(new Option(title, id));
}

function addChapterHandle(panel, title) {
  const editor = $('editor');
  const handle = el(document, 'button');
  handle.className = 'chapter-handle';
  handle.type = 'button';
  handle.title = '드래그하거나 위아래 방향키로 순서 변경';
  handle.setAttribute('aria-label', title + ' 순서 변경');
  handle.setAttribute('aria-keyshortcuts', 'ArrowUp ArrowDown');
  handle.onclick = e => e.preventDefault();
  panel.firstChild.prepend(handle);

  const moveBefore = target => {
    if (target === panel || target === panel.nextElementSibling) return;
    editor.insertBefore(panel, target);
    data.order = chapterPanels().map(p => p.dataset.chapter);
    refreshChapterJump();
    render();
    changed();
  };
  handle.onkeydown = e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const all = chapterPanels(), i = all.indexOf(panel);
    if (e.key === 'ArrowUp' && i > 0) moveBefore(all[i - 1]);
    if (e.key === 'ArrowDown' && i < all.length - 1) moveBefore(all[i + 2] || null);
    handle.focus({ preventScroll: true });
    handle.scrollIntoView({ block: 'nearest' });
  };

  handle.onpointerdown = start => {
    if (!start.isPrimary || start.button !== 0) return;
    start.preventDefault();
    handle.setPointerCapture(start.pointerId);
    const all = chapterPanels();
    const ghost = el(document, 'div', '', title);
    ghost.className = 'chapter-ghost';
    const scroller = getComputedStyle(editor).overflowY === 'auto' ? editor : document.scrollingElement;
    const controls = editor.querySelector('.panel-controls');
    let y = start.clientY, frame, target, marker;
    const update = () => {
      target = all.find(p => {
        const box = p.getBoundingClientRect();
        return y < box.top + box.height / 2;
      }) || null;
      marker?.classList.remove('drop-before', 'drop-after');
      marker = target || all[all.length - 1];
      marker.classList.add(target ? 'drop-before' : 'drop-after');
    };
    const scroll = () => {
      const box = editor.getBoundingClientRect();
      const top = Math.max(0, controls.getBoundingClientRect().bottom), bottom = Math.min(innerHeight, box.bottom);
      const dy = Math.min(0, y - top - 44) + Math.max(0, y - bottom + 44);
      if (dy) {
        scroller.scrollTop += Math.max(-16, Math.min(16, dy / 3));
        update();
      }
      frame = requestAnimationFrame(scroll);
    };
    const finish = commit => {
      cancelAnimationFrame(frame);
      handle.onpointermove = handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = null;
      document.removeEventListener('keydown', escape);
      if (handle.hasPointerCapture(start.pointerId)) handle.releasePointerCapture(start.pointerId);
      panel.classList.remove('moving');
      marker?.classList.remove('drop-before', 'drop-after');
      ghost.remove();
      if (commit && marker) moveBefore(target);
    };
    const escape = e => { if (e.key === 'Escape') finish(false); };
    document.addEventListener('keydown', escape);
    handle.onpointermove = e => {
      y = e.clientY;
      if (!ghost.isConnected) {
        if (Math.abs(y - start.clientY) < 4) return;
        document.body.append(ghost);
        panel.classList.add('moving');
        frame = requestAnimationFrame(scroll);
      }
      ghost.style.left = Math.min(e.clientX + 12, innerWidth - ghost.offsetWidth - 8) + 'px';
      ghost.style.top = y + 'px';
      update();
    };
    handle.onpointerup = () => finish(true);
    handle.onpointercancel = handle.onlostpointercapture = () => finish(false);
  };
}

function form() {
  const root = $('editor');
  root.textContent = '';
  const controls = el(document, 'div');
  controls.className = 'panel-controls';
  const jump = el(document, 'select');
  jump.id = 'chapter-jump';
  jump.setAttribute('aria-label', '챕터 바로가기');
  jump.onchange = () => {
    const target = chapterPanels().find(p => p.dataset.chapter === jump.value);
    if (!target) return;
    jump.value = '';
    target.open = true;
    const summary = target.querySelector('summary');
    summary.focus({ preventScroll: true });
    summary.scrollIntoView({ block: 'start' });
  };
  controls.append(jump);
  for (const [label, open] of [['전체 펼치기', true], ['전체 접기', false]]) {
    const button = el(document, 'button', '', label);
    button.type = 'button';
    button.onclick = () => {
      root.querySelectorAll('details').forEach(panel => { panel.open = open; });
      if (!open && controls.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    };
    controls.append(button);
  }
  root.append(controls);
  refreshChapterJump();
  const panel = (title, open) => {
    const d = el(document, 'details');
    d.open = open;
    d.append(el(document, 'summary', '', title));
    root.append(d);
    return d;
  };
  const head = panel('문서 설정과 프로필 사진', true);
  head.append(input(data.f, ['title', '프로필 제목', '결과물 맨 위에 크게 표시됩니다']), input(data.f, ['fileNo', '문서 번호', '예: 001']), input(data.f, ['author', '작성자']));
  const pick = el(document, 'label', '', '프로필 사진 (PNG, JPG, WEBP)');
  pick.className = 'field';
  const file = el(document, 'input');
  file.type = 'file';
  file.accept = 'image/png,image/jpeg,image/webp';
  file.onchange = () => photo(file.files[0]);
  pick.append(file);
  const del = el(document, 'button', '', '사진 제거');
  del.onclick = () => { data.photo = ''; file.value = ''; loadPhoto(); changed(); };
  const tools = el(document, 'div');
  [['z', '확대·축소', 0.5, 4, 0.01], ['x', '좌우 위치', 0, 100, 1], ['y', '상하 위치', 0, 100, 1]].forEach(([k, label, min, max, step]) => {
    const wrap = el(document, 'label', '', label);
    wrap.className = 'field';
    const r = el(document, 'input');
    r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = data.crop[k]; r.dataset.k = k;
    r.oninput = () => { data.crop[k] = Number(r.value); bake(); render(); changed(); };
    wrap.append(r);
    tools.append(wrap);
  });
  const get = el(document, 'button', 'margin-left:6px', '자른 사진 내려받기');
  get.onclick = async () => {
    if (!shot) return alert('먼저 사진을 선택하세요.');
    const a = el(document, 'a');
    a.href = shot; a.download = fileName('.jpg'); a.click();
  };
  head.append(pick, tools, del, get, input(data.f, ['photoUrl', '내보낼 때 쓸 이미지 주소 (선택)', 'https:// 티스토리에 올린 이미지 주소']));

  const colors = panel('색상', false);
  const DARK = ['#1a1a1a', '#1f3a5f', '#6b2737', '#2f4f3a', '#5a4632'];
  [['bg', '배경색', ['#ffffff', '#f6f3ec', '#eef1f4', '#f7eeee', '#eef3ee']],
   ['title', '제목 색', DARK],
   ['section', '부제 색', DARK],
   ['label', '부부제(항목명) 색', ['#666666', ...DARK.slice(1)]],
   ['line', '진한 구분선 색', DARK],
   ['soft', '연한 구분선 색', ['#dddddd', '#c9d3e0', '#e3cdd1', '#cbdccf', '#ddd2c2']]].forEach(([k, label, presets]) => {
    const wrap = el(document, 'div', '', label);
    wrap.className = 'field';
    const line = el(document, 'div', 'display:flex;gap:8px;margin-top:8px;align-items:center;');
    const pick = el(document, 'input');
    pick.type = 'color'; pick.value = data.color[k]; pick.title = '직접 고르기';
    const set = c => { data.color[k] = pick.value = c; bake(); render(); changed(); };
    pick.oninput = () => set(pick.value);
    presets.forEach(c => {
      const b = el(document, 'button');
      b.className = 'swatch'; b.style.background = c; b.title = c; b.setAttribute('aria-label', label + ' ' + c);
      b.onclick = () => set(c);
      line.append(b);
    });
    line.append(pick);
    wrap.append(line);
    colors.append(wrap);
  });

  orderedChapters().forEach(([ko, en, fields]) => {
    const p = panel(ko, en === 'Identification');
    p.dataset.chapter = en;
    addChapterHandle(p, ko);
    const inc = el(document, 'label', '', ' 내보내기에 포함');
    inc.className = 'field';
    const c = el(document, 'input');
    c.type = 'checkbox';
    c.checked = !data.off.includes(en);
    c.onchange = () => { data.off = c.checked ? data.off.filter(id => id !== en) : [...data.off, en]; changed(); };
    inc.prepend(c);
    p.append(inc);
    if (en === 'Belongings & Motifs') {
      p.append(el(document, 'h3', '', '소지품'));
      list(p, data.items, ITEM, '소지품 추가');
    }
    fields.forEach(f => p.append(Array.isArray(f) ? input(data.f, f) : el(document, 'h3', '', f)));
    if (en === 'Timeline') list(p, data.t, T, '사건 추가');
    if (en === 'Relationships') {
      p.append(el(document, 'h3', '', '인물별 관계'));
      list(p, data.r, REL, '관계 추가');
    }
  });
}

function list(panel, arr, fields, addLabel) {
  const box = el(document, 'div');
  const draw = () => {
    box.textContent = '';
    arr.forEach((row, i) => {
      const r = el(document, 'div');
      r.className = 'row';
      fields.forEach(f => r.append(input(row, f)));
      const x = el(document, 'button', '', '이 항목 삭제');
      x.onclick = () => { if (confirm('이 항목을 삭제할까요?')) { arr.splice(i, 1); draw(); changed(); } };
      r.append(x);
      box.append(r);
    });
  };
  const add = el(document, 'button', '', addLabel);
  add.onclick = () => { arr.push(Object.fromEntries(fields.map(([key]) => [key, '']))); draw(); changed(); };
  draw();
  panel.append(box, add);
}

async function photo(f) {
  if (!f) return;
  try {
    if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 15e6) throw new Error();
    const img = await createImageBitmap(f);
    const k = Math.min(1, 1000 / Math.max(img.width, img.height));
    const c = el(document, 'canvas');
    c.width = Math.round(img.width * k);
    c.height = Math.round(img.height * k);
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    data.photo = c.toDataURL('image/jpeg', 0.85); /* 다시 그리면서 위치정보 등 메타데이터 제거 */
    data.crop = blank().crop;
    document.querySelectorAll('input[type=range]').forEach(r => { r.value = data.crop[r.dataset.k]; });
    loadPhoto();
    changed();
  } catch { alert('15MB 이하의 PNG, JPG, WEBP 파일을 선택하세요.'); }
}

/* 사건 파일 보고서. 티스토리에서도 유지되도록 인라인 스타일만 사용 */
/* 글꼴은 지정하지 않고 브라우저 설정(initial: 표준, monospace: 고정폭)을 따른다 */
const MONO = "font-family:'Courier New',Courier,monospace;";
const BODY = 'font-family:Arial,Helvetica,-webkit-standard,sans-serif;';
const WRAP = 'white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere;';
const LINE = 'line-height:1.6;';
function report(doc, exporting) {
  const d = (css, text) => el(doc, 'div', LINE + css, text);
  const f = data.f, v = k => (f[k] || '').trim();
  const root = d(BODY + 'font-weight:300;-webkit-font-smoothing:antialiased;max-width:760px;margin:0 auto;padding:28px 22px;background:' + data.color.bg + ';color:#1A1A1A;text-align:left;font-size:14px;box-sizing:border-box;');

  root.lang = 'ko';

  const tint = k => 'color:' + data.color[k] + ';';
  const CT = tint('title'), CS = tint('section'), CL = tint('label');

  /* Enter는 1.6배 줄 간격, 빈 줄은 단락 사이 공간 */
  const paras = (css, value) => d(css + WRAP, value.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n'));
  const pair = (label, value) => {
    const r = d('display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;padding:12px 0;border-bottom:1px solid ' + data.color.soft + ';flex:0 0 100%;box-sizing:border-box;');
    r.append(d(CL + 'flex:0 0 92px;font-size:12px;' + WRAP, label), paras('flex:1 1 120px;min-width:0;', value));
    return r;
  };
  const heading = (en, ko) => {
    const h = d(CS + 'display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;column-gap:8px;border-bottom:1px solid ' + data.color.line + ';margin-top:36px;padding-bottom:6px;');
    h.append(d(MONO + 'font-size:17px;font-weight:700;', en.toUpperCase()), d('font-size:12px;', ko));
    return h;
  };

  const top = d(CT + 'display:flex;align-items:baseline;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;');
  top.append(d(MONO + WRAP + 'line-height:1.7;', 'CHARACTER RECORDS\nPersonnel Observation File'), d(MONO + WRAP + 'line-height:1.7;border-left:1px solid ' + data.color.line + ';padding-left:12px;', 'FILE NO. ' + (v('fileNo') || '—') + '\nDATE ' + new Date().toLocaleDateString('sv-SE') + (v('author') ? '\nOBSERVER ' + v('author') : '')));
  root.append(top, d(CT + WRAP + 'font-size:36px;line-height:1.25;font-weight:700;margin-top:24px;border-bottom:2px solid ' + data.color.line + ';padding-bottom:14px;', v('title') || 'Character Profile'));

  /* 신상 정보: 사진 옆에 기본 항목을 배치하고 외관은 아래 전체 너비로 출력 */
  const identification = doc.createDocumentFragment();
  const [ko0, en0] = CHAPTERS.get('Identification');
  const show = !data.off.includes(en0);
  const rows = show ? ID_ROWS
    .map(group => group.filter(([key]) => v(key)))
    .filter(group => group.length) : [];
  const look = show ? v(LOOK[0]) : '';
  const src = exporting && /^https:\/\/\S+$/.test(v('photoUrl')) ? v('photoUrl') : shot;
  if (rows.length || look) identification.append(heading(en0, ko0));
  if (src || rows.length) {
    /* 한 줄 높이와 상하 여백·테두리로 사진의 최소 폭을 잡고, 줄바꿈은 그리드가 반영한다. */
    const paired = src && rows.length;
    const photoWidth = `calc((1.6em + 15px) * ${rows.length} * .75)`;
    /* 사진 옆에 정보란과 간격을 확보할 수 없으면 두 항목이 각각 한 행을 쓴다. */
    const gap = 16, minInfoWidth = 216;
    const span = paired ? `grid-column:span calc(1 + max(0,sign(${photoWidth} + ${minInfoWidth + gap}px - 100cqw)));` : '';
    const hero = d('margin-top:16px;' + (paired
      ? `display:grid;container-type:inline-size;grid-template-columns:minmax(min(${photoWidth},100% - ${minInfoWidth + gap}px),max-content) minmax(min(${minInfoWidth}px,100% - ${gap}px),1fr);grid-auto-rows:1fr;gap:${gap}px;`
      : ''));
    if (src) {
      const col = d(paired
        ? span + 'position:relative;justify-self:start;height:100%;aspect-ratio:3/4;min-width:0;max-width:100%;'
        : 'width:38%;max-width:220px;min-width:110px;');
      const size = paired
        ? 'position:absolute;inset:0;margin:0;height:100%;width:100%;object-fit:contain;object-position:left top;'
        : 'width:100%;height:auto;margin:0;object-fit:cover;';
      const img = el(doc, 'img', 'display:block;aspect-ratio:3/4;border:0;outline:0;box-shadow:none;padding:0;transform:none;' + size);
      img.alt = '프로필 사진';
      img.src = src;
      col.append(img);
      hero.append(col);
    }
    if (rows.length) {
      const col = d(span + 'min-width:0;');
      const line = () => d('display:flex;align-items:baseline;column-gap:12px;padding:7px 0;border-bottom:1px solid ' + data.color.soft + ';');
      const cell = (label, value) => {
        const c = d('flex:1 1 0;min-width:0;display:flex;align-items:baseline;column-gap:6px;');
        c.append(d(CL + 'flex:0 0 40px;font-size:12px;', label), paras('flex:1;min-width:0;', value));
        return c;
      };
      rows.forEach(group => {
        const row = line();
        group.forEach(([k, label]) => row.append(cell(label, v(k))));
        col.append(row);
      });
      hero.append(col);
    }
    identification.append(hero);
  }
  if (look) identification.append(pair(LOOK[1], look));

  orderedChapters().forEach(([ko, en, fields]) => {
    if (en === en0) { root.append(identification); return; }
    if (data.off.includes(en)) return;
    const body = d('display:flex;flex-wrap:wrap;');
    const subheading = text => body.append(d(CS + 'flex:0 0 100%;font-weight:700;margin-top:20px;', text));
    if (en === 'Belongings & Motifs') {
      const items = data.items.filter(item => ITEM.some(([key]) => item[key].trim()));
      items.forEach((item, i) => {
        subheading(items.length === 1 ? '소지품' : `소지품 ${i + 1}`);
        ITEM.forEach(([key, label]) => {
          if (item[key].trim()) body.append(pair(label, item[key].trim()));
        });
      });
    }
    let sub = '';
    fields.forEach(x => {
      if (!Array.isArray(x)) { sub = x.split(' (')[0]; return; }
      const [key, label] = x;
      if (!v(key)) return;
      if (sub) { subheading(sub); sub = ''; }
      body.append(pair(label, v(key)));
    });
    if (en === 'Timeline') data.t.filter(r => r.when || r.what || r.result).forEach(r => {
      const row = d('flex:0 0 100%;display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 10px;padding:12px 0;border-bottom:1px solid ' + data.color.soft + ';');
      const main = d('flex:1 1 200px;min-width:0;border-left:1px dotted ' + data.color.soft + ';padding-left:12px;');
      main.append(paras('', r.what));
      if (r.result) main.append(paras('color:#555;margin-top:12px;', '→ ' + r.result));
      row.append(d(CL + WRAP + 'flex:0 0 60px;', r.when), main);
      body.append(row);
    });
    if (en === 'Relationships') {
      const rel = data.r.filter(r => r.name.trim() || r.addressOthers.trim() || r.nicknames.trim() || r.desc.trim());
      if (rel.length) subheading('인물별 관계');
      rel.forEach(r => {
        const lines = [r.name.trim()];
        if (r.addressOthers.trim()) lines.push('호칭 · ' + r.addressOthers.trim());
        if (r.nicknames.trim()) lines.push('불리는 별명 · ' + r.nicknames.trim());
        lines.push(r.desc.trim());
        body.append(pair(r.kind.trim() || '관계', lines.filter(Boolean).join('\n')));
      });
    }
    if (body.childNodes.length) root.append(heading(en, ko), body);
  });
  root.append(d(CT + MONO + 'margin-top:36px;border-top:1px solid ' + data.color.line + ';padding-top:8px;font-size:11px;', 'END OF FILE'));
  return root;
}

function render() {
  const p = $('preview'), y = p.scrollTop;
  p.replaceChildren(report(document, false));
  p.scrollTop = y;
}
const exported = () => report(document.implementation.createHTMLDocument(''), true).outerHTML;

function download(name, text, type) {
  const a = el(document, 'a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const fileName = ext => (data.f.title || data.f.nameKo || 'character').replace(/[\\/:*?"<>|]/g, '_').slice(0, 40) + ext;

$('save').onclick = () => {
  if (!canSave && !confirm('읽지 못한 기존 저장 데이터를 덮어씁니다. 계속할까요?')) return;
  save();
};
$('backup').onclick = () => download(fileName('.json'), JSON.stringify(data), 'application/json');
$('down').onclick = () => download(fileName('.html'), '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Character File</title></head><body style="margin:0;background:' + data.color.bg + '">' + exported() + '</body></html>', 'text/html');
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(exported()); $('status').textContent = '복사됨: 티스토리 HTML 모드에 붙여넣으세요'; }
  catch { alert('복사하지 못했습니다. HTML 다운로드를 이용하세요.'); }
};
$('load').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f || !confirm('현재 작성 중인 내용을 불러온 파일로 바꿉니다. 계속할까요?')) return;
  try {
    if (f.size > 5e6) throw new Error();
    data = clean(JSON.parse(await f.text()));
    form(); loadPhoto(); render(); changed();
  } catch { alert('이 프로그램에서 만든 백업 파일이 아닙니다.'); }
};
$('wipe').onclick = () => {
  if (!confirm('작성 내용과 이 브라우저의 저장본을 모두 지웁니다. 되돌릴 수 없습니다.')) return;
  clearTimeout(timer);
  try { localStorage.removeItem(STORE); } catch {}
  data = blank(); canSave = true; form(); loadPhoto(); render();
  $('status').textContent = '삭제됨';
};
addEventListener('pagehide', () => { if (canSave && $('status').textContent === '저장 대기') save(); });

try {
  const s = localStorage.getItem(STORE);
  if (s) data = clean(JSON.parse(s));
} catch {
  canSave = false;
  $('status').textContent = '저장본을 읽지 못해 자동 저장을 껐습니다';
}
form();
loadPhoto();
render();
