const db = require('../config/database');
const { fieldKosong, handleError } = require('./helper');

const WAJIB = ['id_pelanggan', 'id_kendaraan', 'id_petugas', 'tgl_sewa', 'tgl_kembali'];

const SELECT_SEWA = `
  SELECT s.id_sewa, s.id_pelanggan, p.nama AS pelanggan,
         s.id_kendaraan, k.merk, k.tipe, k.plat_nomor,
         s.id_petugas, s.tgl_sewa, s.tgl_kembali, s.total_biaya
  FROM sewa s
  JOIN pelanggan p ON s.id_pelanggan = p.id_pelanggan
  JOIN kendaraan k ON s.id_kendaraan = k.id_kendaraan`;

// Menghitung total biaya = lama sewa (hari) x harga per hari
async function hitungTotal(id_kendaraan, tgl_sewa, tgl_kembali) {
  const [rows] = await db.query(
    'SELECT harga_per_hari, DATEDIFF(?, ?) AS hari FROM kendaraan WHERE id_kendaraan = ?',
    [tgl_kembali, tgl_sewa, id_kendaraan]
  );
  if (rows.length === 0) return { error: 'Kendaraan tidak ditemukan', kode: 404 };
  if (rows[0].hari === null || rows[0].hari < 1) {
    return { error: 'tgl_kembali harus setelah tgl_sewa (format YYYY-MM-DD)', kode: 400 };
  }
  return { total: rows[0].harga_per_hari * rows[0].hari };
}

// GET /api/sewa
exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_SEWA} ORDER BY s.tgl_sewa DESC`);
    res.json({ success: true, data: rows });
  } catch (err) { handleError(res, err); }
};

// GET /api/sewa/:id
exports.getById = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_SEWA} WHERE s.id_sewa = ?`, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Data sewa tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { handleError(res, err); }
};

// POST /api/sewa  (total_biaya dihitung otomatis jika tidak dikirim)
exports.create = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali } = req.body;
  try {
    let total = req.body.total_biaya;
    if (total === undefined || total === null || total === '') {
      const h = await hitungTotal(id_kendaraan, tgl_sewa, tgl_kembali);
      if (h.error) return res.status(h.kode).json({ success: false, message: h.error });
      total = h.total;
    }
    const [r] = await db.query(
      `INSERT INTO sewa (id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali, total_biaya)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali, total]
    );
    res.status(201).json({ success: true, message: 'Sewa berhasil dicatat', id: r.insertId, total_biaya: total });
  } catch (err) { handleError(res, err); }
};

// PUT /api/sewa/:id
exports.update = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali } = req.body;
  try {
    let total = req.body.total_biaya;
    if (total === undefined || total === null || total === '') {
      const h = await hitungTotal(id_kendaraan, tgl_sewa, tgl_kembali);
      if (h.error) return res.status(h.kode).json({ success: false, message: h.error });
      total = h.total;
    }
    const [r] = await db.query(
      `UPDATE sewa SET id_pelanggan=?, id_kendaraan=?, id_petugas=?, tgl_sewa=?, tgl_kembali=?, total_biaya=?
       WHERE id_sewa=?`,
      [id_pelanggan, id_kendaraan, id_petugas, tgl_sewa, tgl_kembali, total, req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Data sewa tidak ditemukan' });
    res.json({ success: true, message: 'Data sewa berhasil diperbarui', total_biaya: total });
  } catch (err) { handleError(res, err); }
};

// DELETE /api/sewa/:id
exports.remove = async (req, res) => {
  try {
    const [r] = await db.query('DELETE FROM sewa WHERE id_sewa = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Data sewa tidak ditemukan' });
    res.json({ success: true, message: 'Data sewa berhasil dihapus' });
  } catch (err) { handleError(res, err); }
};
