#!/bin/sh
# §271 (16.12.2026, Ercan): eski düzendeki Heybe diskini (her şey kökte) tek klasöre taşır → <disk>/Heybe/…
# İsteğe bağlı ikinci iş: diskin adını değiştirir (Ercan: CLE). Kopyalamaz, silmez: aynı disk içinde yalnız ad değişir (mv).
# Kullanım: DISK=/Volumes/HEYBE sh tasinabilir/bellek_tasi.sh [yeni_ad]
# exFAT/APFS büyük-küçük harf ayırmaz: kökte zaten "heybe/" (sayfa klasörü) var, "Heybe" ile aynı ad sayılır →
# önce geçici bir klasöre taşınır, sonra o klasörün adı "Heybe" yapılır.
D=${DISK:?DISK=/Volumes/<ad> ile hangi disk olduğunu söyle}
D=${D%/}
AD=${1:-}
G=$D/Heybe_tasiniyor
[ -d "$D" ] || { echo "disk yok: $D"; exit 2; }
diskutil info "$D" | grep -q "Device Location:.*External" || { echo "dış disk değil, durdum: $D"; exit 3; }
pgrep -f "$D/" >/dev/null && { echo "bu diskten çalışan bir program var; önce Heybe'yi kapat"; exit 4; }
if [ -e "$G" ]; then echo "yarım kalmış taşıma var: $G — elle bak"; exit 5; fi
if [ -f "$D/Heybe/heybe/surum.json" ]; then
  echo "zaten yeni düzende: $D/Heybe"
else
  [ -f "$D/heybe/surum.json" ] || { echo "kökte Heybe yok (heybe/surum.json bulunamadı): $D"; exit 6; }
  mkdir "$G" || exit 7
  # kökteki her şey; macOS'un disk klasörleri (.Spotlight-V100, .fseventsd, .Trashes, .TemporaryItems), ._ eşleri
  # ve diskin dizinlenmemesini söyleyen .metadata_never_index kökte kalır
  for f in "$D"/* "$D"/.[!.]*; do
    [ -e "$f" ] || continue
    b=$(basename "$f")
    case "$b" in
      Heybe_tasiniyor|.Spotlight-V100|.fseventsd|.Trashes|.TemporaryItems|.DocumentRevisions-V100|.metadata_never_index|._*) continue ;;
    esac
    mv "$f" "$G/" || { echo "TAŞIMA HATASI: $b (taşınanlar $G içinde)"; exit 8; }
  done
  mv "$G" "$D/Heybe" || { echo "ad verilemedi: $G → $D/Heybe"; exit 9; }
  dot_clean -m "$D" 2>/dev/null; find "$D" -maxdepth 1 -name '._*' -delete 2>/dev/null
  [ -f "$D/Heybe/heybe/surum.json" ] || { echo "taşıma sonrası denetim tutmadı"; exit 10; }
  echo "taşındı: $D/Heybe ($(ls "$D/Heybe" | wc -l | tr -d ' ') öğe)"
fi
if [ -n "$AD" ]; then
  diskutil rename "$D" "$AD" || { echo "disk adı değiştirilemedi"; exit 11; }
  D=/Volumes/$AD
  echo "disk adı: $AD"
fi
echo "kökte:"; ls -A "$D"
