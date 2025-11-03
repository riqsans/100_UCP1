const express = require('express');
const app = express();
const port = 3000;
const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.post('/buku', async (req, res) => {
  try {
    const buku = await db.buku.create(req.body);
    res.status(201).json({
      message: 'buku berhasil ditambahkan',
      data: buku
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
});

app.get('/buku', async (req, res) => {
  try {
    const buku = await db.buku.findAll();
    res.json(buku);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/buku/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const buku = await db.buku.findByPk(id);
    if (!buku) {
      return res.status(404).json({ message: 'buku not found' });
    }
    await buku.update(req.body);
    res.json({ message: 'buku updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/buku/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const buku = await db.buku.findByPk(id);
    if (!buku) {
      return res.status(404).json({ message: 'buku not found' });
    }
    await buku.destroy();
    res.json({ message: 'buku deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//server & database
db.sequelize.sync()
  .then(() => {
    app.listen(port, () => {
      console.log(` Server started on port ${port}`);
    });
  })
  .catch(err => console.error(' Database connection failed:', err));
