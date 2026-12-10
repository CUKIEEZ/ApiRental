// Koneksi ke MySQL (XAMPP)
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',               // default XAMPP kosong
  database: 'db_rental_kendaraan',
  waitForConnections: true,
  dateStrings: true,          // tanggal tampil apa adanya (YYYY-MM-DD)
  connectionLimit: 10
});

module.exports = pool.promise();
