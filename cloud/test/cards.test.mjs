// 법인 카드 사용내역 서버 시험 (가짜 자료·가짜 이메일): 저장 규칙, 권한(수정·조회·숨김), 전표 파일(R2 흉내), 카드 목록, 가져오기, 변경 기록.  실행: node test/cards.test.mjs
import assert from 'node:assert';
import worker from '../src/index.js';
import { makeD1 } from './d1mock.mjs';

const DB = makeD1();
// 수량 칸이 없던 예전 표에서 시작 → 서버가 첫 요청 때 칸을 더하는지
DB.raw.exec('CREATE TABLE card_use (id INTEGER PRIMARY KEY AUTOINCREMENT, use_date TEXT NOT NULL, card_id INTEGER, user_name TEXT, requester TEXT, amount INTEGER NOT NULL, merchant TEXT NOT NULL, detail TEXT, approval TEXT, memo TEXT, category TEXT, rev INTEGER NOT NULL DEFAULT 1, src TEXT, created_by TEXT, created_at TEXT, updated_by TEXT, updated_at TEXT)');
const R2 = new Map();
const PHOTOS = { put: async (k, buf) => { R2.set(k, new Uint8Array(buf)); }, get: async (k) => (R2.has(k) ? { body: R2.get(k) } : null), delete: async (k) => { [].concat(k).forEach((x) => R2.delete(x)); } };
const env = { DB, PHOTOS, ADMIN_EMAILS: 'boss@example.com' };
let as = 'boss@example.com';
const call = async (method, path, body) => {
  env.DEV_EMAIL = as; DB.reset();
  const res = await worker.fetch(new Request(`http://localhost${path}`, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined }), env);
  const j = await res.json();
  assert.ok(DB.queries <= 50, `${method} ${path}: 쿼리 ${DB.queries}개 (무료 요금제 50개 제한)`);
  return { status: res.status, j };
};
const raw = async (method, path, body, type) => { env.DEV_EMAIL = as; DB.reset(); return worker.fetch(new Request(`http://localhost${path}`, { method, headers: type ? { 'Content-Type': type } : {}, body }), env); };

let r = await call('GET', '/api/me'); assert.strictEqual(r.j.admin, true); assert.strictEqual(r.j.levels.corp_card, 'edit');
as = 'kim@example.com'; r = await call('GET', '/api/me'); assert.strictEqual(r.j.levels.corp_card, 'edit', '권한을 정하기 전에는 모두 수정');

// 카드 목록: 관리자만, 끝 번호는 숫자 4자리
r = await call('PUT', '/api/cards', { cards: [{ name: '가 카드', last4: '1111' }] }); assert.strictEqual(r.status, 403);
as = 'boss@example.com';
r = await call('PUT', '/api/cards', { cards: [{ name: '가 카드', last4: '12345' }] }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/cards', { cards: [{ name: '가 카드', last4: '1111' }, { name: '나 카드', last4: '2222' }] }); assert.ok(r.j.ok, JSON.stringify(r.j));
const [cA, cB] = r.j.cards; assert.strictEqual(cB.last4, '2222');

// 저장: 사용일자·금액·사용처 필수, 금액은 0이 아닌 정수(쉼표 허용, 취소는 음수), 없는 카드 거부. 직원도 입력
as = 'kim@example.com';
const base = { date: '2026-11-03', card_id: cA.id, user: '가과장', requester: '생산팀', amount: '13,200', merchant: '시험상회', detail: '소모품', approval: '12345678' };
r = await call('PUT', '/api/carduse', { ...base, date: '' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, date: '2026-02-30' }); assert.strictEqual(r.status, 400, '없는 날짜');
r = await call('PUT', '/api/carduse', { ...base, amount: '0' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, amount: '12.5' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, merchant: ' ' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, card_id: 999 }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', base); assert.ok(r.j.ok, JSON.stringify(r.j)); const U = r.j.use;
assert.deepStrictEqual([U.amount, U.user, U.requester, U.rev, U.created_by], [13200, '가과장', '생산팀', 1, 'kim@example.com']);
assert.ok(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(U.created_at), '한국 시각 글자');
// 분류: 목록에 있는 것만, 비우면 분류 없음, 고칠 때 보내지 않으면 그대로
r = await call('PUT', '/api/carduse', { ...base, category: '온라인 구매' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', category: '소모품', merchant: '분류상회' }); assert.ok(r.j.ok, JSON.stringify(r.j)); assert.strictEqual(r.j.use.category, '소모품'); const C1 = r.j.use;
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', merchant: '분류상회', id: C1.id, rev: 1 }); assert.strictEqual(r.j.use.category, '소모품');
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', merchant: '분류상회', id: C1.id, rev: 2, category: '' }); assert.strictEqual(r.j.use.category, '');
r = await call('DELETE', `/api/carduse/${C1.id}`); assert.ok(r.j.ok);
// 수량(선택): 숫자만, 소수 셋째 자리까지, 비우면 없음. 고칠 때 보내지 않으면 그대로
assert.strictEqual(U.qty, null);
r = await call('PUT', '/api/carduse', { ...base, qty: '두 개' }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, qty: -1 }); assert.strictEqual(r.status, 400);
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', qty: '1,200.5', merchant: '수량상회' }); assert.ok(r.j.ok, JSON.stringify(r.j)); assert.strictEqual(r.j.use.qty, 1200.5); const Q = r.j.use;
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', merchant: '수량상회', id: Q.id, rev: Q.rev }); assert.strictEqual(r.j.use.qty, 1200.5, '수량을 보내지 않으면 그대로');
r = await call('PUT', '/api/carduse', { ...base, date: '2026-11-04', merchant: '수량상회', id: Q.id, rev: 2, qty: '' }); assert.strictEqual(r.j.use.qty, null, '비우면 없음');
r = await call('DELETE', `/api/carduse/${Q.id}`); assert.ok(r.j.ok);
r = await call('PUT', '/api/carduse', { date: '2026-11-05', amount: -5000, merchant: '환급' }); assert.ok(r.j.ok, '카드·사용자 없이, 음수'); const neg = r.j.use;

// 읽기: 모두 봄. 두 달까지. 이름 목록(최근에 적힌 사용자·요청자)
as = 'lee@example.com';
r = await call('GET', '/api/carduse?from=2026-11-01&to=2026-11-30'); assert.ok(r.j.ok); assert.strictEqual(r.j.uses.length, 2); assert.strictEqual(r.j.cards.length, 2); assert.strictEqual(r.j.files, true);
assert.deepStrictEqual([r.j.admin, r.j.level, r.j.email], [false, 'edit', 'lee@example.com']); assert.deepStrictEqual(r.j.names.slice().sort(), ['가과장', '생산팀']);
r = await call('GET', '/api/carduse?from=2026-01-01&to=2026-12-31'); assert.ok(r.j.ok, '한 해 전체'); assert.strictEqual(r.j.uses.length, 2);
r = await call('GET', '/api/carduse?from=2026-01-01&to=2027-03-01'); assert.strictEqual(r.status, 400);

// 고치기: 저장 번호가 다르면 409. 남이 쓴 것도 고칠 수 있지만 지우기는 쓴 사람·관리자만
r = await call('PUT', '/api/carduse', { ...base, id: U.id, rev: 5 }); assert.strictEqual(r.status, 409);
r = await call('PUT', '/api/carduse', { ...base, id: U.id, rev: 1, amount: 14000 }); assert.ok(r.j.ok); assert.strictEqual(r.j.use.rev, 2); assert.strictEqual(r.j.use.amount, 14000);
r = await call('DELETE', `/api/carduse/${U.id}`); assert.strictEqual(r.status, 403);
r = await call('GET', `/api/carduse/${U.id}/audit`); assert.deepStrictEqual(r.j.rows.map((a) => a.action), ['carduse.update', 'carduse.create']); assert.strictEqual(r.j.rows[0].actor, 'lee@example.com');

// 전표: 이미지·PDF 만, PDF 는 머리글 확인, 올리기 → 보기 → 지우기
const pdf = new TextEncoder().encode('%PDF-1.4 test'), png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2]);
let res = await raw('POST', `/api/carduse/${U.id}/files?name=a.txt`, png, 'text/plain'); assert.strictEqual(res.status, 400);
res = await raw('POST', `/api/carduse/${U.id}/files?name=a.pdf`, png, 'application/pdf'); assert.strictEqual(res.status, 400, 'PDF 머리글 아님');
res = await raw('POST', '/api/carduse/9999/files?name=a.pdf', pdf, 'application/pdf'); assert.strictEqual(res.status, 404);
res = await raw('POST', `/api/carduse/${U.id}/files?name=${encodeURIComponent('전표.pdf')}`, pdf, 'application/pdf'); let fj = await res.json(); assert.ok(fj.ok, JSON.stringify(fj)); const f1 = fj.file.id;
res = await raw('POST', `/api/carduse/${U.id}/files?name=a.png`, png, 'image/png'); fj = await res.json(); assert.ok(fj.ok); assert.strictEqual(R2.size, 2);
res = await raw('GET', `/api/carduse/files/${f1}`); assert.strictEqual(res.status, 200); assert.strictEqual(res.headers.get('Content-Type'), 'application/pdf'); assert.strictEqual((await res.arrayBuffer()).byteLength, pdf.length);
res = await raw('DELETE', `/api/carduse/files/${fj.file.id}`); assert.strictEqual(res.status, 200); assert.strictEqual(R2.size, 1);
r = await call('GET', '/api/carduse?from=2026-11-01&to=2026-11-30'); assert.deepStrictEqual(r.j.uses.find((u) => u.id === U.id).files.map((f) => f.name), ['전표.pdf']);
{ const keep = env.PHOTOS; delete env.PHOTOS; res = await raw('POST', `/api/carduse/${U.id}/files?name=b.png`, png, 'image/png'); assert.strictEqual(res.status, 503); env.PHOTOS = keep; }
as = 'kim@example.com'; r = await call('DELETE', `/api/carduse/${U.id}`); assert.ok(r.j.ok); assert.strictEqual(r.j.files, 1); assert.strictEqual(R2.size, 0, '전표도 지워짐');

// 가져오기: 관리자만. src 가 같으면 다시 넣지 않음, 처음 보는 카드 끝 번호는 카드 목록에 더함, 300줄도 쿼리 제한 안에서
r = await call('POST', '/api/carduse/import', { rows: [{ src: 't|1', date: '2026-10-01', amount: 1000, merchant: '가' }] }); assert.strictEqual(r.status, 403);
as = 'boss@example.com';
r = await call('POST', '/api/carduse/import', { rows: [{ src: 't|1', date: '', amount: 5, merchant: '가' }] }); assert.strictEqual(r.status, 400, '날짜는 가져올 때도 필수');
r = await call('POST', '/api/carduse/import', { rows: [{ src: 't|1', date: '2026-10-01', amount: '12.5', merchant: '가' }] }); assert.strictEqual(r.status, 400);
// 시트의 빈 칸은 빈 채로: 사용처 없음, 금액 없음(0)
r = await call('POST', '/api/carduse/import', { rows: [{ src: 'blank|1', date: '2026-09-01', amount: '', merchant: '' }, { src: 'blank|2', date: '2026-09-02', amount: 700, merchant: '' }] }); assert.ok(r.j.ok, JSON.stringify(r.j)); assert.strictEqual(r.j.result.added, 2);
r = await call('GET', '/api/carduse?from=2026-09-01&to=2026-09-30'); assert.deepStrictEqual(r.j.uses.map((u) => [u.amount, u.merchant]), [[0, ''], [700, '']]);
r = await call('PUT', '/api/carduse', { id: r.j.uses[0].id, rev: 1, date: '2026-09-01', amount: 0, merchant: '' }); assert.strictEqual(r.status, 400, '화면에서 고칠 때는 금액·사용처 필수');
const rows = Array.from({ length: 300 }, (_, i) => ({ src: `26.10|${i + 1}`, date: `2026-10-${String((i % 28) + 1).padStart(2, '0')}`, card_last4: i % 2 ? '2222' : '3333', card_name: '다 카드', user: i % 3 ? '가과장' : '', amount: 1000 + i, qty: i === 0 ? 12 : undefined, merchant: `상호${i}`, detail: '', approval: String(10000000 + i), memo: '확인 메모', category: i === 5 ? '소모품' : '택시' }));
r = await call('POST', '/api/carduse/import', { rows }); assert.ok(r.j.ok, JSON.stringify(r.j)); assert.deepStrictEqual(r.j.result, { rows: 300, added: 300, skipped: 0, cards: ['3333'] });
r = await call('POST', '/api/carduse/import', { rows: rows.slice(0, 50).concat([{ src: '26.10|999', date: '2026-10-31', card_last4: '2222', amount: 7, merchant: '새 줄' }]) }); assert.deepStrictEqual(r.j.result, { rows: 51, added: 1, skipped: 50, cards: [] });
r = await call('GET', '/api/carduse?from=2026-10-01&to=2026-10-31'); assert.strictEqual(r.j.uses.length, 301); assert.strictEqual(r.j.cards.length, 3);
const u0 = r.j.uses.find((u) => u.merchant === '상호0'); assert.strictEqual(u0.qty, 12); assert.strictEqual(r.j.uses.find((u) => u.merchant === '상호1').qty, null);
assert.deepStrictEqual([u0.amount, u0.memo, u0.category, u0.src, u0.card_id, u0.created_by], [1000, '확인 메모', '', 1, r.j.cards.find((c) => c.last4 === '3333').id, 'import:boss@example.com']);
assert.strictEqual(r.j.uses.find((u) => u.merchant === '상호5').category, '소모품', '가져올 때 목록에 있는 분류만 남김'); assert.strictEqual(r.j.categories.length, 7);
// 한꺼번에 분류(관리자): 목록에 없는 분류는 거부, 준 건만 바뀜, 빈 값 = 분류 없음
{ const ids = r.j.uses.slice(10, 13).map((u) => u.id);
  let c = await call('POST', '/api/carduse/categorize', { items: [{ id: ids[0], category: '택시' }] }); assert.strictEqual(c.status, 400);
  c = await call('POST', '/api/carduse/categorize', { items: [{ id: ids[0], category: '출장·교통' }, { id: ids[1], category: '' }, { id: 999999, category: '기타' }] }); assert.ok(c.j.ok, JSON.stringify(c.j)); assert.strictEqual(c.j.changed, 2);
  const g = await call('GET', '/api/carduse?from=2026-10-01&to=2026-10-31'); assert.strictEqual(g.j.uses.find((u) => u.id === ids[0]).category, '출장·교통'); assert.strictEqual(g.j.uses.find((u) => u.id === ids[1]).category, ''); assert.strictEqual(g.j.uses.find((u) => u.id === ids[0]).rev, 1);
  as = 'kim@example.com'; c = await call('POST', '/api/carduse/categorize', { items: [{ id: ids[0], category: '기타' }] }); assert.strictEqual(c.status, 403); as = 'boss@example.com'; }
// 가져온 줄을 고쳐도 메모는 그대로(화면이 메모를 보내지 않을 때)
r = await call('PUT', '/api/carduse', { id: u0.id, rev: u0.rev, date: u0.date, card_id: u0.card_id, amount: u0.amount, merchant: u0.merchant, user: '나사원' }); assert.ok(r.j.ok); assert.strictEqual(r.j.use.memo, '확인 메모'); assert.strictEqual(r.j.use.user, '나사원');
// 쓴 내역이 있는 카드를 목록에서 빼면 지우지 않고 '안 씀'으로
r = await call('PUT', '/api/cards', { cards: [{ id: cA.id, name: '가 카드', last4: '1111' }] }); assert.ok(r.j.ok);
assert.deepStrictEqual(r.j.cards.map((c) => [c.last4, c.active]).sort(), [['1111', 1], ['2222', 0], ['3333', 0]]);

// 권한: 조회 계정(세무사용) = 보기·전표 보기·내려받기 기록만, 직원 이메일은 오지 않음. 숨김 = 읽기도 403. 직원(수정)은 내려받기 못 함
r = await call('PUT', '/api/perms', { users: { 'tax@example.com': { corp_card: 'view' }, 'hide@example.com': { corp_card: 'none' } } }); assert.ok(r.j.ok, JSON.stringify(r.j));
r = await call('POST', '/api/carduse/export', { ym: '2026-10', kind: 'zip', rows: 301, files: 0 }); assert.ok(r.j.ok, '관리자 내려받기 기록');
as = 'kim@example.com'; r = await call('POST', '/api/carduse/export', { ym: '2026-10', kind: 'xlsx' }); assert.strictEqual(r.status, 403, '직원은 내려받기 못 함');
as = 'tax@example.com';
r = await call('GET', '/api/carduse?from=2026-11-01&to=2026-11-30'); assert.ok(r.j.ok); assert.ok(r.j.uses.length >= 1); assert.strictEqual(r.j.level, 'view'); assert.deepStrictEqual(r.j.names, []);
assert.ok(r.j.uses.every((u) => !/@/.test(String(u.created_by) + String(u.updated_by))), '직원 이메일 없음');
for (const [m, p, b] of [['PUT', '/api/carduse', { date: '2026-11-06', amount: 100, merchant: '가' }], ['DELETE', `/api/carduse/${neg.id}`], ['PUT', '/api/cards', { cards: [] }], ['POST', '/api/carduse/import', { rows: [] }], ['GET', `/api/carduse/${neg.id}/audit`]]) {
  r = await call(m, p, b); assert.strictEqual(r.status, 403, `${m} ${p} 은 조회 계정에게 막혀야 함`);
}
res = await raw('POST', `/api/carduse/${neg.id}/files?name=a.png`, png, 'image/png'); assert.strictEqual(res.status, 403);
r = await call('POST', '/api/carduse/export', { ym: '2026-11', kind: 'xlsx', rows: 1, files: 0 }); assert.ok(r.j.ok);
r = await call('POST', '/api/carduse/export', { ym: '2026-1', kind: 'xlsx' }); assert.strictEqual(r.status, 400);
r = await call('POST', '/api/carduse/export', { ym: '2026', kind: 'xlsx', rows: 3, files: 0 }); assert.ok(r.j.ok, '한 해 전체 내려받기 기록');
as = 'boss@example.com'; res = await raw('POST', `/api/carduse/${neg.id}/files?name=t.png`, png, 'image/png'); const tf = (await res.json()).file.id;
as = 'tax@example.com'; res = await raw('GET', `/api/carduse/files/${tf}`); assert.strictEqual(res.status, 200); await res.arrayBuffer();
res = await raw('DELETE', `/api/carduse/files/${tf}`); assert.strictEqual(res.status, 403);
as = 'hide@example.com';
r = await call('GET', '/api/carduse?from=2026-11-01&to=2026-11-30'); assert.strictEqual(r.status, 403, '숨김은 읽기도 막음');
res = await raw('GET', `/api/carduse/files/${tf}`); assert.strictEqual(res.status, 403);
r = await call('GET', '/api/factory-log?from=2026-11-01&to=2026-11-30'); assert.strictEqual(r.status, 200, '다른 메뉴는 그대로');
// 내려받은 사람이 기록에 남음
const ex = DB.raw.prepare("SELECT actor, action FROM card_audit WHERE target = 'carduse|export|2026-11'").all(); assert.deepStrictEqual(ex.map((x) => ({ ...x })), [{ actor: 'tax@example.com', action: 'carduse.export' }]);
r = await call('GET', '/api/carduse/nope'); assert.strictEqual(r.status, 403, '숨김 계정은 이 메뉴의 어떤 주소도 못 봄');
as = 'boss@example.com'; r = await call('GET', '/api/carduse/nope'); assert.strictEqual(r.status, 404);
console.log('cards.test OK');
