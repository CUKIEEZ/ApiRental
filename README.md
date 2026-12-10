# API Rental Kendaraan

REST API (Node.js + Express + MySQL) untuk database `db_rental_kendaraan`.

## Menjalankan
1. Nyalakan MySQL di XAMPP dan impor `db_rental_kendaraan.sql` lewat phpMyAdmin.
2. `npm install`
3. `npm start`  -> http://localhost:3000

## Endpoint
| Resource | GET (semua) | GET (satu) | POST | PUT | DELETE |
|---|---|---|---|---|---|
| Kendaraan | /api/kendaraan | /api/kendaraan/:id | /api/kendaraan | /api/kendaraan/:id | /api/kendaraan/:id |
| Pelanggan | /api/pelanggan | /api/pelanggan/:id | /api/pelanggan | /api/pelanggan/:id | /api/pelanggan/:id |
| Sewa | /api/sewa | /api/sewa/:id | /api/sewa | /api/sewa/:id | /api/sewa/:id |
| Pembayaran | /api/pembayaran | /api/pembayaran/:id | /api/pembayaran | /api/pembayaran/:id | /api/pembayaran/:id |

## Pengujian
Impor `ApiRental.postman_collection.json` ke Postman.
