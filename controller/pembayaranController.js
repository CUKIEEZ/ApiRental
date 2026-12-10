const db = require('../config/database');
const { fieldKosong, handleError } = require('./helper');

const WAJIB = ['id_sewa', 'tgl_bayar', 'jumlah_bayar'];

const SELECT_BAYAR = `
  SELECT b.id_pembayaran, b.id_sewa, p.nama AS pelanggan,
         b.tgl_bayar, b.jumlah_bayar, b.metode, b.keterangan
  FROM pembayaran b
  JOIN sewa s ON b.id_sewa = s.id_sewa
  JOIN pelanggan p ON s.id_pelanggan = p.id_pelanggan`;

// GET /api/pembayaran
exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_BAYAR} ORDER BY b.tgl_bayar DESC`);
    res.json({ success: true, data: rows });
  } catch (err) { handleError(res, err); }
};

// GET /api/pembayaran/:id
exports.getById = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_BAYAR} WHERE b.id_pembayaran = ?`, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Pembayaran tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { handleError(res, err); }
};

// POST /api/pembayaran
exports.create = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { id_sewa, tgl_bayar, jumlah_bayar, metode, keterangan } = req.body;
  try {
    const [r] = await db.query(
      'INSERT INTO pembayaran (id_sewa, tgl_bayar, jumlah_bayar, metode, keterangan) VALUES (?, ?, ?, ?, ?)',
      [id_sewa, tgl_bayar, jumlah_bayar, metode || 'tunai', keterangan || null]
    );
    res.status(201).json({ success: true, message: 'Pembayaran berhasil dicatat', id: r.insertId });
  } catch (err) { handleError(res, err); }
};

// PUT /api/pembayaran/:id
exports.update = async (req, res) => {
  const kosong = fieldKosong(req.body, WAJIB);
  if (kosong.length) return res.status(400).json({ success: false, message: `Field wajib diisi: ${kosong.join(', ')}` });
  const { id_sewa, tgl_bayar, jumlah_bayar, metode, keterangan } = req.body;
  try {
    const [r] = await db.query(
      'UPDATE pembayaran SET id_sewa=?, tgl_bayar=?, jumlah_bayar=?, metode=?, keterangan=? WHERE id_pembayaran=?',
      [id_sewa, tgl_bayar, jumlah_bayar, metode || 'tunai', keterangan || null, req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Pembayaran tidak ditemukan' });
    res.json({ success: true, message: 'Pembayaran berhasil diperbarui' });
  } catch (err) { handleError(res, err); }
};

// DELETE /api/pembayaran/:id
exports.remove = async (req, res) => {
  try {
    const [r] = await db.query('DELETE FROM pembayaran WHERE id_pembayaran = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ success: false, message: 'Pembayaran tidak ditemukan' });
    res.json({ success: true, message: 'Pembayaran berhasil dihapus' });
  } catch (err) { handleError(res, err); }
};
