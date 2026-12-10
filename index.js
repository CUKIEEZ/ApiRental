const express = require('express');
const cors = require('cors');
const path = require('path');

const kendaraanRouter = require('./router/kendaraanRouter');
const pelangganRouter = require('./router/pelangganRouter');
const sewaRouter = require('./router/sewaRouter');
const pembayaranRouter = require('./router/pembayaranRouter');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());   // agar body JSON bisa dibaca

// Halaman dashboard (folder public) tampil di http://localhost:3000
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.json({ message: 'API Rental Kendaraan berjalan' });
});

app.use('/api/kendaraan', kendaraanRouter);
app.use('/api/pelanggan', pelangganRouter);
app.use('/api/sewa', sewaRouter);
app.use('/api/pembayaran', pembayaranRouter);

// Jika URL tidak cocok dengan endpoint mana pun
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan` });
});

// Jika body JSON yang dikirim rusak
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Format JSON tidak valid' });
  }
  res.status(500).json({ success: false, message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
