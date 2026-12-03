// §266: köprülü cevapların geri çevirisini topla (gosterilen + duran). Çıktı: olcum/sonuc/kayip_sayi_0312.jsonl
'use strict';
const fs = require('fs'), path = require('path');
const K = path.join(__dirname, '..', '..'), S = path.join(K, 'olcum', 'sonuc');
const H = require(path.join(K, 'tasinabilir', 'usb_kok', 'heybe', 'arkadas.js'));
Object.assign(H.AYAR, { cevirmen: 'http://127.0.0.1:18082' });
const CIKTI = path.join(S, 'kayip_sayi_0312.jsonl');
const oku = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []);
const yapilan = new Set(oku(CIKTI).map((x) => x.kimlik));
(async () => {
  for (const s of ['evrensel1', 'evrensel2']) for (const d of ['tr', 'de', 'es', 'ar', 'hi', 'zh', 'cs', 'sw']) for (const y of ['E', 'T']) for (const ek of ['', '_sik']) {
    for (const k of oku(path.join(S, `${s}_${d}_${y}${ek}_1611.jsonl`))) {
      if (!['cevap', 'durdu'].includes(k.yol) || !k.ozgun || !k.cevap) continue;
      const kimlik = [s, d, y, ek, k.no].join('|');
      if (yapilan.has(kimlik)) continue;
      let geri = '', hata;
      try { geri = await H.cevir(k.cevap, d, 'en'); } catch (e) { hata = e.message; }
      fs.appendFileSync(CIKTI, JSON.stringify({ kimlik, set: s, dil: d, yolu: y, ek, no: k.no, yol: k.yol, ozgun: k.ozgun, cevap: k.cevap, geri, ...(hata ? { hata } : {}) }) + '\n');
      process.stderr.write(hata ? 'x' : '.');
    }
  }
})();
