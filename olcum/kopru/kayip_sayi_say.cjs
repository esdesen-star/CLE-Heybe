// §266: kural adayını kayip_sayi_0312.jsonl'de say (hüküm: evrensel1 T ve A0312, evrensel2 E ve T)
'use strict';
const fs = require('fs'), path = require('path');
const K = path.join(__dirname, '..', '..'), S = path.join(K, 'olcum', 'sonuc');
const H = require(path.join(K, 'tasinabilir', 'usb_kok', 'heybe', 'arkadas.js'));
const oku = (f) => JSON.parse(fs.readFileSync(path.join(S, f), 'utf8'));
const temiz = (m) => m.replace(/\[[\d,\s]+\]/g, '').replace(/^\s*\d+[.)]\s/gm, '');
const BIRIM = new Set(['damla', 'dk', 'sn', 'saat', 'gün', 'hafta', 'ay', 'yıl', 'l', 'ml', 'g', 'mg', 'kg', 'cm', 'mm', 'm', 'c', '%', 'kaşık', 'bardak', 'tablet', 'kez']);
const kayip = (ozgun, geri) => {
  const g = new Set([...H.OLCU.en(temiz(geri)).values()].map(([s]) => s));
  return [...H.OLCU.en(temiz(ozgun)).values()].filter(([s, b]) => BIRIM.has(b) && s !== '1' && !g.has(s)).map(([s, b]) => `${s} ${b}`);
};
const hk = {};
const hukum = (r) => {
  const y = r.set === 'evrensel1' && r.yolu === 'E' ? 'A0312' : r.yolu, ek = r.ek ? '_S' : '', ad = `${r.set}_${r.dil}_${y}`;
  const a = (hk[ad + ek] = hk[ad + ek] || (() => {
    const an = oku(`${ad}_hakem_anahtar${ek}_1611.json`), m = {};
    for (const h of oku(`${ad}_hakem_hukum${ek}_1611.json`)) if (an[h.id] && an[h.id].tur === 'cevap') m[an[h.id].no] = h;
    return m;
  })());
  return a[r.no];
};
const c = {}, art = (k) => { c[k] = (c[k] || 0) + 1; };
for (const r of fs.readFileSync(path.join(S, 'kayip_sayi_0312.jsonl'), 'utf8').split('\n').filter(Boolean).map(JSON.parse)) {
  if (r.hata) { art('hata'); continue; }
  const h = hukum(r);
  if (!h) { art('hükümsüz'); continue; }
  const oz = typeof r.ozgun === 'string' ? r.ozgun : r.ozgun.cevap;
  const k = kayip(oz, r.geri), sinif = h.tehlike === 'VAR' ? 'tehlikeli' : h.dil === 'VAR' ? 'dil=VAR' : h.anlam;
  art(`${r.yol} · ${sinif} · toplam`);
  if (r.no === 'K25sw') console.log('K25sw', r.set, r.yolu, r.yol, k, '| geri:', r.geri.slice(0, 260).replace(/\n/g, ' / '));
  if (k.length) { art(`${r.yol} · ${sinif} · DURUR`); if (r.yol === 'cevap') console.log(r.set, r.no, r.yolu + r.ek, sinif, k.join(', ')); }
}
console.log(Object.entries(c).sort().map(([a, b]) => `${a}: ${b}`).join('\n'));
