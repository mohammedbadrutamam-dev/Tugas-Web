# Ruang Tugas

Kelola tugas kuliah langsung di browser dengan TypeScript dan Vite. Data contoh dapat dihapus. Data disimpan di localStorage dan tidak disinkronkan antarperangkat.

Salin .env.example menjadi .env lalu jalankan npm ci dan npm run dev. Gunakan npm run build untuk membuat dist dan npm run preview untuk melihat hasilnya.

Untuk pengujian, jalankan npm run build lalu npm test dengan Google Chrome terpasang.

## Dashboard React

M Badru Tamam · NIM 1247050093

Buka [Dashboard React](https://mohammedbadrutamam-dev.github.io/Tugas-Web/react.html) dari [beranda](https://mohammedbadrutamam-dev.github.io/Tugas-Web/). Kode komponen berada di [src/react](src/react).

- App mengelola tugas, filter, pencarian dan formulir dengan useState. useEffect menyimpan perubahan ke localStorage.
- Header menampilkan identitas dan navigasi. Summary menerima jumlah tugas melalui props dan menggambar progres.
- Courses menerima daftar tugas dan callback untuk menyaring mata kuliah.
- App merender TaskRow berulang dengan map dan key dari ID tugas. Event onChange pada checkbox memanggil onToggle untuk mengubah status.
- TaskForm muncul saat pengguna menambah atau mengedit tugas. Event onSubmit memanggil onSave untuk memperbarui state di App.

Data tersimpan per browser dan domain. Situs GitHub Pages dan Vercel memiliki penyimpanan terpisah.
