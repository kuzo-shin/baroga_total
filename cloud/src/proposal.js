// [VERSION: cloud/src/proposal.js v1.2 - 2026-12-23 대표 승인(proposal_approve.js) / cloud/src/proposal.js v1.1 - 2026-12-23 신제품 출시 양식과 결재(승인·반려, cloud/src/proposal_form.js) / v1.0 - 2026-12-22 신규: 제안서·기획서 — 운영팀 ERP(gontran_operations src/proposal.js v1.2)를 바로가 서버 틀에 맞춰 옮김 (사용자 요청 2026-12-22)]
// ============================================================================
// 제안서·기획서 (/api/proposals)
//  - 올리기: 메뉴 권한이 '수정'인 사람. 제목·설명·확인 대상·파일을 고치거나 지우는 것은 올린 사람과 관리자만
//  - 확인 동의: 한 번. 본인이 취소하면 확인 전으로 돌아감(취소한 사실은 변경 기록에 남음). 확인한 뒤 파일이 바뀌면 화면이 '확인 후 파일이 바뀜'으로 보임(files_at 과 비교)
//  - 코멘트: 고치기는 쓴 사람만, 지우기는 쓴 사람과 관리자. 고치기 전 내용은 proposal_comment_hist 에 시각과 함께 남고, 지워도 줄과 이력은 남음
//  - 확인 대상 '전체' = 관리자 + 권한 관리에 등록된 계정(store.js accountList). 이 메뉴가 '숨김'인 계정은 뺌
//  - 권한(메뉴 proposal): 수정 = 모두 / 조회 = 보기·확인·코멘트만(올리기 못 함) / 숨김 = 읽기도 막음
//  - 변경 기록은 이 메뉴 전용 표 proposal_audit. 파일은 Cloudflare R2(env.PHOTOS)의 proposal/ 아래
// ============================================================================
import { StoreError, permsFor, accountList } from './store.js';
import { FORM_SCHEMA, cleanForm, formStore, signState } from './proposal_form.js';
import { APPROVE_SCHEMA, approveStore } from './proposal_approve.js';

export const PROPOSAL_SCHEMA = [
  "CREATE TABLE IF NOT EXISTS proposals (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, note TEXT, target TEXT NOT NULL DEFAULT 'all', rev INTEGER NOT NULL DEFAULT 1, files_at TEXT, created_by TEXT, created_at TEXT, updated_by TEXT, updated_at TEXT)",
  ...FORM_SCHEMA,
  ...APPROVE_SCHEMA,
  'CREATE TABLE IF NOT EXISTS proposal_files (id TEXT PRIMARY KEY, proposal_id INTEGER NOT NULL, r2_key TEXT NOT NULL, name TEXT, type TEXT, size INTEGER, created_by TEXT, created_at TEXT)',
  'CREATE INDEX IF NOT EXISTS proposal_files_p ON proposal_files (proposal_id)',
  'CREATE TABLE IF NOT EXISTS proposal_acks (proposal_id INTEGER NOT NULL, email TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (proposal_id, email))',
  'CREATE TABLE IF NOT EXISTS proposal_comments (id INTEGER PRIMARY KEY AUTOINCREMENT, proposal_id INTEGER NOT NULL, email TEXT NOT NULL, text TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT, deleted_at TEXT)',
  'CREATE INDEX IF NOT EXISTS proposal_comments_p ON proposal_comments (proposal_id)',
  'CREATE TABLE IF NOT EXISTS proposal_comment_hist (id INTEGER PRIMARY KEY AUTOINCREMENT, comment_id INTEGER NOT NULL, text TEXT NOT NULL, at TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS proposal_comment_hist_c ON proposal_comment_hist (comment_id)',
  'CREATE TABLE IF NOT EXISTS proposal_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, before TEXT, after TEXT)',
];
const fail = (status, message, extra) => new StoreError(status, message, extra);
const json = (o) => o; // 응답은 index.js 가 JSON 으로 만듦(파일만 Response 그대로)
const nowKst = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 19).replace('T', ' '); // 한국 시각
async function readBody(request, max) {
  const t = await request.text(); if (t.length > max) throw fail(413, '보낸 자료가 너무 큽니다.');
  try { const b = JSON.parse(t); if (!b || typeof b !== 'object') throw new Error('x'); return b; } catch (e) { throw fail(400, '보낸 자료를 읽을 수 없습니다.'); }
}
const LIMIT = { title: 100, note: 2000, comment: 2000, files: 20, fileBytes: 30 * 1024 * 1024, targets: 200 };
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
// 형식 → 파일 이름 끝. 형식과 이름 끝이 맞아야 받음(화면이 이름 끝을 보고 형식을 정해 보냄)
const DOC_TYPES = {
  'application/pdf': ['pdf'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['xlsx'], 'application/vnd.ms-excel': ['xls'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['docx'], 'application/msword': ['doc'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['pptx'], 'application/vnd.ms-powerpoint': ['ppt'],
  'application/x-hwp': ['hwp'], 'application/vnd.hancom.hwpx': ['hwpx'], 'text/plain': ['txt'], 'text/csv': ['csv'],
};
const str = (v, max) => (v == null ? '' : String(v).trim().slice(0, max));
const text = (v, max) => (v == null ? '' : String(v).replace(/\r\n/g, '\n').trim().slice(0, max));
const uuid = () => crypto.randomUUID();
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}$/;

export async function handleProposal(ctx) {
  const { path, method, url, request, env, email } = ctx;
  if (!(path === '/api/proposals' || path.startsWith('/api/proposals/'))) return null;
  const DB = env.DB, pm = await permsFor(env, email), level = pm.levels.proposal || 'edit', isAdmin = pm.admin, me = { email: String(email).toLowerCase() };
  if (level === 'none') throw fail(403, '이 메뉴를 볼 권한이 없습니다.', { forbidden: true });
  // 조회 계정도 확인 동의·결재·코멘트는 할 수 있음
  if (method !== 'GET' && level !== 'edit' && !/\/(ack|sign|approve)$|\/comments(\/|$)/.test(path)) throw fail(403, '이 메뉴는 조회 권한만 있어 제안서를 올리거나 고칠 수 없습니다. 관리자에게 요청해 주세요.', { forbidden: true });
  let mm;
  const needFiles = () => { if (!env.PHOTOS) throw fail(503, '서버에 파일 저장소(R2)가 연결되지 않았습니다. 제목과 설명은 저장됩니다'); };
  const log = (action, target, before, after) => DB.prepare('INSERT INTO proposal_audit (at, actor, action, target, before, after) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(nowKst(), me.email, action, target, before == null ? null : JSON.stringify(before), after == null ? null : JSON.stringify(after));
  // 확인 대상이 될 수 있는 사람 = 관리자 + 권한 관리에 등록된 계정(이 메뉴가 '숨김'인 계정은 뺌)
  const people = async () => accountList(env, 'proposal');
  const staffOf = (all) => all.filter((x) => x.level !== 'none').map((x) => ({ email: x.email, name: x.name }));
  const staffList = async () => staffOf(await people());
  const forms = formStore({ DB, fail, nowKst, email: me.email, log });
  const appr = approveStore({ DB, fail, nowKst, email: me.email, log });
  const parseTarget = (s) => { if (!s || s === 'all') return 'all'; try { const a = JSON.parse(s); return Array.isArray(a) ? a : 'all'; } catch (_) { return 'all'; } };
  const targetsOf = (t, staff) => (t === 'all' ? staff : staff.filter((x) => t.includes(x.email)));
  const mine = (r) => isAdmin || r.created_by === me.email;
  const rowOut = (r) => ({ id: r.id, title: r.title, note: r.note || '', target: parseTarget(r.target), rev: r.rev, created_by: r.created_by, created_at: r.created_at, updated_at: r.updated_at, files_at: r.files_at || r.created_at, can: mine(r) });
  const fileOut = (f) => ({ id: f.id, name: f.name, type: f.type, size: f.size, created_at: f.created_at });

  // ---- 목록 ----
  if (path === '/api/proposals' && method === 'GET') {
    const [ps, fs, as, cs, all, fm, apAll, ceo] = await Promise.all([
      DB.prepare('SELECT * FROM proposals ORDER BY created_at DESC, id DESC LIMIT 300').all(),
      DB.prepare('SELECT id, proposal_id, name, type, size, created_at FROM proposal_files ORDER BY created_at, id').all(),
      DB.prepare('SELECT proposal_id, email, at FROM proposal_acks').all(),
      DB.prepare('SELECT proposal_id, COUNT(*) AS n FROM proposal_comments WHERE deleted_at IS NULL GROUP BY proposal_id').all(),
      people(),
      forms.all(),
      appr.all(),
      appr.ceo(),
    ]);
    const fBy = {}, aBy = {}, cBy = {};
    fs.results.forEach((f) => { (fBy[f.proposal_id] || (fBy[f.proposal_id] = [])).push(fileOut(f)); });
    as.results.forEach((a) => { (aBy[a.proposal_id] || (aBy[a.proposal_id] = [])).push(a); });
    cs.results.forEach((c) => { cBy[c.proposal_id] = c.n; });
    const staff = staffOf(all), name = {}; all.forEach((s) => { name[s.email] = s.name; });
    const rows = ps.results.map((r) => {
      const o = rowOut(r), tg = targetsOf(o.target, staff), acks = aBy[r.id] || [], ackSet = new Set(acks.map((a) => a.email)), my = acks.find((a) => a.email === me.email);
      const fr = fm[r.id], st = fr ? signState(fr.signs) : null, mySign = fr && fr.signs.find((x) => x.email === me.email);
      return Object.assign(o, { form: fr ? { kind: fr.kind, state: st, need: fr.signs.length, done: fr.signs.filter((x) => x.verdict).length, todo: !!(mySign && !mySign.verdict) } : null, by_name: name[r.created_by] || r.created_by, files: fBy[r.id] || [], need: tg.length, done: tg.filter((t) => ackSet.has(t.email)).length, comments: cBy[r.id] || 0, ap: appr.out(r, apAll[r.id]),
        me: { target: st !== 'draft' && tg.some((t) => t.email === me.email), at: my ? my.at : null, stale: !!(my && o.files_at > my.at) } });
    });
    return json({ ok: true, admin: isAdmin, level, rows, staff, me: me.email, ceo: { me: !!ceo && ceo === me.email, can: !!isAdmin, email: isAdmin ? ceo : '' }, files: !!env.PHOTOS, limit: { files: LIMIT.files, mb: LIMIT.fileBytes / 1048576 } });
  }

  // ---- 한 건: 파일 · 확인 명단 · 코멘트(이력 포함) ----
  if (path === '/api/proposals/one' && method === 'GET') {
    const id = Number(url.searchParams.get('id'));
    if (!Number.isInteger(id) || id <= 0) throw fail(400, '제안서 번호가 올바르지 않습니다');
    const [p, fs, as, cs, hs, staffAll, fm, ap, ceo] = await Promise.all([
      DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first(),
      DB.prepare('SELECT id, name, type, size, created_at FROM proposal_files WHERE proposal_id = ? ORDER BY created_at, id').bind(id).all(),
      DB.prepare('SELECT email, at FROM proposal_acks WHERE proposal_id = ? ORDER BY at').bind(id).all(),
      DB.prepare('SELECT * FROM proposal_comments WHERE proposal_id = ? ORDER BY created_at, id').bind(id).all(),
      DB.prepare('SELECT h.comment_id, h.text, h.at FROM proposal_comment_hist h JOIN proposal_comments c ON c.id = h.comment_id WHERE c.proposal_id = ? ORDER BY h.at, h.id').bind(id).all(),
      people(),
      forms.one(id),
      appr.one(id),
      appr.ceo(),
    ]);
    if (!p) throw fail(404, '없는 제안서입니다');
    const name = {}; staffAll.forEach((s) => { name[s.email] = s.name; });
    const staff = staffOf(staffAll), o = rowOut(p), tg = targetsOf(o.target, staff), ackSet = new Set(as.results.map((a) => a.email));
    const hBy = {}; hs.results.forEach((h) => { (hBy[h.comment_id] || (hBy[h.comment_id] = [])).push({ text: h.text, at: h.at }); });
    return json({ ok: true, admin: isAdmin, level, p: Object.assign(o, { by_name: name[p.created_by] || p.created_by }), files: fs.results.map(fileOut),
      form: fm ? { kind: fm.kind, data: fm.data, state: fm.state, signs: fm.signs.map((x) => ({ email: x.email, name: name[x.email] || x.email, verdict: x.verdict, memo: x.memo || '', at: x.at })), log: fm.log.map((x) => ({ name: name[x.email] || x.email, verdict: x.verdict, memo: x.memo || '', at: x.at })) } : null,
      acks: as.results.map((a) => ({ email: a.email, name: name[a.email] || a.email, at: a.at, stale: o.files_at > a.at, target: tg.some((t) => t.email === a.email) })),
      pending: tg.filter((t) => !ackSet.has(t.email)).map((t) => ({ email: t.email, name: t.name })),
      // 지운 코멘트는 내용 없이 줄만 남김(이력은 쓴 사람과 관리자만)
      comments: cs.results.map((c) => { const own = c.email === me.email, gone = !!c.deleted_at, showHist = !gone || own || isAdmin;
        return { id: c.id, email: c.email, name: name[c.email] || c.email, text: gone ? '' : c.text, created_at: c.created_at, updated_at: c.updated_at, deleted_at: c.deleted_at || null, mine: own, hist: showHist ? (hBy[c.id] || []) : [], edits: (hBy[c.id] || []).length }; }),
      ap: appr.out(p, ap), ceo: !!ceo && ceo === me.email,
      me: { email: me.email, at: (as.results.find((a) => a.email === me.email) || {}).at || null, target: tg.some((t) => t.email === me.email) } });
  }

  // ---- 저장(새로 · 고치기) ----
  if (path === '/api/proposals' && method === 'PUT') {
    const b = await readBody(request, 300_000), title = str(b.title, LIMIT.title), note = text(b.note, LIMIT.note);
    if (!title) throw fail(400, '제목을 넣어 주세요');
    const form = b.form == null ? null : cleanForm(b.form, fail);
    let target = 'all';
    if (Array.isArray(b.target)) {
      const known = new Set((await staffList()).map((s) => s.email));
      const list = [...new Set(b.target.map((e) => String(e || '').trim().toLowerCase()).filter((e) => EMAIL_RE.test(e)))].slice(0, LIMIT.targets);
      const bad = list.filter((e) => !known.has(e));
      if (bad.length) throw fail(400, `확인 대상에 권한 관리에 등록되지 않은 사람이 있습니다: ${bad.slice(0, 3).join(', ')}`);
      if (!list.length) throw fail(400, '확인 대상을 한 명 이상 고르거나 전체로 두세요');
      target = JSON.stringify(list);
    } else if (b.target !== 'all' && b.target != null) throw fail(400, '확인 대상이 올바르지 않습니다');
    const at = nowKst(), signersOf = async (author) => (form ? forms.signers(b.signers, new Set((await staffList()).map((s) => s.email)), author) : []);
    if (b.id == null) {
      const sg = await signersOf(me.email);
      const r = await DB.prepare('INSERT INTO proposals (title, note, target, rev, files_at, created_by, created_at, updated_by, updated_at) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?) RETURNING id').bind(title, note, target, at, me.email, at, me.email, at).first();
      await log('proposal.create', `proposal|${r.id}`, null, { title, target: target === 'all' ? '전체' : JSON.parse(target).length + '명' }).run();
      if (form) await DB.batch(forms.saveStmts(r.id, form, sg, false, at));
      return json({ ok: true, id: r.id, rev: 1 });
    }
    const id = Number(b.id), cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    if (!mine(cur)) throw fail(403, '제안서는 올린 사람과 관리자만 고칠 수 있습니다');
    if (Number(b.rev) !== cur.rev) throw fail(409, '다른 사람이 먼저 고쳤습니다. 닫고 다시 열어 주세요');
    const oldForm = await forms.one(id);
    if (!!oldForm !== !!form) throw fail(400, oldForm ? '신제품 출시 양식은 양식 화면에서 고쳐 주세요' : '올린 제안서를 양식으로 바꿀 수는 없습니다');
    const sg = await signersOf(cur.created_by), changed = !!form && (form.data !== oldForm.raw || title !== cur.title); // 내용이 바뀌면 결재를 다시 받고, 이미 한 확인은 '바뀜'으로 보임
    await DB.batch([
      DB.prepare('UPDATE proposals SET title = ?, note = ?, target = ?, rev = rev + 1, updated_by = ?, updated_at = ? WHERE id = ?').bind(title, note, target, me.email, at, id),
      ...(form ? forms.saveStmts(id, form, sg, changed, at) : []),
      ...(changed ? [DB.prepare('UPDATE proposals SET files_at = ? WHERE id = ?').bind(at, id)] : []),
      log('proposal.update', `proposal|${id}`, { title: cur.title, note: cur.note || '', target: cur.target, ...(changed ? { form: oldForm.raw, signs: oldForm.signs } : {}) }, { title, note, target }),
    ]);
    return json({ ok: true, id, rev: cur.rev + 1 });
  }

  // ---- 지우기(파일·확인·코멘트 모두) ----
  if (path === '/api/proposals' && method === 'DELETE') {
    const id = Number(url.searchParams.get('id')), cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    if (!mine(cur)) throw fail(403, '제안서는 올린 사람과 관리자만 지울 수 있습니다');
    const fs = (await DB.prepare('SELECT id, r2_key, name FROM proposal_files WHERE proposal_id = ?').bind(id).all()).results;
    const [ac, cc] = await DB.batch([DB.prepare('SELECT COUNT(*) AS n FROM proposal_acks WHERE proposal_id = ?').bind(id), DB.prepare('SELECT COUNT(*) AS n FROM proposal_comments WHERE proposal_id = ?').bind(id)]);
    await DB.batch([
      DB.prepare('DELETE FROM proposal_comment_hist WHERE comment_id IN (SELECT id FROM proposal_comments WHERE proposal_id = ?)').bind(id),
      DB.prepare('DELETE FROM proposal_comments WHERE proposal_id = ?').bind(id),
      DB.prepare('DELETE FROM proposal_acks WHERE proposal_id = ?').bind(id),
      DB.prepare('DELETE FROM proposal_files WHERE proposal_id = ?').bind(id),
      ...forms.deleteStmts(id),
      ...appr.deleteStmts(id),
      DB.prepare('DELETE FROM proposals WHERE id = ?').bind(id),
      log('proposal.delete', `proposal|${id}`, { title: cur.title, files: fs.map((f) => f.name), acks: ac.results[0].n, comments: cc.results[0].n }, null),
    ]);
    if (env.PHOTOS) for (const f of fs) { try { await env.PHOTOS.delete(f.r2_key); } catch (_) { /* 표의 줄은 이미 지움 */ } }
    return json({ ok: true });
  }

  // ---- 파일 ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/files$/)) && method === 'POST') {
    needFiles();
    const pid = Number(mm[1]);
    const type = String(request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const isPhoto = PHOTO_TYPES.includes(type), nameIn = str(url.searchParams.get('name'), 120), ext = (nameIn.match(/\.([A-Za-z0-9]{1,5})$/) || [])[1];
    if (!isPhoto && !(DOC_TYPES[type] && ext && DOC_TYPES[type].includes(ext.toLowerCase()))) throw fail(400, '파일은 PDF·워드·엑셀·파워포인트·한글·텍스트 문서와 사진(JPG·PNG·WEBP)만 올릴 수 있습니다');
    const [pr, n] = await DB.batch([DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(pid), DB.prepare('SELECT COUNT(*) AS n FROM proposal_files WHERE proposal_id = ?').bind(pid)]);
    const cur = pr.results[0];
    if (!cur) throw fail(404, '없는 제안서입니다');
    if (!mine(cur)) throw fail(403, '파일은 올린 사람과 관리자만 더할 수 있습니다');
    if (n.results[0].n >= LIMIT.files) throw fail(400, `파일은 제안서 한 건에 ${LIMIT.files}개까지 올릴 수 있습니다`);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength) throw fail(400, '파일이 비어 있습니다');
    if (buf.byteLength > LIMIT.fileBytes) throw fail(413, `파일 하나는 ${LIMIT.fileBytes / 1048576}MB까지 올릴 수 있습니다`);
    const id = uuid(), key = `proposal/${pid}/${id}`, at = nowKst();
    await env.PHOTOS.put(key, buf, { httpMetadata: { contentType: type } });
    try {
      await DB.batch([
        DB.prepare('INSERT INTO proposal_files (id, proposal_id, r2_key, name, type, size, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, pid, key, nameIn, type, buf.byteLength, me.email, at),
        DB.prepare('UPDATE proposals SET files_at = ? WHERE id = ?').bind(at, pid), ...forms.resetStmts(pid, at),
        log('proposal.file.add', `proposal|${pid}`, null, { id, name: nameIn, size: buf.byteLength }),
      ]);
    } catch (e) { await env.PHOTOS.delete(key); throw e; }
    return json({ ok: true, file: { id, name: nameIn, type, size: buf.byteLength, created_at: at } });
  }
  if ((mm = path.match(/^\/api\/proposals\/files\/([A-Za-z0-9-]{1,40})$/)) && method === 'GET') {
    const f = await DB.prepare('SELECT * FROM proposal_files WHERE id = ?').bind(mm[1]).first();
    if (!f) throw fail(404, '파일을 찾을 수 없습니다');
    needFiles();
    const obj = await env.PHOTOS.get(f.r2_key);
    if (!obj) throw fail(404, '파일이 저장소에 없습니다');
    const h = { 'content-type': f.type, 'cache-control': 'private, max-age=86400', 'x-content-type-options': 'nosniff' };
    const inline = PHOTO_TYPES.includes(f.type) || f.type === 'application/pdf';
    if (!inline || url.searchParams.get('dl') === '1') h['content-disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(f.name || 'file')}`;
    return new Response(obj.body, { status: 200, headers: h });
  }
  if ((mm = path.match(/^\/api\/proposals\/files\/([A-Za-z0-9-]{1,40})$/)) && method === 'DELETE') {
    const f = await DB.prepare('SELECT * FROM proposal_files WHERE id = ?').bind(mm[1]).first();
    if (!f) throw fail(404, '파일을 찾을 수 없습니다');
    const cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(f.proposal_id).first();
    if (!cur || !mine(cur)) throw fail(403, '파일은 올린 사람과 관리자만 지울 수 있습니다');
    needFiles();
    await env.PHOTOS.delete(f.r2_key);
    const at = nowKst();
    await DB.batch([
      DB.prepare('DELETE FROM proposal_files WHERE id = ?').bind(f.id),
      DB.prepare('UPDATE proposals SET files_at = ? WHERE id = ?').bind(at, f.proposal_id), ...forms.resetStmts(f.proposal_id, at),
      log('proposal.file.delete', `proposal|${f.proposal_id}`, { id: f.id, name: f.name, size: f.size }, null),
    ]);
    return json({ ok: true });
  }

  // ---- 결재: 승인·반려 · 내 결재 취소 (proposal_form.js) ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/sign$/)) && method === 'POST') {
    const b = await readBody(request, 20_000), cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(Number(mm[1])).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    return json(await forms.sign(cur, b));
  }

  // ---- 대표 승인 · 승인 취소, 대표 계정 지정 (proposal_approve.js) ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/approve$/)) && (method === 'POST' || method === 'DELETE')) {
    const cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(Number(mm[1])).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    return json(method === 'POST' ? await appr.approve(cur, await readBody(request, 20_000)) : await appr.cancel(cur));
  }
  if (path === '/api/proposals/ceo' && method === 'PUT') {
    if (!isAdmin) throw fail(403, '대표 계정은 관리자만 지정할 수 있습니다');
    return json(await appr.setCeo((await readBody(request, 5_000)).email, new Set((await staffList()).map((x) => x.email))));
  }

  // ---- 확인 취소 (본인 확인만. 줄을 지워 확인 전으로 돌아감. 변경 기록에 이전 시각이 남음) ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/ack$/)) && method === 'DELETE') {
    const pid = Number(mm[1]), cur = await DB.prepare('SELECT id, title FROM proposals WHERE id = ?').bind(pid).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    const old = await DB.prepare('SELECT at FROM proposal_acks WHERE proposal_id = ? AND email = ?').bind(pid, me.email).first();
    if (!old) return json({ ok: true, none: true });
    await DB.batch([
      DB.prepare('DELETE FROM proposal_acks WHERE proposal_id = ? AND email = ?').bind(pid, me.email),
      log('proposal.ack.cancel', `proposal|${pid}`, { at: old.at, title: cur.title }, null),
    ]);
    return json({ ok: true });
  }

  // ---- 확인 동의 (한 번. 확인한 뒤 파일이 바뀌었으면 다시 눌러 시각을 새로 남길 수 있음) ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/ack$/)) && method === 'POST') {
    const pid = Number(mm[1]), cur = await DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(pid).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    const old = await DB.prepare('SELECT at FROM proposal_acks WHERE proposal_id = ? AND email = ?').bind(pid, me.email).first();
    const filesAt = cur.files_at || cur.created_at;
    if (old && !(filesAt > old.at)) return json({ ok: true, at: old.at, already: true });
    const at = nowKst();
    await DB.batch([
      DB.prepare('INSERT OR REPLACE INTO proposal_acks (proposal_id, email, at) VALUES (?, ?, ?)').bind(pid, me.email, at),
      log('proposal.ack', `proposal|${pid}`, old ? { at: old.at } : null, { at, title: cur.title }),
    ]);
    return json({ ok: true, at });
  }

  // ---- 코멘트 ----
  if ((mm = path.match(/^\/api\/proposals\/(\d{1,12})\/comments$/)) && method === 'PUT') {
    const pid = Number(mm[1]), b = await readBody(request, 20_000), body = text(b.text, LIMIT.comment);
    if (!body) throw fail(400, '코멘트 내용을 넣어 주세요');
    const cur = await DB.prepare('SELECT id FROM proposals WHERE id = ?').bind(pid).first();
    if (!cur) throw fail(404, '없는 제안서입니다');
    const at = nowKst();
    if (b.id == null) {
      const r = await DB.prepare('INSERT INTO proposal_comments (proposal_id, email, text, created_at) VALUES (?, ?, ?, ?) RETURNING id').bind(pid, me.email, body, at).first();
      await log('proposal.comment.add', `proposal|${pid}`, null, { id: r.id, text: body }).run();
      return json({ ok: true, id: r.id, at });
    }
    const c = await DB.prepare('SELECT * FROM proposal_comments WHERE id = ? AND proposal_id = ?').bind(Number(b.id), pid).first();
    if (!c || c.deleted_at) throw fail(404, '없는 코멘트입니다');
    if (c.email !== me.email) throw fail(403, '코멘트는 쓴 사람만 고칠 수 있습니다');
    if (c.text === body) return json({ ok: true, id: c.id, same: true });
    await DB.batch([ // 고치기 전 내용과, 그 내용이 쓰인 시각을 이력에 남김
      DB.prepare('INSERT INTO proposal_comment_hist (comment_id, text, at) VALUES (?, ?, ?)').bind(c.id, c.text, c.updated_at || c.created_at),
      DB.prepare('UPDATE proposal_comments SET text = ?, updated_at = ? WHERE id = ?').bind(body, at, c.id),
      log('proposal.comment.update', `proposal|${pid}`, { id: c.id, text: c.text }, { id: c.id, text: body }),
    ]);
    return json({ ok: true, id: c.id, at });
  }
  if ((mm = path.match(/^\/api\/proposals\/comments\/(\d{1,12})$/)) && method === 'DELETE') {
    const c = await DB.prepare('SELECT * FROM proposal_comments WHERE id = ?').bind(Number(mm[1])).first();
    if (!c || c.deleted_at) throw fail(404, '없는 코멘트입니다');
    if (c.email !== me.email && !isAdmin) throw fail(403, '코멘트는 쓴 사람과 관리자만 지울 수 있습니다');
    const at = nowKst();
    await DB.batch([ // 줄은 남기고 지운 시각만 적음. 지우기 전 내용은 이력으로
      DB.prepare('INSERT INTO proposal_comment_hist (comment_id, text, at) VALUES (?, ?, ?)').bind(c.id, c.text, c.updated_at || c.created_at),
      DB.prepare('UPDATE proposal_comments SET deleted_at = ? WHERE id = ?').bind(at, c.id),
      log('proposal.comment.delete', `proposal|${c.proposal_id}`, { id: c.id, text: c.text, by: c.email }, null),
    ]);
    return json({ ok: true });
  }
  return null;
}
