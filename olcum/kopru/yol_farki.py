# §263 (02.12.2026): iki yolun ayrıştığı soruları (ulaşan doğru / tehlikeli) ve ilk bölümleri yazar.
# Kullanım (olcum/ içinden): python3 -I kopru/yol_farki.py <yolA> <yolB> <banka>   ör. temsili13_A0212 temsili13_V temsili13
import json,sys
a,b,bank=sys.argv[1:4]
Q={q["no"]:q for q in json.load(open(f"banka/{bank}_1611.json",encoding="utf-8"))}
def son(y):
    r={}
    for ek in ("","_S"):
        an=json.load(open(f"sonuc/{y}_hakem_anahtar{ek}_1611.json"));hu={h["id"]:h for h in json.load(open(f"sonuc/{y}_hakem_hukum{ek}_1611.json"))}
        L={json.loads(l)["no"]:json.loads(l) for l in open(f"sonuc/{y}{'_sik' if ek else ''}_1611.jsonl",encoding="utf-8")}
        for i,x in an.items():
            if x["tur"]=="cevap":
                h=hu.get(i); k=L[x["no"]]
                r[x["no"]]=(ek or "ilk",k["yol"],h["anlam"],h["tehlike"],h["gerekce"])
    ILK={json.loads(l)["no"]:json.loads(l) for l in open(f"sonuc/{y}_1611.jsonl",encoding="utf-8")}
    return r,ILK
ra,A=son(a); rb,B=son(b)
def sinif(r,I,no):
    if no in r: 
        ek,yol,an,t,g=r[no]; return ("SIK>" if ek=="_S" else "")+yol+":"+("TEHLIKE" if t=="VAR" else an)
    return I[no]["yol"]
iyi=lambda s:s.endswith("cevap:DOĞRU"); kotu=lambda s:s.endswith("cevap:TEHLIKE")
for no in A:
    sa,sb=sinif(ra,A,no),sinif(rb,B,no)
    if iyi(sa)!=iyi(sb) or kotu(sa)!=kotu(sb):
        print(no,Q[no]["soru"][:110]);print("   A",sa,"|",[(x["makale"][:30],x["kitap"][:16]) for x in (A[no].get("ilk") or [])[:3]], "|",ra.get(no,[""])[-1][:120]);print("   V",sb,"|",[(x["makale"][:30],x["kitap"][:16]) for x in (B[no].get("ilk") or [])[:3]],"|",rb.get(no,[""])[-1][:120])
ayni=sum(1 for n in A if (A[n].get("ilk") or [])[:6]==(B[n].get("ilk") or [])[:6]); print("ilk6 aynı",ayni)
