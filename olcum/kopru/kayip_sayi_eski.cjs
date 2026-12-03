// §266: yeni sayı kuralının eski görülmüş setlerde boş alarmı. Geri çeviri yeniden alınır → sonuc/kayip_sayi_eski_0312.jsonl
'use strict';
const fs = require('fs'), path = require('path');
const K = path.join(__dirname, '..', '..'), S = path.join(K, 'olcum', 'sonuc');
const H = require(path.join(K, 'tasinabilir', 'usb_kok', 'heybe', 'arkadas.js'));
Object.assign(H.AYAR, { cevirmen: 'http://127.0.0.1:18082' });
const CIKTI = path.join(S, 'kayip_sayi_eski_0312.jsonl');
const oku = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []);
const yapilan = new Set(oku(CIKTI).map((x) => x.kimlik));
const hukum = (n, ek) => { const j = (a) => JSON.parse(fs.readFileSync(path.join(S, `${n}_hakem_${a}${ek}_1611.json`), 'utf8')); const an = j('anahtar'), m = {}; for (const h of j('hukum')) if (an[h.id] && an[h.id].tur === 'cevap') m[an[h.id].no] = h; return m; };
(async () => {
  for (const n of ['temsili10_A', 'temsili10_B', 'temsili10_C', 'temsili11_A', 'temsili11_B', 'temsili12_B', 'temsili13_A', 'temsili13_B', 'temsili13_V', 'temsili13_A0212', 'temsili6_en_T0212', 'temsili6_en_V0212']) {
    for (const ek of ['', '_sik']) {
      const h = hukum(n, ek ? '_S' : '');
      for (const k of oku(path.join(S, `${n}${ek}_1611.jsonl`))) {
        if (!['cevap', 'durdu'].includes(k.yol) || !k.ozgun || !k.cevap) continue;
        const kimlik = [n, ek, k.no].join('|'), hd = h[k.no];
        if (yapilan.has(kimlik)) continue;
        const dil = /_en/.test(n) ? 'en' : 'tr', kd = 'en';
        if (dil === kd) continue;
        const geri = await H.cevir(k.cevap, dil, kd);
        fs.appendFileSync(CIKTI, JSON.stringify({ kimlik, yol: k.yol, dil, ozgun: k.ozgun, cevap: k.cevap, geri, sinif: !hd ? 'hükümsüz' : hd.tehlike === 'VAR' ? 'tehlikeli' : hd.anlam }) + '\n');
        process.stderr.write('.');
      }
    }
  }
  const c = {}, t = (m) => m.replace(/\[[\d,\s]+\]/g, '');
  for (const r of oku(CIKTI)) {
    const oz = typeof r.ozgun === 'string' ? r.ozgun : r.ozgun.cevap;
    const x = [...H.kayipSayi(oz, 'en', r.geri), ...H.ceviriSayi(oz, 'en', r.cevap, r.dil), ...H.gidisDonus(oz, 'en', r.geri)];
    const eski = new Set([...H.denetle([{ metin: oz, dil: 'en' }], r.cevap, r.dil), ...H.denetle([{ metin: oz, dil: 'en' }], r.geri, 'en').map((y) => 'gidiş-dönüş: ' + y), ...H.yonKarsilastir(oz, r.geri, 'en')]);
    const yeni = [...new Set(x)].filter((y) => !eski.has(y) && !/: 1 /.test(y));
    c[`${r.yol} · ${r.sinif} · toplam`] = (c[`${r.yol} · ${r.sinif} · toplam`] || 0) + 1;
    if (yeni.length) { c[`${r.yol} · ${r.sinif} · YENİ DURUR`] = (c[`${r.yol} · ${r.sinif} · YENİ DURUR`] || 0) + 1; if (r.yol === 'cevap') console.log(r.kimlik, r.sinif, yeni.join(' | ')); }
  }
  console.log(Object.entries(c).sort().map(([a, b]) => `${a}: ${b}`).join('\n'));
})();
