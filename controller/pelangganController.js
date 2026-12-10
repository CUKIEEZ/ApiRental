const db = require('../config/database');
const { fieldKosong, handleError } = require('./helper');

const WAJIB = ['nik', 'nama', 'no_sim'];

// GET /api/pelanggan
exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pelanggan');
    res.json({ success: true, data: rows });
  } catch (err) { handleError(res, err); }
};

// GET /api/pelanggan/:id
exports.getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pelanggan WHERE id_pelanggan = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { handleError(res, err); }
};

// POST /api/pelanggan
exports.create = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { nik, nama, no_sim, alamat, telepon } = req.body;
  try {
    const [r] = await db.query(
      'INSERT INTO pelanggan (nik, nama, no_sim, alamat, telepon) VALUES (?, ?, ?, ?, ?)',
      [nik, nama, no_sim, alamat || null, telepon || null]
    );
    res.status(201).json({ success: true, message: 'Pelanggan berhasil ditambahkan', id: r.insertId });
  } catch (err) { handleError(res, err); }
};

// PUT /api/pelanggan/:id
exports.update = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { nik, nama, no_sim, alamat, telepon } = req.body;
  try {
    const [r] = await db.query(
      'UPDATE pelanggan SET nik=?, nama=?, no_sim=?, alamat=?, telepon=? WHERE id_pelanggan=?',
      [nik, nama, no_sim, alamat || null, telepon || null, req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    res.json({ success: true, message: 'Pelanggan berhasil diperbarui' });
  } catch (err) { handleError(res, err); }
};

// DELETE /api/pelanggan/:id
exports.remove = async (req, res) => {
  try {
    const [r] = await db.query('DELETE FROM pelanggan WHERE id_pelanggan = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    res.json({ success: true, message: 'Pelanggan berhasil dihapus' });
  } catch (err) { handleError(res, err); }
};
