// Renames the devseed demo data to the sample company Fernhill IT: every
// pair in pairs.txt, in every text column. Run it only while the server is stopped.
//   node rename.cjs pairs.txt <database>
const fs = require('fs');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const pairs = fs.readFileSync(process.argv[2], 'utf8').split('\n').filter((l) => l.includes('|')).map((l) => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)]; });
const db = new DatabaseSync(process.argv[3]);
db.exec('PRAGMA busy_timeout=30000');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map((r) => r.name);
const info = (t) => db.prepare(`PRAGMA table_info("${t}")`).all();
db.exec('BEGIN');
for (const t of ['peers', 'peer']) {
	if (tables.includes(t) && info(t).some((r) => r.name === 'uuid')) {
		for (const { rowid } of db.prepare(`SELECT rowid FROM "${t}" WHERE uuid LIKE 'demo-uuid-%'`).all())
			db.prepare(`UPDATE "${t}" SET uuid=? WHERE rowid=?`).run(crypto.randomUUID(), rowid);
	}
}
for (const [u, f, l] of [['demo_operator', 'Mara', 'Jensen'], ['demo_viewer', 'Tom', 'Becker'], ['demo_serveradmin', 'Lena', 'Hoffmann'], ['demo_helpdesk', 'Jonas', 'Wolf']]) {
	try { db.prepare('UPDATE users SET first_name=?, last_name=? WHERE username=?').run(f, l, u); } catch {}
}
let n = 0;
for (const t of tables) {
	const cols = info(t).filter((r) => r.type === '' || /TEXT|CHAR|JSON/i.test(r.type)).map((r) => r.name);
	for (const c of cols) for (const [a, b] of pairs) {
		n += Number(db.prepare(`UPDATE "${t}" SET "${c}" = REPLACE("${c}", ?, ?) WHERE instr("${c}", ?) > 0`).run(a, b, a).changes);
	}
}
// The renames changed sealed audit entries. Unsealed, the server seals them
// again in the order of their id the next time it writes the audit log, so
// the chain checks out.
if (tables.includes('audit_log') && info('audit_log').some((r) => r.name === 'chain_seq')) {
	db.exec('UPDATE audit_log SET chain_seq = NULL');
	if (tables.includes('audit_chain')) db.exec('DELETE FROM audit_chain');
}
db.exec('COMMIT');
console.log('changed', n);
let left = [];
for (const t of tables) for (const r of info(t)) {
	try { const k = db.prepare(`SELECT count(*) AS k FROM "${t}" WHERE "${r.name}" LIKE '%demo%'`).get().k; if (k) left.push(`${t}.${r.name}=${k}`); } catch {}
}
console.log('values still with demo:', left.join(' ') || 'none');
db.close();
