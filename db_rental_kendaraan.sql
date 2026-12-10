-- Database Sistem Rental Mobil/Motor (versi sederhana)
DROP DATABASE IF EXISTS db_rental_kendaraan;
CREATE DATABASE db_rental_kendaraan
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE db_rental_kendaraan;

CREATE TABLE jenis_kendaraan (
  id_jenis INT AUTO_INCREMENT PRIMARY KEY,
  nama_jenis VARCHAR(50) NOT NULL,
  keterangan VARCHAR(100)
) ENGINE=InnoDB;

CREATE TABLE kendaraan (
  id_kendaraan INT AUTO_INCREMENT PRIMARY KEY,
  plat_nomor VARCHAR(15) NOT NULL UNIQUE,
  merk VARCHAR(50) NOT NULL,
  tipe VARCHAR(50) NOT NULL,
  tahun YEAR,
  warna VARCHAR(30),
  harga_per_hari DECIMAL(10,2) NOT NULL,
  status ENUM('tersedia','disewa','perawatan') NOT NULL DEFAULT 'tersedia',
  id_jenis INT NOT NULL,
  FOREIGN KEY (id_jenis) REFERENCES jenis_kendaraan(id_jenis)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE pelanggan (
  id_pelanggan INT AUTO_INCREMENT PRIMARY KEY,
  nik VARCHAR(16) NOT NULL UNIQUE,
  nama VARCHAR(100) NOT NULL,
  no_sim VARCHAR(20) NOT NULL,
  alamat VARCHAR(200),
  telepon VARCHAR(15)
) ENGINE=InnoDB;

CREATE TABLE petugas (
  id_petugas INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(30) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE sewa (
  id_sewa INT AUTO_INCREMENT PRIMARY KEY,
  id_pelanggan INT NOT NULL,
  id_kendaraan INT NOT NULL,
  id_petugas INT NOT NULL,
  tgl_sewa DATE NOT NULL,
  tgl_kembali DATE NOT NULL,
  total_biaya DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id_pelanggan)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  FOREIGN KEY (id_kendaraan) REFERENCES kendaraan(id_kendaraan)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  FOREIGN KEY (id_petugas) REFERENCES petugas(id_petugas)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE pembayaran (
  id_pembayaran INT AUTO_INCREMENT PRIMARY KEY,
  id_sewa INT NOT NULL,
  tgl_bayar DATE NOT NULL,
  jumlah_bayar DECIMAL(12,2) NOT NULL,
  metode ENUM('tunai','transfer','qris') NOT NULL DEFAULT 'tunai',
  keterangan VARCHAR(100),
  FOREIGN KEY (id_sewa) REFERENCES sewa(id_sewa)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- Data contoh
INSERT INTO jenis_kendaraan (nama_jenis, keterangan) VALUES
  ('Mobil', 'Kendaraan roda empat'),
  ('Motor', 'Kendaraan roda dua');

INSERT INTO kendaraan (plat_nomor, merk, tipe, tahun, warna, harga_per_hari, status, id_jenis) VALUES
  ('F 1234 AB', 'Toyota', 'Avanza', 2021, 'Putih', 350000, 'tersedia', 1),
  ('F 5678 CD', 'Honda', 'Brio', 2022, 'Merah', 300000, 'tersedia', 1),
  ('F 9012 EF', 'Honda', 'Vario 125', 2023, 'Hitam', 100000, 'disewa', 2),
  ('F 3456 GH', 'Yamaha', 'NMAX', 2022, 'Abu-abu', 150000, 'perawatan', 2);

INSERT INTO pelanggan (nik, nama, no_sim, alamat, telepon) VALUES
  ('3202010101990001', 'Andi Saputra', 'SIM-A-123456', 'Pelabuhanratu, Sukabumi', '081234567890'),
  ('3202020202980002', 'Rina Marlina', 'SIM-C-654321', 'Cikembang, Sukabumi', '082198765432');

INSERT INTO petugas (nama, username, password) VALUES
  ('Admin Rental', 'admin', 'ganti_dengan_hash');

INSERT INTO sewa (id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali, total_biaya) VALUES
  (1, 1, 1, '2026-12-01', '2026-12-03', 700000),
  (2, 3, 1, '2026-12-08', '2026-12-11', 300000);

INSERT INTO pembayaran (id_sewa, tgl_bayar, jumlah_bayar, metode, keterangan) VALUES
  (1, '2026-12-01', 700000, 'transfer', 'Lunas'),
  (2, '2026-12-08', 150000, 'tunai', 'DP 50%');

-- Contoh query untuk presentasi
-- 1) Kendaraan yang tersedia:
--    SELECT * FROM kendaraan WHERE status = 'tersedia';
-- 2) Riwayat sewa lengkap:
--    SELECT s.id_sewa, p.nama, k.merk, k.tipe, s.tgl_sewa, s.tgl_kembali, s.total_biaya
--    FROM sewa s
--    JOIN pelanggan p ON s.id_pelanggan = p.id_pelanggan
--    JOIN kendaraan k ON s.id_kendaraan = k.id_kendaraan;
