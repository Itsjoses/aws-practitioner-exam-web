# AWS Cloud Practitioner Practice Exams

Web app buat latihan soal AWS Certified Cloud Practitioner (CLF-C02). Dibuat pakai Next.js, tanpa database dan tanpa environment variable.

## Fitur

- **Practice Exam:** 23 exam, total 1.142 soal. Ada practice mode (cek jawaban per soal) dan exam mode (jawaban kelihatan setelah selesai).
- **Latihan per Domain:** soal acak dari salah satu dari 4 domain CLF-C02, jumlah soalnya bisa dipilih.
- **Topik Baru C02:** 45 soal tambahan tentang AI/ML, generative AI, sustainability, dan layanan baru.
- **Mock Exam:** 65 soal acak dengan waktu 90 menit, proporsinya mengikuti bobot domain ujian.
- **Flag dan review:** tandai soal yang ragu, lalu cek lagi di halaman hasil.

Skor terbaik disimpan di `localStorage` browser, jadi nggak ikut pindah ke browser atau device lain.

## Cara menjalankan

Butuh Node.js 20 atau lebih baru dan npm.

```bash
git clone https://github.com/Itsjoses/aws-practitioner-exam-web.git
cd aws-practitioner-exam-web
npm install
npm run dev
```

Buka http://localhost:3000. Kalau port 3000 sudah dipakai, pilih port lain:

```bash
npm run dev -- -p 3005
```

Untuk berhenti, tekan `Ctrl+C`.

## Struktur folder

| Path | Isi |
|---|---|
| `src/app/` | Halaman: home, exam, domains, c02-topics, mock |
| `src/components/` | Komponen quiz, daftar exam, latihan domain, dan mock exam |
| `src/lib.ts` | Tipe data, skor, dan pengelompokan soal per domain |
| `data/` | Bank soal dalam format JSON |
| `scripts/` | Script pembuat file di `data/` |

## Memperbarui soal

```bash
# data/exams.json, dari folder berisi pe-1.md sampai pe-23.md
npm run parse -- <folder-sumber>

# data/extra.json, dari soal di scripts/extra-questions.mjs
node scripts/extra-questions.mjs
```

Domain tiap soal di `exams.json` ditentukan otomatis pakai kata kunci (`scripts/domains.mjs`), jadi mungkin ada beberapa yang kurang tepat.

## Sumber soal

Soal practice exam berasal dari [kananinirav/AWS-Certified-Cloud-Practitioner-Notes](https://github.com/kananinirav/AWS-Certified-Cloud-Practitioner-Notes). Soal Topik Baru C02 dibuat sendiri.

Project ini tidak berafiliasi dengan Amazon.
