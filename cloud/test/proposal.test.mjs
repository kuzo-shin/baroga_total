// 제안서·기획서 서버 시험(올리기·파일·확인 동의·코멘트 이력·권한) 시험 (가짜 자료)
import assert from 'node:assert';
import worker from '../src/index.js';
import { makeD1 } from './d1mock.mjs';

const DB = makeD1();
const R2 = new Map();
const PHOTOS = { put: async (k, buf) => { R2.set(k, new Uint8Array(buf)); }, get: async (k) => (R2.has(k) ? { body: R2.get(k) } : null), delete: async (k) => { [].concat(k).forEach((x) => R2.delete(x)); } };
const env = { DB, PHOTOS, ADMIN_EMAILS: 'boss@example.com' };
let as = 'boss@example.com';
const call = async (method, path, body) => {
  env.DEV_EMAIL = as; DB.reset();
  const res = await worker.fetch(new Request(`http://localhost${path}`, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }), env, { waitUntil() {} });
  const j = await res.json();
  assert.ok(DB.queries <= 50, `${method} ${path}: 쿼리 ${DB.queries}개 (무료 요금제 50개 제한)`);
  return { status: res.status, j };
};
const up = async (pid, name, type, bytes) => { env.DEV_EMAIL = as; const res = await worker.fetch(new Request(`http://localhost/api/proposals/${pid}/files?name=${encodeURIComponent(name)}`, { method: 'POST', headers: { 'content-type': type }, body: bytes }), env, { waitUntil() {} }); return { status: res.status, j: await res.json() }; };

let r = await call('GET', '/api/me'); assert.strictEqual(r.j.admin, true); assert.strictEqual(r.j.levels.proposal, 'edit', '권한을 정하기 전에는 수정');
const perms = (o) => ({ users: { 'kim@example.com': {}, 'lee@example.com': {}, 'park@example.com': {}, 'hide@example.com': { proposal: 'none' }, ...o }, names: { 'boss@example.com': '대표', 'kim@example.com': '김직원', 'lee@example.com': '이직원', 'park@example.com': '박직원' } });
r = await call('PUT', '/api/perms', perms()); assert.ok(r.j.ok, JSON.stringify(r.j));

// 직원이 올림(대상 = 고른 사람)
as = 'kim@example.com';
r = await call('PUT', '/api/proposals', { title: '', target: 'all' }); assert.strictEqual(r.status, 400, '제목 없음');
r = await call('PUT', '/api/proposals', { title: '가짜 제안', target: ['nobody@x.kr'] }); assert.strictEqual(r.status, 400, '없는 계정은 대상이 될 수 없음');
r = await call('PUT', '/api/proposals', { title: '가짜 제안', target: ['hide@example.com'] }); assert.strictEqual(r.status, 400, '숨김 계정은 대상이 될 수 없음');
r = await call('PUT', '/api/proposals', { title: '가짜 제안', note: '설명', target: ['lee@example.com', 'kim@example.com'] }); assert.ok(r.j.ok, JSON.stringify(r.j)); const pid = r.j.id;

// 파일: 형식과 이름 끝이 맞아야 함, 올린 사람·관리자만
r = await up(pid, 'a.pdf', 'application/pdf', new Uint8Array([1, 2, 3])); assert.ok(r.j.ok, JSON.stringify(r.j)); const fid = r.j.file.id;
r = await up(pid, 'b.hwp', 'application/x-hwp', new Uint8Array([1])); assert.ok(r.j.ok);
r = await up(pid, 'c.exe', 'application/pdf', new Uint8Array([1])); assert.strictEqual(r.status, 400, '이름 끝이 형식과 다름');
r = await up(pid, 'd.zip', 'application/zip', new Uint8Array([1])); assert.strictEqual(r.status, 400, '받지 않는 형식');
as = 'lee@example.com'; r = await up(pid, 'e.pdf', 'application/pdf', new Uint8Array([1])); assert.strictEqual(r.status, 403, '남의 제안서에 파일을 더할 수 없음');
r = await call('PUT', '/api/proposals', { id: pid, rev: 1, title: '바꿈', target: 'all' }); assert.strictEqual(r.status, 403, '남의 제안서는 못 고침');
r = await call('DELETE', `/api/proposals?id=${pid}`); assert.strictEqual(r.status, 403);
{ env.DEV_EMAIL = as; const res = await worker.fetch(new Request(`http://localhost/api/proposals/files/${fid}`), env, { waitUntil() {} }); assert.strictEqual(res.status, 200); assert.strictEqual(res.headers.get('content-type'), 'application/pdf'); assert.strictEqual(res.headers.get('content-disposition'), null, 'PDF 는 화면에서 바로 봄');
  const res2 = await worker.fetch(new Request(`http://localhost/api/proposals/files/${fid}?dl=1`), env, { waitUntil() {} }); assert.ok(/attachment/.test(res2.headers.get('content-disposition')), '내려받기'); }

// 목록·한 건: 대상 2명, 아직 0명 확인
r = await call('GET', '/api/proposals'); let row = r.j.rows.find((x) => x.id === pid); assert.strictEqual(row.need, 2); assert.strictEqual(row.done, 0); assert.strictEqual(row.files.length, 2); assert.deepStrictEqual(row.me, { target: true, at: null, stale: false });
assert.ok(!r.j.staff.some((s) => s.email === 'hide@example.com'), '대상 목록에 숨김 계정 없음');
r = await call('GET', `/api/proposals/one?id=${pid}`); assert.deepStrictEqual(r.j.pending.map((x) => x.email).sort(), ['kim@example.com', 'lee@example.com']); assert.strictEqual(r.j.p.can, false, '이직원은 고칠 수 없음');

// 확인 동의: 한 번. 본인이 취소하면 확인 전으로
r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && r.j.at); let at1 = r.j.at;
r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.already, '두 번 눌러도 처음 시각 그대로'); assert.strictEqual(r.j.at, at1);
r = await call('DELETE', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && !r.j.none, '확인 취소');
r = await call('GET', `/api/proposals/one?id=${pid}`); assert.ok(!r.j.acks.some((a) => a.email === as), '취소하면 확인 명단에서 빠짐'); assert.ok(r.j.pending.some((x) => x.email === as), '확인 전으로 돌아감');
r = await call('DELETE', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && r.j.none, '확인이 없으면 아무 일도 없음');
r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && !r.j.already, '취소 뒤 다시 확인'); at1 = r.j.at;
as = 'park@example.com'; r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok, '대상이 아니어도 확인을 남길 수 있음');
r = await call('GET', `/api/proposals/one?id=${pid}`); assert.deepStrictEqual(r.j.pending.map((x) => x.email), ['kim@example.com']); assert.strictEqual(r.j.acks.find((a) => a.email === 'park@example.com').target, false);
r = await call('GET', '/api/proposals'); row = r.j.rows.find((x) => x.id === pid); assert.strictEqual(row.done, 1, '대상이 아닌 사람의 확인은 세지 않음'); assert.strictEqual(row.need, 2);

// 코멘트: 고치면 이전 내용과 시각이 남음. 남의 코멘트는 못 고침
as = 'lee@example.com';
r = await call('PUT', `/api/proposals/${pid}/comments`, { text: '   ' }); assert.strictEqual(r.status, 400);
r = await call('PUT', `/api/proposals/${pid}/comments`, { text: '처음 쓴 내용' }); assert.ok(r.j.ok); const cid = r.j.id;
r = await call('PUT', `/api/proposals/${pid}/comments`, { id: cid, text: '고친 내용' }); assert.ok(r.j.ok);
r = await call('PUT', `/api/proposals/${pid}/comments`, { id: cid, text: '두 번째 고침' }); assert.ok(r.j.ok);
r = await call('PUT', `/api/proposals/${pid}/comments`, { id: cid, text: '두 번째 고침' }); assert.ok(r.j.same, '같은 내용이면 이력을 늘리지 않음');
as = 'park@example.com'; r = await call('PUT', `/api/proposals/${pid}/comments`, { id: cid, text: '남이 고침' }); assert.strictEqual(r.status, 403);
r = await call('DELETE', `/api/proposals/comments/${cid}`); assert.strictEqual(r.status, 403, '남의 코멘트는 못 지움');
r = await call('GET', `/api/proposals/one?id=${pid}`); let c = r.j.comments[0];
assert.strictEqual(c.text, '두 번째 고침'); assert.strictEqual(c.edits, 2); assert.deepStrictEqual(c.hist.map((h) => h.text), ['처음 쓴 내용', '고친 내용'], '이전 내용은 모두가 봄'); assert.ok(c.hist.every((h) => /^\d{4}-\d\d-\d\d \d\d:\d\d/.test(h.at)), '시각이 남음'); assert.strictEqual(c.mine, false);
as = 'lee@example.com'; r = await call('DELETE', `/api/proposals/comments/${cid}`); assert.ok(r.j.ok);
r = await call('GET', `/api/proposals/one?id=${pid}`); c = r.j.comments[0]; assert.ok(c.deleted_at); assert.strictEqual(c.text, '', '지운 코멘트는 내용이 안 나옴'); assert.strictEqual(c.hist.length, 3, '쓴 사람은 이력을 봄');
as = 'park@example.com'; r = await call('GET', `/api/proposals/one?id=${pid}`); assert.strictEqual(r.j.comments[0].hist.length, 0, '지운 코멘트의 이력은 남에게 안 보임');
r = await call('GET', '/api/proposals'); assert.strictEqual(r.j.rows.find((x) => x.id === pid).comments, 0);

// 확인한 뒤 파일이 바뀌면 '바뀜'으로 보이고 다시 확인할 수 있음
await new Promise((res) => setTimeout(res, 1100));
as = 'kim@example.com'; r = await call('DELETE', `/api/proposals/files/${fid}`); assert.ok(r.j.ok); assert.ok(![...R2.keys()].some((k) => k.endsWith(fid)), 'R2 에서도 지움');
as = 'lee@example.com'; r = await call('GET', '/api/proposals'); assert.strictEqual(r.j.rows.find((x) => x.id === pid).me.stale, true);
r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && !r.j.already && r.j.at > at1, '다시 확인하면 새 시각');

// 대상 '전체' = 사용 중인 계정(숨김 계정 제외). 고칠 때 rev 가 다르면 거부
as = 'kim@example.com'; r = await call('PUT', '/api/proposals', { id: pid, rev: 9, title: '가짜 제안 2', target: 'all' }); assert.strictEqual(r.status, 409);
r = await call('PUT', '/api/proposals', { id: pid, rev: 1, title: '가짜 제안 2', target: 'all' }); assert.ok(r.j.ok);
r = await call('GET', '/api/proposals'); row = r.j.rows.find((x) => x.id === pid); assert.strictEqual(row.need, 4, '마스터 + 직원 3명'); assert.strictEqual(row.title, '가짜 제안 2');

// 메뉴를 '숨김'으로 바꾼 계정: 대상 목록과 '전체'에서 빠짐. 이미 한 확인은 남음
as = 'boss@example.com'; r = await call('PUT', '/api/perms', perms({ 'lee@example.com': { proposal: 'none' } })); assert.ok(r.j.ok);
r = await call('GET', '/api/proposals'); row = r.j.rows.find((x) => x.id === pid); assert.strictEqual(row.need, 3, '전체에서 한 명 빠짐'); assert.ok(!r.j.staff.some((s) => s.email === 'lee@example.com'));
r = await call('GET', `/api/proposals/one?id=${pid}`); assert.strictEqual(r.j.acks.find((x) => x.email === 'lee@example.com').target, false); assert.strictEqual(r.j.acks.find((x) => x.email === 'lee@example.com').name, '이직원', '이름은 그대로');
r = await call('PUT', '/api/perms', perms()); assert.ok(r.j.ok);

// 메뉴 권한: 조회 = 올리기·고치기 못 함, 확인·코멘트는 됨. 숨김 = 읽기도 막힘. 
as = 'boss@example.com'; r = await call('PUT', '/api/perms', perms({ 'park@example.com': { proposal: 'view' } })); assert.ok(r.j.ok, JSON.stringify(r.j));
as = 'park@example.com'; r = await call('PUT', '/api/proposals', { title: '조회 계정', target: 'all' }); assert.strictEqual(r.status, 403);
r = await call('PUT', `/api/proposals/${pid}/comments`, { text: '조회 계정의 코멘트' }); assert.ok(r.j.ok, '조회 권한이어도 코멘트는 됨');
r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok, '조회 권한이어도 확인은 됨'); r = await call('DELETE', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok && !r.j.none, '조회 권한이어도 확인 취소는 됨'); r = await call('POST', `/api/proposals/${pid}/ack`); assert.ok(r.j.ok);
as = 'boss@example.com'; r = await call('PUT', '/api/perms', perms({ 'park@example.com': { proposal: 'none' } })); assert.ok(r.j.ok);
as = 'park@example.com'; r = await call('GET', '/api/proposals'); assert.strictEqual(r.status, 403); r = await call('POST', `/api/proposals/${pid}/ack`); assert.strictEqual(r.status, 403);
as = 'hide@example.com'; r = await call('GET', '/api/proposals'); assert.strictEqual(r.status, 403, '숨김 계정은 못 봄');

// 지우기: 관리자도 가능. 파일·확인·코멘트가 함께 지워지고 변경 기록에 남음
as = 'boss@example.com'; r = await call('DELETE', `/api/proposals?id=${pid}`); assert.ok(r.j.ok);
assert.strictEqual([...R2.keys()].filter((k) => k.startsWith(`proposal/${pid}/`)).length, 0);
for (const t of ['proposals', 'proposal_files', 'proposal_acks', 'proposal_comments', 'proposal_comment_hist']) assert.strictEqual(DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n, 0, t);
const acts = DB.raw.prepare('SELECT action FROM proposal_audit').all().map((x) => x.action);
for (const a of ['proposal.create', 'proposal.file.add', 'proposal.file.delete', 'proposal.ack', 'proposal.ack.cancel', 'proposal.comment.add', 'proposal.comment.update', 'proposal.comment.delete', 'proposal.update', 'proposal.delete']) assert.ok(acts.includes(a), `변경 기록: ${a}`);
r = await call('GET', '/api/proposals/one?id=999'); assert.strictEqual(r.status, 404);

console.log('proposal.test: 모두 통과');

// ===== 신제품 출시 양식 + 결재(승인·반려) =====
{
  const form = (x) => ({ kind: 'newproduct', data: { verdict: 'cond', sum: '시험 결론', mix: [{ n: '가짜 재료', kg: 12.5 }], cost: { name: '시험 제품', eaCost: 500, rel: 1000 }, ...x } });
  const put = (o) => call('PUT', '/api/proposals', o), one = async (id) => (await call('GET', `/api/proposals/one?id=${id}`)).j, sign = (id, o) => call('POST', `/api/proposals/${id}/sign`, o);
  as = 'kim@example.com';
  let q = await put({ title: '시험 신제품', target: 'all', form: form(), signers: [] }); assert.ok(q.j.ok, JSON.stringify(q.j)); const id = q.j.id;
  let d = await one(id); assert.strictEqual(d.form.state, 'draft'); assert.strictEqual(d.form.data.mix[0].kg, 12.5);
  as = 'lee@example.com'; q = await call('GET', '/api/proposals'); let row = q.j.rows.find((x) => x.id === id); assert.strictEqual(row.form.state, 'draft'); assert.strictEqual(row.me.target, false, '작성 중이면 확인을 요구하지 않음'); assert.strictEqual((await sign(id, { verdict: 'ok', rev: 1, files_at: d.p.files_at })).status, 403, '결재자가 아니면 막음');
  as = 'kim@example.com';
  assert.strictEqual((await put({ id, rev: 1, title: '시험 신제품', target: 'all', form: form(), signers: ['kim@example.com'] })).status, 400, '작성자 본인은 결재 못 함');
  assert.strictEqual((await put({ id, rev: 1, title: '시험 신제품', target: 'all', form: form(), signers: ['none@example.com'] })).status, 400, '없는 계정');
  assert.strictEqual((await put({ id, rev: 1, title: '시험 신제품', target: 'all' })).status, 400, '양식을 일반 제안서로 못 바꿈');
  assert.strictEqual((await put({ title: 'x', form: { kind: 'zzz', data: {} } })).status, 400); assert.strictEqual((await put({ title: 'x', form: form({ 'a<b': 1 }) })).status, 400); assert.strictEqual((await put({ title: 'x', form: form({ sum: 'a'.repeat(4001) }) })).status, 400);
  q = await put({ id, rev: 1, title: '시험 신제품', target: 'all', form: form(), signers: ['boss@example.com', 'lee@example.com'] }); assert.ok(q.j.ok, JSON.stringify(q.j));
  d = await one(id); assert.strictEqual(d.form.state, 'wait'); assert.deepStrictEqual(d.form.signs.map((s) => s.email), ['boss@example.com', 'lee@example.com'], '고른 순서');
  const seen = () => ({ rev: d.p.rev, files_at: d.p.files_at });
  as = 'lee@example.com'; assert.strictEqual((await call('GET', '/api/proposals')).j.rows.find((x) => x.id === id).form.todo, true);
  assert.strictEqual((await sign(id, { verdict: 'no', ...seen() })).status, 400, '반려는 사유 필요'); assert.strictEqual((await sign(id, { verdict: 'maybe', ...seen() })).status, 400); assert.strictEqual((await sign(id, { verdict: 'ok', ...seen(), rev: 1 })).status, 409, '옛 내용을 보고 결재하면 막음');
  assert.ok((await sign(id, { verdict: 'no', memo: '원가 확인 필요', ...seen() })).j.ok); d = await one(id); assert.strictEqual(d.form.state, 'no'); assert.ok(d.acks.some((a) => a.email === 'lee@example.com'), '결재하면 확인도 됨');
  as = 'boss@example.com'; assert.ok((await sign(id, { verdict: 'ok', ...seen() })).j.ok); d = await one(id); assert.strictEqual(d.form.state, 'no', '한 명이라도 반려면 반려');
  as = 'kim@example.com'; q = await put({ id, rev: d.p.rev, title: '시험 신제품', target: ['lee@example.com'], form: form(), signers: ['boss@example.com', 'lee@example.com'] }); d = await one(id); assert.strictEqual(d.form.signs.filter((s) => s.verdict).length, 2, '내용이 같으면 결재 그대로');
  q = await put({ id, rev: d.p.rev, title: '시험 신제품', target: 'all', form: form({ sum: '고친 결론' }), signers: ['boss@example.com', 'lee@example.com'] }); assert.ok(q.j.ok); d = await one(id); assert.strictEqual(d.form.state, 'wait', '내용이 바뀌면 다시 결재'); assert.ok(d.form.log.some((l) => l.verdict === 'reset') && d.form.log.some((l) => l.memo === '원가 확인 필요'), '이전 결재는 기록에');
  as = 'boss@example.com'; await sign(id, { verdict: 'ok', ...seen() }); as = 'lee@example.com'; await sign(id, { verdict: 'ok', ...seen() }); d = await one(id); assert.strictEqual(d.form.state, 'ok');
  assert.ok((await sign(id, { verdict: null })).j.ok); d = await one(id); assert.strictEqual(d.form.state, 'wait', '내 결재 취소'); await sign(id, { verdict: 'ok', ...seen() });
  as = 'boss@example.com'; assert.ok((await call('DELETE', `/api/proposals?id=${id}`)).j.ok); for (const t of ['proposal_forms', 'proposal_signs', 'proposal_sign_log']) assert.strictEqual(DB.raw.prepare(`SELECT COUNT(*) n FROM ${t} WHERE proposal_id = ?`).get(id).n, 0, t);
}
// ---- 대표 승인: 대표 계정만, 모든 제안서에, 바뀌면 다시 ----
{
  as = 'boss@example.com'; let q = await call('PUT', '/api/proposals', { title: '가짜 승인 시험', note: '설명', target: ['lee@example.com'] }); const id = q.j.id;
  const one = async () => (await call('GET', `/api/proposals/one?id=${id}`)).j, ap = async (m = 'POST', body) => { const o = await one(); return call(m, `/api/proposals/${id}/approve`, m === 'POST' ? (body || { rev: o.p.rev, files_at: o.p.files_at }) : undefined); };
  q = await ap(); assert.strictEqual(q.status, 403, '대표를 정하기 전에는 아무도 승인할 수 없음');
  as = 'kim@example.com'; q = await call('PUT', '/api/proposals/ceo', { email: 'kim@example.com' }); assert.strictEqual(q.status, 403, '직원은 대표 계정을 정할 수 없음');
  as = 'boss@example.com'; q = await call('PUT', '/api/proposals/ceo', { email: 'nobody@x.kr' }); assert.strictEqual(q.status, 400);
  q = await call('PUT', '/api/proposals/ceo', { email: 'kim@example.com' }); assert.ok(q.j.ok, JSON.stringify(q.j));
  q = await ap(); assert.strictEqual(q.status, 403, '관리자여도 대표가 아니면 승인할 수 없음'); assert.strictEqual((await call('GET', '/api/proposals')).j.ceo.email, 'kim@example.com');
  as = 'kim@example.com'; let o = await one(); assert.strictEqual(o.ceo, true, '확인 대상이 아니어도 대표에게는 단추'); assert.strictEqual(o.ap, null);
  q = await call('GET', '/api/proposals'); assert.strictEqual(q.j.ceo.me, true); assert.strictEqual(q.j.ceo.email, '', '대표 계정 주소는 관리자에게만');
  q = await ap('POST', { rev: 99, files_at: o.p.files_at }); assert.strictEqual(q.status, 409, '보는 동안 바뀌면 막음');
  q = await ap(); assert.ok(q.j.ok && q.j.at); q = await ap(); assert.ok(q.j.already);
  as = 'lee@example.com'; o = await one(); assert.strictEqual(o.ceo, false); assert.strictEqual(o.ap.stale, false, '다른 사람에게도 승인이 보임'); assert.ok(!o.acks.length, '승인은 확인과 따로'); q = await ap('DELETE'); assert.strictEqual(q.status, 403);
  as = 'boss@example.com'; o = await one(); await call('PUT', '/api/proposals', { id, rev: o.p.rev, title: o.p.title, note: '설명', target: 'all' }); assert.strictEqual((await one()).ap.stale, false, '확인 대상만 바꾸면 승인 유지');
  o = await one(); await call('PUT', '/api/proposals', { id, rev: o.p.rev, title: o.p.title, note: '고친 설명', target: 'all' }); assert.strictEqual((await one()).ap.stale, true, '내용이 바뀌면 다시 승인');
  assert.strictEqual((await call('GET', '/api/proposals')).j.rows.find((x) => x.id === id).ap.stale, true);
  as = 'kim@example.com'; q = await ap(); assert.ok(q.j.ok && !q.j.already); assert.strictEqual((await one()).ap.stale, false);
  q = await ap('DELETE'); assert.ok(q.j.ok); assert.strictEqual((await one()).ap, null);
  await ap(); as = 'boss@example.com'; q = await call('DELETE', `/api/proposals?id=${id}`); assert.ok(q.j.ok); assert.strictEqual(DB.raw.prepare('SELECT COUNT(*) AS n FROM proposal_approvals WHERE proposal_id = ?').get(id).n, 0);
}
console.log('proposal.test(양식·결재): 모두 통과');
