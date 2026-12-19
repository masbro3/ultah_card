# DESIGN.md

## Konsep
Meja scrapbook untuk satu penerima. Tiga layar: sampul (huruf tempel HAPPY BIRTHDAY), pilih surat (tiga kartu bertape), baca surat (kertas bergaris). Tanpa foto, hanya ucapan dan bunga.

## Dial
ENERGY 3 / RHYTHM 2 / MOTION 3. Hidup lewat interaksi: huruf tempel bisa diketuk dan berganti gaya, kartu terangkat saat disentuh, kursor menggeser judul sedikit, bunga tumbuh saat surat dibuka, konfeti kertas sekali saat dibuka dan sekali saat semua surat selesai dibaca.

## Warna
- `--desk #8e2d43` kain merah (latar). Teks di atasnya `--cream #fff4e6` (sekitar 8:1).
- `--paper #f6ecd9` kertas, `--ink #4a2530` teks utama, `--soft #7a4652` teks kecil, `--rose #973044` sapaan dan penutup. Semua teks kecil lolos 4.5:1.
- Sage hanya untuk batang bunga. Huruf tempel memakai 6 pasang latar/tinta, tiap pasang dicek kontrasnya.

## Tipografi
Huruf tempel: Abril Fatface, Playfair Display, Rozha One, Special Elite (sengaja campur, itu gayanya). Dancing Script untuk tulisan tangan. DM Serif Display untuk judul surat. Quicksand untuk isi.

## Aturan anti-slop yang dijaga
Tidak ada orb/gradien pastel, dot grid, eyebrow uppercase kecil, pill hint, glow, atau blur. Tidak ada animasi loop: semua gerak sekali jalan atau dipicu interaksi. Shadow hanya untuk kertas (elevasi). Tekstur kain dan lipatan statis. Fokus 3px, tombol minimal 44px, reduced-motion mematikan animasi, header/main/footer jelas.
