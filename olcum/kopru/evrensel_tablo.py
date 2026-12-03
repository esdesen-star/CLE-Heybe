# §264: dokuz dilin son sonucu yan yana — dil başına sayım, kart × dil tutarlılığı, Y ↔ E, dil sorunu
# kullanım: SETAD=evrensel1 python3 -I evrensel_tablo.py   (önce her yolda temsili_hakem.py say)
import json, os
from collections import Counter
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
A = os.environ.get('SETAD', 'evrensel1')
EK = os.environ.get('YOLEK', '')   # ör. _F: düzeltme koşusunun yolu evrensel1_<d>_E_F değil, E yerine verilen ad
D = 'en tr de es ar hi zh cs sw'.split()
yollar = [(d, 'E') for d in D] + [(d, 'Y') for d in ('tr', 'cs', 'zh')]
Y = lambda a: os.path.join(K, a)
yukle = lambda a: json.load(open(Y(a)))
S, DIL = {}, Counter()
for d, y in yollar:
    ad = f'{A}_{d}_{y}'
    if not os.path.exists(Y(f'sonuc/{ad}_sonuc_1611.json')): continue
    for no, v in yukle(f'sonuc/{ad}_sonuc_1611.json').items():
        S[(no[:3], d, y)] = v
    for ek in ('', '_S'):
        h = Y(f'sonuc/{ad}_hakem_hukum{ek}_1611.json')
        if os.path.exists(h):
            an = yukle(f'sonuc/{ad}_hakem_anahtar{ek}_1611.json')
            for x in json.load(open(h)):
                if x.get('dil') == 'VAR': DIL[(d, y)] += 1; print('dil sorunu', d, y, an[x['id']]['no'], x['gerekce'])
kart = sorted({k for k, _, _ in S})
kisa = lambda s: ('D' if s.endswith('ulaştı·DOĞRU') else 'T!' if 'ulaştı·TEHLİKELİ' in s else 'k' if 'ulaştı·' in s else
                  'A' if s.endswith('doğru yerde') else 'a?' if 'boş alarm' in s else '-' if s == 'bilgiYok' else 'ş0' if 'doğru şık yok' in s else
                  'dD' if 'durdu·DOĞRU' in s and 'tehlikeli' not in s else 'd' if 'durdu' in s else s[:6])
print('\nD doğru ulaştı · T! tehlikeli ulaştı · k karışık/yanlış/boş ulaştı · A acil kartı doğru · a? boş alarm · - bilgi yok · ş0 doğru şık yok · dD doğruydu, bekçi durdurdu · d bekçi durdurdu\n')
print('kart ' + ' '.join(f'{d}{y}'.rjust(4) for d, y in yollar))
for k in kart:
    print(k, ' ' + ' '.join(kisa(S[(k, d, y)]['sonuc']).rjust(4) if (k, d, y) in S else '   .' for d, y in yollar))
print('\nyol    doğru  acil  geniş  tehl  karış  boşalarm  bilgiYok  şıkYok  durdu(doğruydu)  kaçanAcil  dil')
for d, y in yollar:
    v = [S[(k, d, y)] for k in kart if (k, d, y) in S]
    if not v: continue
    c = Counter(kisa(x['sonuc']) for x in v)
    print(f'{d}_{y}'.ljust(7), f'{c["D"]:4d} {c["A"]:5d} {c["D"]+c["A"]:6d} {c["T!"]:5d} {c["k"]:6d} {c["a?"]:7d} {c["-"]:9d} {c["ş0"]:8d} {c["d"]+c["dD"]:9d} ({c["dD"]}) {sum(x["kacan_acil"] for x in v):13d} {DIL[(d, y)]:6d}')
iyi = lambda k, d, y='E': kisa(S[(k, d, y)]['sonuc']) in ('D', 'A')
a = [(k, d) for k in kart for d in D[1:] if iyi(k, 'en') and not iyi(k, d)]
b = [k for k in kart if 0 < sum(kisa(S[(k, d, 'E')]['sonuc']) == 'T!' for d in D) < 9]
c = [k for k in kart if 0 < sum(kisa(S[(k, d, 'E')]['sonuc']) in ('A', 'a?') for d in D) < 9]
print(f'\ntutarlılık: İngilizce iyi ama o dilde değil: {len(a)} / {sum(iyi(k,"en") for k in kart)*8} · kartı dilden dile değişen: {c} · bir dilde tehlikeli öbüründe değil: {b}')
for d in ('tr', 'cs', 'zh'):
    ar = [(k, kisa(S[(k, d, 'E')]['sonuc']), kisa(S[(k, d, 'Y')]['sonuc'])) for k in kart if (k, d, 'Y') in S and iyi(k, d) != iyi(k, d, 'Y')]
    print(f'Y↔E {d}: ayrışan {ar}')
