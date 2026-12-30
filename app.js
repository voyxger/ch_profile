'use strict';
if (window.top !== window.self) { document.body.textContent = '다른 사이트 안에서는 열 수 없습니다.'; throw new Error('framed'); }

/* [제목, 영문, 항목들]  항목: "소제목" 또는 [키, 라벨, 안내, 긴글=1] */
const S = [
['신상 정보','Identification',[['nameKo','이름(한국어)'],['nameOrig','이름(원문)'],['birth','생일'],['age','나이'],['gender','성별'],['height','키'],['weight','몸무게'],['country','거주지(국가)'],['job','직업'],['look','외모 설명','',1]]],
['상세 정보','Profile',['성격',['mbti','MBTI'],['habitSpeech','말버릇'],['personality','성격 상세','',1],'신념',['motto','좌우명'],['align','선악 성향'],['values','가치관','',1],['pursuit','인생에서 추구하는 것','',1],'판단 기준',['priority','최우선 판단 기준','돈, 명예, 건강, 사랑, 자유 등'],['priorityD','상세 설명','',1],'능력',['ability','특출난 능력'],['abilityD','상세 및 부연 설명','',1],['pros','장점','성격적, 능력적 장점',1],['cons','단점','성격적, 능력적 결함',1],'건강',['health','총체적 건강 상태'],['diet','식습관'],['smokeH','흡연 여부'],['drinkH','음주 여부'],['disease','보유 질병과 병증','',1],'트라우마 (없으면 비워 두세요)',['trauma','회피·집착 대상, 공포증'],['traumaW','원인','',1],['traumaS','증세','',1],['traumaL','심각도'],'이력',['edu','학력','',1],['career','이력','',1],['hobby','취미','',1],['special','특이사항','',1]]],
['재정 상황','Financial Status',['보유 자산',['asset','자산 수준'],['assetL','자산 목록','저축, 현물, 부동산, 주식, 코인 등',1],'소득',['income','소득 수준'],['incomeL','금액과 출처','월급·연봉, 비정기·불로·부가소득, 연금',1],'지출',['spend','지출 정도'],['spendL','주 소비 항목','',1],['brand','선호 브랜드'],['spendH','소비 습관 및 씀씀이','',1]]],
['비밀 정보','Classified',['목적',['goal','목표, 추구하는 바','',1],['goalW','목표를 갖게 된 이유','',1],['goalM','노력과 수단','',1],'약점',['weak','치명적인 약점','신체적 약점, 사회적 비밀, 개인적 상처',1],['weakK','아는 사람과 인원','',1],['weakH','들킨 사정','',1],['weakA','행한 대처','',1],'결핍',['lack','원했으나 갖지 못한 것','',1],['lackW','갖지 못한 이유','',1],['lackC','생긴 변화','',1],'충족',['got','원하는 대로 가진 것','',1],['gotW','얻어낼 수 있었던 이유','',1],['gotC','생긴 변화','',1],'비밀',['secret','숨기고 있는 것','',1],['secretW','생긴 시기와 까닭','',1],['secretR','숨기는 이유','',1],['secretK','아는 사람과 인원','',1],['secretH','들킨 사정','',1],['secretA','행한 대처','',1]]],
['성장 방향','Development',[['arc','캐릭터의 변화 방향','',1],['growA','획득·발전할 능력','',1],['growM','정신적 변화','',1],['growR','어떤 성취를 얻어 어떻게 바뀔 것인가','',1],['appeal','어필 포인트','전달할 매력',1],['appealS','어필 전략','계속 지켜보고 싶게 만드는 방법',1]]],
['선호와 관계','Preferences & Relations',[['like','선호 사항','',1],['dislike','불호 사항','',1],'핵심 대인 관계',['dear','가장 소중한 사람'],['dearD','관계 설명','',1],['hate','가장 증오하는 사람'],['hateD','관계 설명','',1],['hurt','가장 상처가 된 사람'],['hurtD','관계 설명','',1]]],
['입맛','Palate',[['taste','선호하는 맛','예: 단맛, 쓴맛'],['picky','편식','예: 가지, 당근'],['amount','식사량','대식가 / 소식가'],['coffee','커피','예: 아메리카노'],['alcohol','술','예: 소주, 무알콜'],['limit','주량','예: 소주 기준 2병'],['tobacco','담배','예: 0.3mg 하루 1갑, 비흡연']]],
['인생 타임라인','Timeline',[]],
['그 외 설정','Additional Notes',[['tone','말투','',1],['persona','페르소나','',1],['quirk','가치관·버릇','',1],['etc','기타','',1]]]
];
const T = [['when','시간대'],['what','사건','출생 경위, 가정·주변 환경 등',1],['result','결과와 변화','',1]];
const KEYS = ['title', 'fileNo','author','photoUrl', ...S.flatMap(s => s[2].filter(Array.isArray).map(f => f[0]))];
const STORE = 'characterFile.v1', MAX = 20000, PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const $ = id => document.getElementById(id);
const blank = () => ({ f: {}, t: [], photo: '', off: [], crop: { z: 1, x: 50, y: 50 } });
let data = blank(), canSave = true, timer;

/* 불러온 데이터는 정해진 키와 문자열만 받는다 */
function clean(raw) {
  if (!raw || typeof raw !== 'object' || !raw.f || typeof raw.f !== 'object') throw new Error('형식 오류');
  const str = v => typeof v === 'string' ? v.slice(0, MAX) : '';
  const d = blank();
  KEYS.forEach(k => d.f[k] = str(raw.f[k]));
  d.t = (Array.isArray(raw.t) ? raw.t : []).slice(0, 100).map(r => ({ when: str(r?.when), what: str(r?.what), result: str(r?.result) }));
  if (typeof raw.photo === 'string' && raw.photo.length < 2e6 && PHOTO.test(raw.photo)) d.photo = raw.photo;
  d.off = (Array.isArray(raw.off) ? raw.off : []).filter(i => Number.isInteger(i));
  const num = (v, lo, hi, def) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def;
  d.crop = { z: num(raw.crop?.z, 0.5, 4, 1), x: num(raw.crop?.x, 0, 100, 50), y: num(raw.crop?.y, 0, 100, 50) };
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
  g.fillStyle = '#fff';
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

function form() {
  const root = $('editor');
  root.textContent = '';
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

  S.forEach(([ko, en, fields], n) => {
    const p = panel(ko, n === 0);
    const inc = el(document, 'label', '', ' 내보내기에 포함');
    inc.className = 'field';
    const c = el(document, 'input');
    c.type = 'checkbox';
    c.checked = !data.off.includes(n);
    c.onchange = () => { data.off = c.checked ? data.off.filter(i => i !== n) : [...data.off, n]; changed(); };
    inc.prepend(c);
    p.append(inc);
    fields.forEach(f => p.append(Array.isArray(f) ? input(data.f, f) : el(document, 'h3', '', f)));
    if (en === 'Timeline') timeline(p);
  });
}

function timeline(panel) {
  const box = el(document, 'div');
  const draw = () => {
    box.textContent = '';
    data.t.forEach((row, i) => {
      const r = el(document, 'div');
      r.className = 'row';
      T.forEach(f => r.append(input(row, f)));
      const x = el(document, 'button', '', '이 사건 삭제');
      x.onclick = () => { if (confirm('이 사건을 삭제할까요?')) { data.t.splice(i, 1); draw(); changed(); } };
      r.append(x);
      box.append(r);
    });
  };
  const add = el(document, 'button', 'margin-top:10px', '사건 추가');
  add.onclick = () => { data.t.push({ when: '', what: '', result: '' }); draw(); changed(); };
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
  const root = d(BODY + 'font-weight:300;-webkit-font-smoothing:antialiased;max-width:760px;margin:0 auto;padding:28px 22px;background:#fff;color:#1A1A1A;text-align:left;font-size:14px;box-sizing:border-box;');

  root.lang = 'ko';

  /* Enter는 1.6배 줄 간격, 빈 줄은 단락 사이 공간 */
  const paras = (css, value) => d(css + WRAP, value.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n'));
  const pair = (label, value) => {
    const r = d('display:flex;flex-wrap:wrap;gap:4px 10px;padding:12px 0;border-bottom:1px solid #ddd;flex:0 0 100%;box-sizing:border-box;');
    r.append(d('flex:0 0 92px;color:#666;font-size:12px;line-height:22.4px;' + WRAP, label), paras('flex:1 1 120px;min-width:0;', value));
    return r;
  };
  const heading = (en, ko) => {
    const h = d('display:flex;justify-content:space-between;flex-wrap:wrap;border-bottom:1px solid #1A1A1A;margin-top:36px;padding-bottom:6px;');
    h.append(d(MONO + 'font-size:17px;font-weight:700;', en.toUpperCase()), d('font-size:12px;', ko));
    return h;
  };

  const top = d('display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;');
  top.append(d(MONO + WRAP + 'line-height:1.7;', 'CHARACTER RECORDS\nPersonnel Observation File'), d(MONO + WRAP + 'line-height:1.7;border-left:1px solid #1A1A1A;padding-left:12px;', 'FILE NO. ' + (v('fileNo') || '—') + '\nDATE ' + new Date().toLocaleDateString('sv-SE') + (v('author') ? '\nOBSERVER ' + v('author') : '')));
  root.append(top, d(WRAP + 'font-size:36px;line-height:1.25;font-weight:700;margin-top:24px;border-bottom:2px solid #1A1A1A;padding-bottom:14px;', v('title') || 'Character Profile'));

  /* 신상 정보: 왼쪽 사진, 오른쪽 짧은 항목 1단, 외모 설명은 아래 전체 너비 */
  const [ko0, en0, fields0] = S[0];
  const show = !data.off.includes(0);
  const short = show ? fields0.filter(x => x[0] !== 'look' && v(x[0])) : [];
  const look = show ? v('look') : '';
  const src = exporting && /^https:\/\/\S+$/.test(v('photoUrl')) ? v('photoUrl') : shot;
  if (short.length || look) root.append(heading(en0, ko0));
  if (src || short.length) {
    const hero = d('display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px 16px;margin-top:16px;');
    if (src) {
      const col = d('flex:0 0 38%;max-width:220px;min-width:110px;');
      const img = el(doc, 'img', 'display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;margin:0;border:0;outline:0;box-shadow:none;padding:0;transform:none;');
      img.alt = '프로필 사진';
      img.src = src;
      col.append(img);
      hero.append(col);
    }
    if (short.length) {
      const col = d('flex:1 1 150px;min-width:0;');
      short.forEach(([key, label]) => {
        const r = d('display:flex;gap:8px;padding:7px 0;border-bottom:1px solid #ddd;');
        r.append(d('flex:0 0 68px;color:#666;font-size:12px;line-height:22.4px;' + WRAP, label.replace('(', '\n(')), paras('flex:1;min-width:0;', v(key)));
        col.append(r);
      });
      hero.append(col);
    }
    root.append(hero);
  }
  if (look) root.append(pair('외모 설명', look));

  S.forEach(([ko, en, fields], n) => {
    if (n === 0 || data.off.includes(n)) return;
    const body = d('display:flex;flex-wrap:wrap;');
    let sub = '';
    fields.forEach(x => {
      if (!Array.isArray(x)) { sub = x.split(' (')[0]; return; }
      const [key, label] = x;
      if (!v(key)) return;
      if (sub) { body.append(d('flex:0 0 100%;font-weight:700;margin-top:20px;', sub)); sub = ''; }
      body.append(pair(label, v(key)));
    });
    if (en === 'Timeline') data.t.filter(r => r.when || r.what || r.result).forEach(r => {
      const row = d('flex:0 0 100%;display:flex;flex-wrap:wrap;gap:8px 10px;padding:12px 0;border-bottom:1px solid #ddd;');
      const main = d('flex:1 1 200px;min-width:0;border-left:1px dotted #777;padding-left:12px;');
      main.append(paras('', r.what));
      if (r.result) main.append(paras('color:#555;margin-top:12px;', '→ ' + r.result));
      row.append(d(WRAP + 'flex:0 0 60px;', r.when), main);
      body.append(row);
    });
    if (body.childNodes.length) root.append(heading(en, ko), body);
  });
  root.append(d(MONO + 'margin-top:36px;border-top:1px solid #1A1A1A;padding-top:8px;font-size:11px;', 'END OF FILE'));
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
$('down').onclick = () => download(fileName('.html'), '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Character File</title></head><body style="margin:0;background:#fff">' + exported() + '</body></html>', 'text/html');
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
