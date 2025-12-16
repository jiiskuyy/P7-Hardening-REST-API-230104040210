cat <<EOF > README.md
# Laporan Praktikum 7 - Hardening RESTful API

## Identitas Mahasiswa
- **Nama:** Muhammad Hifzi
- **NIM:** 230104040210
- **Kelas:** TI23 A
- **Mata Kuliah:** Web Service Engineering

## Deskripsi Project
Project ini adalah pengembangan dari Web Service sebelumnya dengan fokus pada **Hardening** (penguatan keamanan) dan **Observability**. API ini mengelola resource **Books** dan telah ditingkatkan keamanannya agar siap untuk standar production.

## Fitur Utama (Hardening & Monitoring)
Project ini mengimplementasikan library berikut:
1. **Helmet:** Mengamankan HTTP Headers untuk mencegah serangan umum.
2. **Express Rate Limit:** Membatasi jumlah request (Limit: 100 request / 15 menit) untuk mencegah Brute-Force/DDoS.
3. **CORS:** Mengatur izin akses resource dari domain lain.
4. **Morgan:** Logging otomatis setiap request yang masuk ke terminal.
5. **Dotenv:** Manajemen konfigurasi environment variable yang aman.
6. **Global Error Handler:** Menangkap error server (500) dan 404 secara terpusat.

## Struktur Folder (Modular)
Project menggunakan struktur \`src/\` agar lebih rapi:
\`\`\`text
src/
├── app.js               # Entry point & Konfigurasi Middleware
├── data/
│   └── books.data.js    # Data dummy Books (Title, Author, Year)
├── controllers/
│   └── books.controller.js
├── routes/
│   └── books.routes.js
└── middlewares/
    └── errorHandler.js  # Centralized Error Handling
\`\`\`

## Dokumentasi Endpoint
Berikut adalah endpoint yang tersedia dan telah diuji di Postman:

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| **GET** | \`/api/health\` | Monitoring status uptime server |
| **GET** | \`/api/info\` | Metadata informasi service |
| **GET** | \`/api/books\` | Menampilkan semua buku |
| **GET** | \`/api/books/:id\` | Menampilkan detail 1 buku |
| **POST** | \`/api/books\` | Menambah buku baru (Body: title, author, year) |
| **PUT** | \`/api/books/:id\` | Update data buku |
| **DELETE** | \`/api/books/:id\` | Menghapus buku |

## Cara Menjalankan Project
1. **Install Dependencies:**
   \`\`\`bash
   npm install
   \`\`\`
2. **Setup Environment:**
   Buat file \`.env\` di root folder:
   \`\`\`env
   PORT=3000
   NODE_ENV=development
   RATE_LIMIT_WINDOW=15
   RATE_LIMIT_MAX=100
   \`\`\`
3. **Jalankan Server:**
   \`\`\`bash
   node src/app.js
   \`\`\`

---
*Dibuat sebagai tugas Praktikum Web Service Engineering 2025.*
EOF
