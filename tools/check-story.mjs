// 使い方: node tools/check-story.mjs hikitsugi
// 物語データの参照切れと、解けない気づきがないかを調べる。
import { readFileSync, existsSync } from "node:fs";
import * as L from "../logic.js";
const dir = new URL(`../stories/${process.argv[2]}/`, import.meta.url), s = JSON.parse(readFileSync(new URL("story.json", dir)));
const bad = [], places = {}, ins = new Set(s.insights.map(i => i.id)), known = id => { const [k, a, b] = id.split(":"); return a === undefined ? id in s.clues || ins.has(id) : k === "mail" ? s.mails.some(m => m.id === a) : (a === "*" || s.people.some(p => p.id === a)) && (k === "told" ? ins.has(b) : ["said", "heard"].includes(k) && !!b); };
const put = (id, w, needs = []) => { if (!(id in s.clues)) bad.push(`手がかり ${id} がない (${w})`); (places[id] ??= []).push({ w, needs: [].concat(needs) }); };
const text = (t, w, needs) => { for (const m of t.matchAll(/\{\{(\w+)\|/g)) put(m[1], w, needs); for (const m of t.matchAll(/<<(\w+)\|/g)) if (!(m[1].startsWith("talk_") ? s.people.some(p => "talk_" + p.id === m[1]) : s.pages.some(p => p.id === m[1]))) bad.push(`行き先 ${m[1]} がない (${w})`); for (const m of t.matchAll(/\[\[(.*?)\]\]/g)) if (!L.search(s, m[1]).length) bad.push(`「${m[1]}」の検索結果がない (${w})`); };
const page = (id, w) => s.pages.some(p => p.id === id) || bad.push(`行き先 ${id} がない (${w})`), img = (src, w) => existsSync(new URL(src, dir)) || bad.push(`画像 ${src} がない (${w})`);
for (const [id, x] of Object.entries(s.sites)) x.nav.forEach(n => page(n[0], id));
for (const p of s.pages) {
  if (!s.sites[p.site]) bad.push(`サイト ${p.site} がない (${p.id})`);
  if (p.lost) text(p.lost.caption, p.id); p.links?.forEach(t => text(t, p.id)); p.crumb?.forEach(c => page(c, p.id));
  p.cards?.forEach(c => { img(c.src, p.id); if (c.to) page(c.to, p.id); }); p.news?.forEach(n => n[2] && page(n[2], p.id));
  if (p.hero) img(p.hero.src, p.id); if (p.cover) img(p.cover.src, p.id); if (p.posts && p.posts.length !== p.body.length - 1) bad.push(`書き込みの数が合わない (${p.id})`);
}
for (const e of s.endings) for (const k of e.part ? ["full", "part"] : ["full"]) if (!e[k]?.mails?.length || !e[k].at) bad.push(`${e.id} の ${k} に、届くメールか日時がない`);
for (const x of [...s.files, ...s.pages, ...s.mails]) { const w = x.path ?? x.id; x.body.forEach(t => text(t.text ?? t, w, x.needs)); for (const k of ["dateClue", "byClue", "addrClue"]) if (x[k]) put(x[k], w, x.needs); if (x.photo) { if (!existsSync(new URL(x.photo.src, dir))) bad.push(`画像 ${x.photo.src} がない`); (x.photo.spots ?? []).forEach(p => put(p.clue, w)); } }
s.history.forEach(t => text(t, "履歴"));
for (const c in s.clues) if (!places[c]) bad.push(`手がかり ${c} の置き場所がない`);
for (const i of s.insights) i.any.flat(2).forEach(c => known(c) || bad.push(`${i.id} の材料 ${c} がない`));
for (const p of s.people) { [...p.asks, ...p.knows].flatMap(a => [a.needs, a.until]).flat().filter(Boolean).concat(Object.keys(p.reactions), p.hideUntil ?? []).forEach(n => known(n) || bad.push(`${p.id} の条件 ${n} がない`)); for (const i of ins) if (!p.reactions[i]) bad.push(`${p.id} に ${i} への反応がない`); }
if (s.truth) { if (s.truth.photo) img(s.truth.photo.src, "全容"); known(s.truth.needs) || bad.push(`全容の条件 ${s.truth.needs} がない`); for (const e of s.endings) for (const k of ["part", "full"]) if (e[k] && !s.truth.yours[`${e.id}:${k}`]) bad.push(`全容に、結末 ${e.id}:${k} の文がない`); }
for (const e of s.endings) for (const p in e.check ?? {}) if (!s.people.some(x => x.id === p)) bad.push(`${e.id} の相手 ${p} がいない`);
for (const e of s.endings) if (!e.say && s.leave.ending !== e.id) bad.push(`${e.id} を選ぶ言葉がない`);
for (const i of s.insights) if (!i.say?.length) bad.push(`${i.id} を伝える言葉がない`);
for (const p of s.people) for (const k of ["why", "stay", "small", "nod", "again"]) if (!p[k]) bad.push(`${p.id} に ${k} がない`);
for (const e of s.endings) [...e.needs, ...(e.ready ?? []).flat()].forEach(n => known(n) || bad.push(`${e.id} の条件 ${n} がない`));
if (s.apps?.includes("aide")) for (const h of s.aide.hints) { if (!h.steps?.length) bad.push(`ヒント ${h.id} に文がない`); [h.needs, h.until].flat(9).filter(Boolean).forEach(n => known(n) || bad.push(`ヒント ${h.id} の条件 ${n} がない`)); }
const conds = (x, w) => { if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) ["when", "unless", "skip"].includes(k) ? v.forEach(n => known(n) || bad.push(`${w} の条件 ${n} がない`)) : conds(v, w); };
for (const x of [...s.mails, ...s.people]) conds(x, x.id);
for (const p of s.people) if (!p.delay) bad.push(`${p.id} に返事までの時間がない`);
for (const b of s.mails) if ([b.told && [b.told[0], ...b.told.slice(1)], ...(b.toldAny ?? [])].filter(Boolean).some(([w, ...i]) => !s.people.some(p => p.id === w && i.every(x => p.reactions[x])))) bad.push(`${b.id} の told が正しくない`);
const S = L.newState(s); for (let go = true; go;) { go = false; for (const c in places) if (!S.clues.includes(c) && places[c].some(p => p.needs.every(n => L.has(S, n)))) { S.clues.push(c); go = true; } for (const i of s.insights) if (!S.insights.includes(i.id) && L.grounded(i, S)) { S.insights.push(i.id); go = true; } }
for (const i of ins) if (!S.insights.includes(i)) bad.push(`気づき ${i} にたどり着けない`);
for (const c in s.clues) if ((places[c]?.length ?? 0) && !s.insights.some(i => i.any.flat(2).includes(c))) console.log("補足: どの気づきにも使わない手がかり", c);
console.log(bad.length ? bad.join("\n") : `問題なし（手がかり${Object.keys(s.clues).length}、気づき${ins.size}、結末${s.endings.reduce((n, e) => n + 1 + !!e.part, 0)}）`); process.exit(bad.length ? 1 : 0);
