// Fungsi bantu yang dipakai semua controller

// Cek field wajib. Mengembalikan daftar field yang kosong.
exports.fieldKosong = (body, fields) =>
  fields.filter((f) => body[f] === undefined || body[f] === null || body[f] === '');

// Mengubah error MySQL menjadi respons yang mudah dipahami
exports.handleError = (res, err) => {
  switch (err.code) {
    case 'ER_DUP_ENTRY':
      return res.status(409).json({ success: false, message: 'Data duplikat: nilai unik (misal NIK/plat) sudah terdaftar' });
    case 'ER_NO_REFERENCED_ROW_2':
      return res.status(400).json({ success: false, message: 'Data referensi (foreign key) tidak ditemukan' });
    case 'ER_ROW_IS_REFERENCED_2':
      return res.status(409).json({ success: false, message: 'Data tidak bisa dihapus karena masih dipakai tabel lain' });
    case 'ER_DATA_TOO_LONG':
    case 'WARN_DATA_TRUNCATED':
    case 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD':
    case 'ER_WRONG_VALUE':
      return res.status(400).json({ success: false, message: 'Format atau nilai data tidak valid' });
    default:
      return res.status(500).json({ success: false, message: err.message });
  }
};
