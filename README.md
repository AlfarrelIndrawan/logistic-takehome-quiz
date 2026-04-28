# Technical Test - Node.js + Fastify + Knex + MySQL

Repository ini berisi solusi untuk 3 soal technical test menggunakan:

- Node.js v24.13.0
- Fastify
- Knex
- MySQL 8.0.45-0ubuntu0.22.04.1

---

## Project Structure

```text
main/
├── app.js
└── server.js

config/
├── db.js
└── env.js

migrations/
seeders/

soal1/
soal2/
soal3/

functions/

.env
.env.example
knexfile.js
package.json
README.md
```

## Requirements
Node.js v24.13.0
MySQL 8.0.45-0ubuntu0.22.04.1
Setup
1. Clone Repository
```
git clone <repository-url>
cd <repository-folder>
```
2. Copy Environment File
```
cp .env.example .env
```
3. Configure .env

Contoh isi:
```
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=logisly
DB_NAME_TEST=logisly_test
DB_USER=logisly
DB_PASSWORD=P@ssw0rd
```

Pastikan database technical_test dan technical_test_test sudah dibuat di MySQL.

4. Install Dependencies
```
npm install
```
5. Run Migration
```
npx knex migrate:latest
```
Migration ini akan membuat tabel:
```
trucks
location_history
```
6. Run Seeder
```
npx knex seed:run
```
Seeder digunakan untuk insert dummy data pada soal 2.

7. Run Application
npm run dev

Server akan berjalan di:
```
http://127.0.0.1:3000
```
8. Run Testing
```
npm test
```

## Available Scripts
```
{
  "dev": "nodemon main/server.js",
  "start": "node main/server.js",
  "test": "jest --runInBand"
}
```

## Notes
- main/app.js digunakan untuk register routes
- main/server.js digunakan untuk menjalankan server
- Testing API menggunakan fastify.inject()
- Database menggunakan Knex + mysql2
- Jest test menggunakan db.destroy() agar koneksi MySQL tertutup dengan benar

## Endpoint Summary
### Soal 1 — WhatsApp Message Parser
1. POST ```/api/soal1```

Mengubah raw WhatsApp message menjadi structured JSON.

### Soal 2 — Truck Location APIs
1. GET ```/api/soal2/truck-id/:licensePlate```

Get truck_id berdasarkan license plate number.

2. GET ```/api/soal2/latest-location/:truckId```

Get lokasi terbaru truck berdasarkan truck_id.

3. POST ```/api/soal2/trucks-in-radius```

Input latitude + longitude untuk mencari jumlah truck dalam radius tertentu.

### Soal 3 — TOP Calculation
1. POST ```/api/soal3/calculate-top```

Menghitung final TOP berdasarkan:
- baseline TOP
- POD late days
- ePOD late days
Dengan max cap sesuai requirement.

## License

For technical test purposes only.