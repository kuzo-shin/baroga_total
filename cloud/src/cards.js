// [VERSION: cloud/src/cards.js v1.4 - 2026-12-08 한 해 전체 보기(기간 한도를 두 달 → 한 해), 내려받기 기록에 해(YYYY)도 받음 / v1.3 - 2026-12-08 분류(사용 목적 7가지) — 저장·고치기, 관리자 한꺼번에 분류(/api/carduse/categorize) / v1.2 - 2026-12-07 수량 칸(qty, 선택 — 원재료 발주처럼 수량이 있는 구매용) / v1.1 - 2026-12-07 시트에서 가져올 때는 사용처·금액이 빈 줄도 빈 채로 받음(금액 빈칸 = 0). 화면에서 적을 때는 그대로 필수 / v1.0 - 2026-12-07 신규: 법인 카드 사용내역 (운영팀 ERP cards v1.1 과 같은 내용 — 달력 한 화면, 카드 전표 올리기, 시트에서 가져오기, 내려받기 기록)]
// ============================================================================
// 법인 카드 사용내역 — 운영팀 ERP(gontran_operations src/cards.js v1.1)를 바로가 ERP 서버 틀에 맞춰 옮김 (사용자 요청 2026-12-07)
//  - 한 건(card_use) = 사용일자 · 카드 · 사용자 · 요청자 · 금액 · 사용처 · 사용내역 · 수량(선택) · 승인번호 · 카드 전표(이미지·PDF 여러 개)
//  - 권한(메뉴 corp_card): 수정 = 입력·고치기, 조회 = 보기·내려받기만(세무사용), 숨김 = 읽기도 막음
//    · 지우기는 쓴 사람과 관리자만. 카드 목록·시트 가져오기는 관리자만. 내려받기 기록은 관리자와 조회 계정
//    · 조회 계정에는 누가 적었는지(직원 이메일)를 보내지 않음
//  - 모든 저장은 변경 기록(card_audit)에 남김. 운영팀과 달리 이 서버에는 공용 변경 기록 표가 없어 이 메뉴 전용 표를 둠
//  - 전표 파일: Cloudflare R2 (env.PHOTOS, 공장 일지 사진과 같은 저장소의 carduse/ 아래). 연결이 없으면 글은 저장되고 파일만 503
//  - 가져오기(/api/carduse/import): 줄마다 src(탭·순번 등)가 같으면 다시 넣지 않음. 카드 끝 4자리가 처음 보는 것이면 카드 목록에 자동으로 더함
//  - 금액은 원 단위 정수. 취소·환급은 음수로 적음(0 은 안 됨 — 시트에서 가져온 빈 줄만 0). 전체 카드 번호는 받지 않음(끝 4자리만)
//
//   GET    /api/carduse?from=&to=            기간의 사용내역 + 전표 목록 + 카드 목록 + 이름 목록
//   PUT    /api/carduse                      한 건 새로 만들기·고치기 (고칠 때는 id·rev)
//   DELETE /api/carduse/:id                  한 건과 전표 삭제 (쓴 사람·관리자)
//   GET    /api/carduse/:id/audit            그 건의 변경 기록
//   POST   /api/carduse/:id/files?name=      전표 한 개 올리기 (본문 = 파일)
//   GET    /api/carduse/files/:fileId        전표 내려받기 · DELETE 전표 한 개 삭제
//   POST   /api/carduse/export               내려받은 기록 남기기 (관리자·조회 계정)
//   POST   /api/carduse/import               시트에서 가져오기 (관리자)
//   POST   /api/carduse/categorize           여러 건의 분류를 한꺼번에 바꿈 (관리자)
//   PUT    /api/cards                        카드 목록 저장 (관리자)
// ============================================================================
import { StoreError, permsFor } from './store.js';

export const CARD_SCHEMA = [
  'CREATE TABLE IF NOT EXISTS cards (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, last4 TEXT, active INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)',
  `CREATE TABLE IF NOT EXISTS card_use (
    id INTEGER PRIMARY KEY AUTOINCREMENT, use_date TEXT NOT NULL, card_id INTEGER, user_name TEXT, requester TEXT, amount INTEGER NOT NULL, merchant TEXT NOT NULL,
    detail TEXT, approval TEXT, memo TEXT, category TEXT, rev INTEGER NOT NULL DEFAULT 1, src TEXT, qty REAL,
    created_by TEXT, created_at TEXT, updated_by TEXT, updated_at TEXT)`,
  'CREATE INDEX IF NOT EXISTS card_use_date ON card_use (use_date)',
  'CREATE UNIQUE INDEX IF NOT EXISTS card_use_src ON card_use (src)',
  'CREATE TABLE IF NOT EXISTS card_use_files (id TEXT PRIMARY KEY, use_id INTEGER NOT NULL, r2_key TEXT NOT NULL, name TEXT, type TEXT, size INTEGER, created_by TEXT, created_at TEXT)',
  'CREATE INDEX IF NOT EXISTS card_use_files_use ON card_use_files (use_id)',
  'CREATE TABLE IF NOT EXISTS card_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, before TEXT, after TEXT)',
  'CREATE INDEX IF NOT EXISTS card_audit_target ON card_audit (target, id)',
];
// 먼저 만들어진 표에 나중에 더한 칸 (index.js 의 ensureSchema 가 없으면 더함)
export const CARD_COLUMNS = [['card_use', 'qty', 'REAL']];

// 분류(사용 목적): 사용자 결정 2026-12-08. 빈 값 = 분류 없음. 목록에 없는 글자(예전 시트의 '온라인 구매' 등)는 받지 않음
export const CATEGORIES = ['원재료·식자재', '소모품', '수선·설비', '식대·회식', '출장·교통', '사무·구독', '기타'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LIMIT = { name: 30, merchant: 80, detail: 2000, approval: 40, memo: 500, files: 5, fileBytes: 10 * 1024 * 1024 };
const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const fail = (status, message, extra) => new StoreError(status, message, extra);
const str = (v, max) => (v == null ? '' : String(v).trim().slice(0, max));
const isDate = (s) => { if (!DATE_RE.test(String(s))) return false; const d = new Date(s + 'T00:00:00Z'); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };
const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const nowKst = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 19).replace('T', ' '); // 한국 시각 'YYYY-MM-DD HH:MM:SS'
const useOut = (r, files) => ({ id: r.id, date: r.use_date, card_id: r.card_id, user: r.user_name || '', requester: r.requester || '', amount: r.amount, merchant: r.merchant || '', detail: r.detail || '', qty: r.qty == null ? null : r.qty, approval: r.approval || '', memo: r.memo || '', category: r.category || '', src: r.src ? 1 : 0, rev: r.rev, created_by: r.created_by, created_at: r.created_at, updated_by: r.updated_by, updated_at: r.updated_at, files: files || [] });
const fileOut = (f) => ({ id: f.id, name: f.name, type: f.type, size: f.size });
const auditStmt = (DB, at, actor, action, target, before, after) => DB.prepare('INSERT INTO card_audit (at, actor, action, target, before, after) VALUES (?, ?, ?, ?, ?, ?)').bind(at, actor, action, target, before == null ? null : JSON.stringify(before), after == null ? null : JSON.stringify(after));

async function readBody(request, max) {
  const t = await request.text();
  if (t.length > (max || 100_000)) throw fail(413, '보낸 자료가 너무 큽니다.');
  try { const b = JSON.parse(t); if (!b || typeof b !== 'object') throw new Error('x'); return b; } catch (e) { throw fail(400, '보낸 자료를 읽을 수 없습니다.'); }
}

function cleanUse(b, loose) { // loose: 시트에서 가져올 때 — 사용처·금액이 비어 있어도 받음
  const date = str(b.date, 10); if (!isDate(date)) throw fail(400, '사용일자를 넣어 주세요');
  const raw = String(b.amount ?? '').replace(/[,\s원]/g, ''), amount = Number(raw);
  if (!Number.isFinite(amount) || !Number.isInteger(amount) || Math.abs(amount) > 1e10 || (!loose && (raw === '' || amount === 0))) throw fail(400, '금액을 원 단위 숫자로 넣어 주세요 (취소·환급은 음수)');
  const merchant = str(b.merchant, LIMIT.merchant); if (!merchant && !loose) throw fail(400, '사용처를 적어 주세요');
  const card = b.card_id == null || b.card_id === '' ? null : Number(b.card_id);
  if (card != null && !Number.isInteger(card)) throw fail(400, '카드를 다시 골라 주세요');
  // 수량: 비우면 없음. 0 이상 숫자(소수 셋째 자리까지)
  const qraw = String(b.qty ?? '').replace(/[,\s]/g, ''), qty = qraw === '' ? null : Number(qraw);
  if (qty != null && (!Number.isFinite(qty) || qty < 0 || qty > 1e9 || Math.round(qty * 1000) !== qty * 1000)) throw fail(400, '수량을 숫자로 넣어 주세요 (소수 셋째 자리까지)');
  const category = str(b.category, 30);
  if (category && !loose && !CATEGORIES.includes(category)) throw fail(400, '분류를 다시 골라 주세요');
  return { date, qty, card_id: card, user: str(b.user, LIMIT.name), requester: str(b.requester, LIMIT.name), amount, merchant, detail: str(b.detail, LIMIT.detail), approval: str(b.approval, LIMIT.approval), memo: str(b.memo, LIMIT.memo), category: loose && !CATEGORIES.includes(category) ? '' : category };
}

// 이 메뉴의 주소면 처리해 Response 용 객체(또는 Response)를 돌려주고, 아니면 null
export async function handleCards({ path, method, url, request, env, email }) {
  if (!(path === '/api/cards' || path === '/api/carduse' || path.startsWith('/api/carduse/'))) return null;
  const DB = env.DB;
  const p = await permsFor(env, email), level = p.levels.corp_card || 'edit', isAdmin = p.admin;
  if (level === 'none') throw fail(403, '이 메뉴를 볼 권한이 없습니다.', { forbidden: true });
  const viewOnly = level === 'view'; // 조회 계정(세무사용): 보기·내려받기만
  const needEdit = () => { if (viewOnly) throw fail(403, '이 메뉴는 조회 권한만 있어 저장할 수 없습니다. 관리자에게 수정 권한을 요청해 주세요.', { forbidden: true }); };
  const needAdmin = () => { if (!isAdmin) throw fail(403, '관리자만 할 수 있습니다'); };
  const needFiles = () => { if (!env.PHOTOS) throw fail(503, '서버에 파일 저장소(R2)가 연결되지 않았습니다. 글은 저장됩니다'); };
  let mm;

  // ---------- 읽기: 기간의 사용내역 + 전표 + 카드 목록 ----------
  if (path === '/api/carduse' && method === 'GET') {
    const from = url.searchParams.get('from'), to = url.searchParams.get('to');
    if (!isDate(from || '') || !isDate(to || '') || from > to) throw fail(400, '기간(from, to)이 올바르지 않습니다');
    if (dayDiff(from, to) > 372) throw fail(400, '한 번에 한 해까지만 볼 수 있습니다');
    const [u, f, c, n] = await DB.batch([
      DB.prepare('SELECT * FROM card_use WHERE use_date >= ? AND use_date <= ? ORDER BY use_date, id').bind(from, to),
      DB.prepare('SELECT f.id, f.use_id, f.name, f.type, f.size FROM card_use_files f JOIN card_use u ON u.id = f.use_id WHERE u.use_date >= ? AND u.use_date <= ? ORDER BY f.created_at, f.id').bind(from, to),
      DB.prepare('SELECT id, name, last4, active, sort FROM cards ORDER BY sort, id'),
      // 사용자·요청자 고르는 목록: 최근 1년에 적힌 이름
      DB.prepare("SELECT name FROM (SELECT user_name AS name, use_date FROM card_use UNION ALL SELECT requester AS name, use_date FROM card_use) WHERE name IS NOT NULL AND name <> '' AND use_date >= ? GROUP BY name ORDER BY COUNT(*) DESC LIMIT 60").bind(new Date(Date.parse(to) - 365 * 86400000).toISOString().slice(0, 10)),
    ]);
    const by = {}; f.results.forEach((x) => { (by[x.use_id] || (by[x.use_id] = [])).push(fileOut(x)); });
    const hide = viewOnly ? (o) => Object.assign(o, { created_by: o.created_by && String(o.created_by).startsWith('import:') ? 'import:' : '', updated_by: '' }) : (o) => o;
    return { ok: true, files: !!env.PHOTOS, admin: isAdmin, level, email, categories: CATEGORIES, cards: c.results, names: viewOnly ? [] : n.results.map((x) => x.name), uses: u.results.map((r) => hide(useOut(r, by[r.id]))) };
  }

  // ---------- 카드 목록 (관리자) ----------
  if (path === '/api/cards' && method === 'PUT') {
    needAdmin();
    const b = await readBody(request);
    const list = Array.isArray(b.cards) ? b.cards : [];
    if (list.length > 50) throw fail(400, '카드는 50장까지 등록할 수 있습니다');
    const { results: have } = await DB.prepare('SELECT * FROM cards').all();
    const stmts = [], seen = new Set();
    list.forEach((c, i) => {
      const name = str(c.name, 40), last4 = str(c.last4, 10);
      if (!name) throw fail(400, '카드 이름을 적어 주세요');
      if (last4 && !/^\d{4}$/.test(last4)) throw fail(400, `${name}: 카드 끝 번호는 숫자 4자리입니다 (전체 번호는 적지 않습니다)`);
      const key = `${name}|${last4}`; if (seen.has(key)) throw fail(400, `${name}${last4 ? ` (끝 ${last4})` : ''}: 같은 카드가 두 번 있습니다`); seen.add(key);
      const id = c.id ? Number(c.id) : 0, active = c.active === false || c.active === 0 ? 0 : 1;
      if (id) { if (!have.some((h) => h.id === id)) throw fail(404, '없는 카드입니다'); stmts.push(DB.prepare('UPDATE cards SET name = ?, last4 = ?, active = ?, sort = ? WHERE id = ?').bind(name, last4 || null, active, i, id)); }
      else stmts.push(DB.prepare('INSERT INTO cards (name, last4, active, sort) VALUES (?, ?, ?, ?)').bind(name, last4 || null, active, i));
    });
    // 목록에서 뺀 카드: 쓴 내역이 있으면 지우지 않고 '안 씀'으로만 바꿈
    const keep = new Set(list.map((c) => Number(c.id)).filter(Boolean)), gone = have.filter((h) => !keep.has(h.id));
    if (gone.length) {
      const { results: used } = await DB.prepare('SELECT DISTINCT card_id FROM card_use WHERE card_id IS NOT NULL').all();
      const usedSet = new Set(used.map((x) => x.card_id));
      gone.forEach((h) => stmts.push(usedSet.has(h.id) ? DB.prepare('UPDATE cards SET active = 0 WHERE id = ?').bind(h.id) : DB.prepare('DELETE FROM cards WHERE id = ?').bind(h.id)));
    }
    stmts.push(auditStmt(DB, nowKst(), email, 'cards.save', 'cards|all', have, list.map((c) => ({ id: c.id || null, name: str(c.name, 40), last4: str(c.last4, 4), active: !(c.active === false || c.active === 0) }))));
    await DB.batch(stmts);
    const { results } = await DB.prepare('SELECT id, name, last4, active, sort FROM cards ORDER BY sort, id').all();
    return { ok: true, cards: results };
  }

  // ---------- 저장 (새로 만들기·고치기) ----------
  if (path === '/api/carduse' && method === 'PUT') {
    needEdit();
    const b = await readBody(request, 50_000), v = cleanUse(b);
    const [cd, cur] = await DB.batch([DB.prepare('SELECT id FROM cards WHERE id = ?').bind(v.card_id == null ? -1 : v.card_id), DB.prepare('SELECT * FROM card_use WHERE id = ?').bind(b.id ? Number(b.id) : -1)]);
    if (v.card_id != null && !cd.results.length) throw fail(400, '카드 목록에 없는 카드입니다');
    const before = cur.results[0] || null, at = nowKst();
    let id;
    if (b.id) {
      if (!before) throw fail(404, '없는 내역입니다. 지워졌을 수 있습니다');
      if (Number(b.rev) !== before.rev) throw fail(409, '다른 사람이 먼저 고쳤습니다. 닫고 새로 불러온 뒤 다시 적어 주세요', { conflict: true });
      id = before.id;
      const out = await DB.batch([
        DB.prepare('UPDATE card_use SET use_date = ?, card_id = ?, user_name = ?, requester = ?, amount = ?, merchant = ?, detail = ?, qty = ?, approval = ?, memo = ?, category = ?, rev = rev + 1, updated_by = ?, updated_at = ? WHERE id = ? AND rev = ?')
          .bind(v.date, v.card_id, v.user, v.requester, v.amount, v.merchant, v.detail, b.qty === undefined ? before.qty : v.qty, v.approval, b.memo === undefined ? before.memo : v.memo, b.category === undefined ? before.category : v.category, email, at, id, before.rev),
        auditStmt(DB, at, email, 'carduse.update', `carduse|${id}`, before, v),
      ]);
      if (out[0] && out[0].meta && out[0].meta.changes === 0) throw fail(409, '다른 사람이 먼저 고쳤습니다. 닫고 새로 불러온 뒤 다시 적어 주세요', { conflict: true });
    } else {
      const row = await DB.prepare('INSERT INTO card_use (use_date, card_id, user_name, requester, amount, merchant, detail, qty, approval, memo, category, rev, created_by, created_at, updated_by, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?) RETURNING id')
        .bind(v.date, v.card_id, v.user, v.requester, v.amount, v.merchant, v.detail, v.qty, v.approval, v.memo, v.category, email, at, email, at).first();
      id = row.id;
      await auditStmt(DB, at, email, 'carduse.create', `carduse|${id}`, null, v).run();
    }
    const [r, f] = await DB.batch([DB.prepare('SELECT * FROM card_use WHERE id = ?').bind(id), DB.prepare('SELECT id, name, type, size FROM card_use_files WHERE use_id = ? ORDER BY created_at, id').bind(id)]);
    return { ok: true, use: useOut(r.results[0], f.results.map(fileOut)) };
  }

  // ---------- 카드 전표 파일 (이미지·PDF) ----------
  if ((mm = path.match(/^\/api\/carduse\/files\/([A-Za-z0-9-]{1,40})$/)) && (method === 'GET' || method === 'DELETE')) {
    if (method === 'DELETE') needEdit();
    const f = await DB.prepare('SELECT * FROM card_use_files WHERE id = ?').bind(mm[1]).first();
    if (!f) throw fail(404, '전표 파일을 찾을 수 없습니다');
    needFiles();
    if (method === 'GET') {
      const obj = await env.PHOTOS.get(f.r2_key);
      if (!obj) throw fail(404, '전표 파일이 저장소에 없습니다');
      return new Response(obj.body, { status: 200, headers: { 'Content-Type': f.type, 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff', 'Content-Disposition': 'inline' } });
    }
    await env.PHOTOS.delete(f.r2_key);
    await DB.batch([
      DB.prepare('DELETE FROM card_use_files WHERE id = ?').bind(f.id),
      auditStmt(DB, nowKst(), email, 'carduse.file.delete', `carduse|${f.use_id}`, { id: f.id, name: f.name, size: f.size }, null),
    ]);
    return { ok: true };
  }
  if ((mm = path.match(/^\/api\/carduse\/(\d{1,12})\/files$/)) && method === 'POST') {
    needEdit(); needFiles();
    const useId = Number(mm[1]), type = String(request.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
    if (!FILE_TYPES.includes(type)) throw fail(400, '전표는 이미지(JPG·PNG·WEBP)나 PDF 만 올릴 수 있습니다');
    const [u, n] = await DB.batch([DB.prepare('SELECT id FROM card_use WHERE id = ?').bind(useId), DB.prepare('SELECT COUNT(*) AS n FROM card_use_files WHERE use_id = ?').bind(useId)]);
    if (!u.results.length) throw fail(404, '없는 내역입니다');
    if (n.results[0].n >= LIMIT.files) throw fail(400, `전표는 한 건에 ${LIMIT.files}개까지 올릴 수 있습니다`);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength) throw fail(400, '파일이 비어 있습니다');
    if (buf.byteLength > LIMIT.fileBytes) throw fail(413, '전표 한 개는 10MB까지 올릴 수 있습니다');
    const head = new Uint8Array(buf.slice(0, 5));
    if (type === 'application/pdf' && String.fromCharCode(...head) !== '%PDF-') throw fail(400, 'PDF 파일이 아닙니다');
    const id = crypto.randomUUID(), key = `carduse/${useId}/${id}`, at = nowKst(), name = str(url.searchParams.get('name'), 120);
    await env.PHOTOS.put(key, buf, { httpMetadata: { contentType: type } });
    try {
      await DB.batch([
        DB.prepare('INSERT INTO card_use_files (id, use_id, r2_key, name, type, size, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, useId, key, name, type, buf.byteLength, email, at),
        auditStmt(DB, at, email, 'carduse.file.add', `carduse|${useId}`, null, { id, name, size: buf.byteLength }),
      ]);
    } catch (e) { await env.PHOTOS.delete(key); throw e; }
    return { ok: true, file: { id, name, type, size: buf.byteLength } };
  }

  // ---------- 변경 기록 (그 건 하나) ----------
  if ((mm = path.match(/^\/api\/carduse\/(\d{1,12})\/audit$/)) && method === 'GET') {
    if (viewOnly) throw fail(403, '변경 기록은 수정 권한이 있어야 봅니다');
    const { results } = await DB.prepare('SELECT at, actor, action, before, after FROM card_audit WHERE target = ? ORDER BY id DESC LIMIT 100').bind(`carduse|${Number(mm[1])}`).all();
    return { ok: true, rows: results };
  }

  // ---------- 지우기 (쓴 사람·관리자) ----------
  if ((mm = path.match(/^\/api\/carduse\/(\d{1,12})$/)) && method === 'DELETE') {
    needEdit();
    const id = Number(mm[1]);
    const [cur, f] = await DB.batch([DB.prepare('SELECT * FROM card_use WHERE id = ?').bind(id), DB.prepare('SELECT id, r2_key, name FROM card_use_files WHERE use_id = ?').bind(id)]);
    const before = cur.results[0];
    if (!before) throw fail(404, '없는 내역입니다');
    if (!isAdmin && before.created_by !== email) throw fail(403, '내역은 쓴 사람과 관리자만 지울 수 있습니다');
    if (f.results.length) { needFiles(); await env.PHOTOS.delete(f.results.map((x) => x.r2_key)); }
    await DB.batch([
      DB.prepare('DELETE FROM card_use_files WHERE use_id = ?').bind(id),
      DB.prepare('DELETE FROM card_use WHERE id = ?').bind(id),
      auditStmt(DB, nowKst(), email, 'carduse.delete', `carduse|${id}`, Object.assign({}, before, { files: f.results.map((x) => x.name) }), null),
    ]);
    return { ok: true, files: f.results.length };
  }

  // ---------- 내려받기 기록 (관리자·조회 계정). 파일은 화면에서 만들고, 여기서는 누가 언제 어느 달을 내려받았는지만 남김 ----------
  if (path === '/api/carduse/export' && method === 'POST') {
    if (!isAdmin && !viewOnly) throw fail(403, '내려받기는 관리자와 조회 전용 계정만 할 수 있습니다');
    const b = await readBody(request);
    const ym = str(b.ym, 7); if (!/^\d{4}(-\d{2})?$/.test(ym)) throw fail(400, '기간(ym)이 올바르지 않습니다');
    await auditStmt(DB, nowKst(), email, 'carduse.export', `carduse|export|${ym}`, null, { ym, kind: b.kind === 'zip' ? 'zip' : 'xlsx', rows: Number(b.rows) || 0, files: Number(b.files) || 0 }).run();
    return { ok: true };
  }

  // ---------- 여러 건의 분류를 한꺼번에 바꿈 (관리자). 처음 분류를 채울 때 씀. 저장 번호(rev)는 올리지 않고 변경 기록에 요약만 남김 ----------
  if (path === '/api/carduse/categorize' && method === 'POST') {
    needAdmin();
    const b = await readBody(request, 400_000);
    const items = Array.isArray(b.items) ? b.items : [];
    if (!items.length || items.length > 3000) throw fail(400, '한 번에 1~3000건까지 바꿉니다');
    const clean = items.map((x, i) => {
      const id = Number(x.id), c = str(x.category, 30);
      if (!Number.isInteger(id) || id <= 0) throw fail(400, `${i + 1}번째: 내역 번호가 올바르지 않습니다`);
      if (c && !CATEGORIES.includes(c)) throw fail(400, `${i + 1}번째: 없는 분류입니다 (${c})`);
      return { i: id, c };
    });
    const at = nowKst(), js = JSON.stringify(clean), count = {};
    clean.forEach((x) => { count[x.c || '분류 없음'] = (count[x.c || '분류 없음'] || 0) + 1; });
    const out = await DB.batch([
      DB.prepare("UPDATE card_use SET category = (SELECT json_extract(value, '$.c') FROM json_each(?1) WHERE json_extract(value, '$.i') = card_use.id) WHERE id IN (SELECT json_extract(value, '$.i') FROM json_each(?1))").bind(js),
      auditStmt(DB, at, email, 'carduse.categorize', 'carduse|categorize', null, { items: clean.length, count }),
    ]);
    return { ok: true, changed: (out[0] && out[0].meta && out[0].meta.changes) || 0, count };
  }

  // ---------- 시트에서 가져오기 (관리자). src 가 같은 줄은 다시 넣지 않음 ----------
  if (path === '/api/carduse/import' && method === 'POST') {
    needAdmin();
    const b = await readBody(request, 1_000_000);
    const rows = Array.isArray(b.rows) ? b.rows : [];
    if (!rows.length || rows.length > 400) throw fail(400, '한 번에 1~400줄까지 가져옵니다');
    const clean = rows.map((x, i) => {
      const src = str(x.src, 60); if (!src) throw fail(400, `${i + 1}번째 줄: src 가 없습니다`);
      const last4 = str(x.card_last4, 10); if (last4 && !/^\d{4}$/.test(last4)) throw fail(400, `${i + 1}번째 줄: 카드 끝 번호는 숫자 4자리입니다`);
      let v; try { v = cleanUse(x, true); } catch (e) { throw fail(400, `${i + 1}번째 줄(${src}): ${e.message}`); }
      return Object.assign(v, { src, last4, card_name: str(x.card_name, 40) });
    });
    const { results: cards } = await DB.prepare('SELECT id, name, last4 FROM cards').all();
    const byLast = Object.fromEntries(cards.filter((c) => c.last4).map((c) => [c.last4, c.id]));
    const at = nowKst(), added = [];
    for (const r of clean) {
      if (!r.last4 || byLast[r.last4]) continue;
      const row = await DB.prepare('INSERT INTO cards (name, last4, active, sort) VALUES (?, ?, 1, ?) RETURNING id').bind(r.card_name || `카드 끝 ${r.last4}`, r.last4, 100 + added.length).first();
      byLast[r.last4] = row.id; added.push(r.last4);
    }
    const n0 = await DB.prepare('SELECT COUNT(*) AS n FROM card_use').first();
    // 한 문장으로 넣음(요청 한 번의 쿼리 수 제한 때문에 줄마다 따로 넣지 않음)
    const payload = clean.map((r) => ({ d: r.date, c: r.last4 ? byLast[r.last4] : null, u: r.user, q: r.requester, a: r.amount, m: r.merchant, t: r.detail, n: r.qty, p: r.approval, o: r.memo, g: r.category, s: r.src }));
    await DB.prepare(`INSERT OR IGNORE INTO card_use (use_date, card_id, user_name, requester, amount, merchant, detail, qty, approval, memo, category, rev, src, created_by, created_at, updated_by, updated_at)
      SELECT json_extract(value, '$.d'), json_extract(value, '$.c'), json_extract(value, '$.u'), json_extract(value, '$.q'), json_extract(value, '$.a'), json_extract(value, '$.m'), json_extract(value, '$.t'), json_extract(value, '$.n'), json_extract(value, '$.p'), json_extract(value, '$.o'), json_extract(value, '$.g'), 1, json_extract(value, '$.s'), ?2, ?3, ?2, ?3 FROM json_each(?1)`)
      .bind(JSON.stringify(payload), 'import:' + email, at).run();
    const n1 = await DB.prepare('SELECT COUNT(*) AS n FROM card_use').first();
    const out = { rows: clean.length, added: n1.n - n0.n, skipped: clean.length - (n1.n - n0.n), cards: added };
    await auditStmt(DB, at, email, 'carduse.import', 'carduse|import', null, out).run();
    return { ok: true, result: out };
  }
  throw fail(404, '없는 주소입니다.');
}
