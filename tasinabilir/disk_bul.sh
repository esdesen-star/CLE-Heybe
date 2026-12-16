# §271 (16.12.2026, Ercan): Heybe diskte TEK KLASÖRDÜR — <disk>/Heybe/… ; diskin adı CLE önerilir ama aranmaz
# ("ad değişebilir": disk içindeki işaretten bulunur). Ortak kural burada yaşar; bellek_*.sh betikleri bunu okur (. disk_bul.sh).
# Sıra: DISK=<bağlama yeri> verilmişse o · yoksa içinde Heybe/heybe/surum.json olan TEK disk · o da yoksa /Volumes/CLE (yeni disk).
# Sonuç: D (disk) ve H (Heybe klasörü = $D/Heybe). Eski düzen (her şey kökte, kökte heybe/surum.json) bulunursa durur:
# önce bellek_tasi.sh. exFAT ve APFS büyük-küçük harf ayırmaz: kökteki eski "heybe/" ile yeni "Heybe/" AYNI ad sayılır.
heybe_disk_bul() {
  if [ -n "${DISK:-}" ]; then
    D=${DISK%/}
  else
    D=; n=0
    for v in /Volumes/*; do
      [ -f "$v/Heybe/heybe/surum.json" ] || continue
      n=$((n + 1)); [ -z "$D" ] && D=$v
    done
    if [ "$n" -gt 1 ]; then
      echo "Birden çok Heybe diski takılı; hangisi olduğunu DISK=/Volumes/<ad> ile söyle:"
      for v in /Volumes/*; do [ -f "$v/Heybe/heybe/surum.json" ] && echo "  $v"; done
      return 9
    fi
    [ -n "$D" ] || D=/Volumes/CLE
  fi
  H=$D/Heybe
  if [ -f "$D/heybe/surum.json" ] && [ ! -f "$H/heybe/surum.json" ]; then
    echo "$D eski düzende (her şey kökte). Önce: DISK=$D sh tasinabilir/bellek_tasi.sh"
    return 8
  fi
  return 0
}
