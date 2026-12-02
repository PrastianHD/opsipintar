# OpsiPintar

Katalog produk yang dikurasi untuk pembaca OpsiPintar. Halaman depan menampilkan rekomendasi, harga referensi, dan tautan ke Shopee. Detail produk juga menampilkan TikTok Shop, marketplace lain, atau ulasan sesuai data produk.

## Lihat demo lokal

Gunakan Node.js 20.9+ dan jalankan dari folder proyek.

```bash
npm ci
```

Salin `.env.example` menjadi `.env.local`, set `OPSI_DEMO=1`, lalu jalankan `npm run dev`. Buka [localhost:3000](http://localhost:3000). Harga dan foto produk di demo bersifat ilustratif. Tombol Shopee di demo membuka pencarian.

## Hubungkan katalog dan admin

1. Set `OPSI_DEMO=0` dan isi `NEXT_PUBLIC_SUPABASE_URL` serta `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`.
2. Jalankan ulang server. Buka `/` untuk katalog dan `/admin/login` untuk masuk sebagai admin Supabase.
3. Untuk proyek yang sudah berjalan, gunakan database dan akun admin yang sama. Nama kategori lama seperti `Opsi Gadget` tetap masuk ke filter `Gadget`. Untuk basis data baru, lihat `scripts/001_create_products.sql` dan catatan kolom tambahan di `lib/types.ts`. Siapkan bucket `product-images` dan kebijakan Supabase untuk proses unggah dan admin.
4. Isi pengaturan webhook n8n dan layanan gambar hanya jika fitur tersebut digunakan. Nama variabel ada di `.env.example`.

`npm run build` menghasilkan build produksi. Setelah itu, jalankan `npm start`.

## Identitas OpsiPintar

Aset web ada di `public/brand` dan foto editorial di `public/editorial`. Manrope dipakai untuk judul dan Inter untuk teks antarmuka. Lisensi keduanya tersedia di `public/fonts`.
