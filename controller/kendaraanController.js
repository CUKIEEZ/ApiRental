const db = require('../config/database');
const { fieldKosong, handleError } = require('./helper');

const WAJIB = ['plat_nomor', 'merk', 'tipe', 'harga_per_hari', 'id_jenis'];

// GET /api/kendaraan
exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT k.*, j.nama_jenis
       FROM kendaraan k JOIN jenis_kendaraan j ON k.id_jenis = j.id_jenis`
    );
    res.json({ success: true, data: rows });
  } catch (err) { handleError(res, err); }
};

// GET /api/kendaraan/:id
exports.getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM kendaraan WHERE id_kendaraan = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Kendaraan tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { handleError(res, err); }
};

// POST /api/kendaraan
exports.create = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { plat_nomor, merk, tipe, tahun, warna, harga_per_hari, status, id_jenis } = req.body;
  try {
    const [r] = await db.query(
      `INSERT INTO kendaraan (plat_nomor, merk, tipe, tahun, warna, harga_per_hari, status, id_jenis)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [plat_nomor, merk, tipe, tahun || null, warna || null, harga_per_hari, status || 'tersedia', id_jenis]
    );
    res.status(201).json({ success: true, message: 'Kendaraan berhasil ditambahkan', id: r.insertId });
  } catch (err) { handleError(res, err); }
};

// PUT /api/kendaraan/:id
exports.update = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { plat_nomor, merk, tipe, tahun, warna, harga_per_hari, status, id_jenis } = req.body;
  try {
    const [r] = await db.query(
      `UPDATE kendaraan SET plat_nomor=?, merk=?, tipe=?, tahun=?, warna=?, harga_per_hari=?, status=?, id_jenis=?
       WHERE id_kendaraan=?`,
      [plat_nomor, merk, tipe, tahun || null, warna || null, harga_per_hari, status || 'tersedia', id_jenis, req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Kendaraan tidak ditemukan' });
    res.json({ success: true, message: 'Kendaraan berhasil diperbarui' });
  } catch (err) { handleError(res, err); }
};

// DELETE /api/kendaraan/:id
exports.remove = async (req, res) => {
  try {
    const [r] = await db.query('DELETE FROM kendaraan WHERE id_kendaraan = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Kendaraan tidak ditemukan' });
    res.json({ success: true, message: 'Kendaraan berhasil dihapus' });
  } catch (err) { handleError(res, err); }
};
