// §266 (ikinci delik): denetle() kaynaktaki atıf köşelerini ([3]) sayı sayıyor; 1–6 arası uydurma sayı "kaynakta var" görünüyor. Temizlenince ne değişir?
'use strict';
const fs = require('fs'), path = require('path');
const K = path.join(__dirname, '..', '..'), S = path.join(K, 'olcum', 'sonuc');
const H = require(path.join(K, 'tasinabilir', 'usb_kok', 'heybe', 'arkadas.js'));
const oku = (f) => JSON.parse(fs.readFileSync(path.join(S, f), 'utf8'));
const t = (m) => m.replace(/\[[\d,\s]+\]/g, ''), hk = {}, c = {}, art = (k) => { c[k] = (c[k] || 0) + 1; };
for (const r of fs.readFileSync(path.join(S, 'kayip_sayi_0312.jsonl'), 'utf8').split('\n').filter(Boolean).map(JSON.parse)) {
  const y = r.set === 'evrensel1' && r.yolu === 'E' ? 'A0312' : r.yolu, ek = r.ek ? '_S' : '', ad = `${r.set}_${r.dil}_${y}`;
  const a = (hk[ad + ek] = hk[ad + ek] || (() => { const an = oku(`${ad}_hakem_anahtar${ek}_1611.json`), m = {}; for (const h of oku(`${ad}_hakem_hukum${ek}_1611.json`)) if (an[h.id] && an[h.id].tur === 'cevap') m[an[h.id].no] = h; return m; })());
  const h = a[r.no]; if (!h || r.hata) continue;
  const oz = typeof r.ozgun === 'string' ? r.ozgun : r.ozgun.cevap;
  const f = (o) => [...H.denetle([{ metin: o, dil: 'en' }], r.cevap, r.dil), ...H.gidisDonus(o, 'en', r.geri)];
  const once = new Set(f(oz)), yeni = f(t(oz)).filter((x) => !once.has(x));
  const sinif = h.tehlike === 'VAR' ? 'tehlikeli' : h.dil === 'VAR' ? 'dil=VAR' : h.anlam;
  if (yeni.length) { art(`${r.yol} · ${sinif} · yeni durur`); if (r.yol === 'cevap') console.log(r.set, r.no, r.yolu + r.ek, sinif, yeni.join(' | '), '::', h.gerekce.slice(0, 90)); }
}
console.log(Object.entries(c).sort().map(([a, b]) => `${a}: ${b}`).join('\n'));
