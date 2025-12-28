const express = require("express");
const router = express.Router();
const db = require("../db");

// Ambil semua resep
router.get("/", (req, res) => {
    db.query("SELECT * FROM resep ORDER BY resep_id DESC", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Cari resep berdasarkan judul atau bahan
router.get("/search/:key", (req, res) => {
    const key = `%${req.params.key}%`;
    db.query("SELECT * FROM resep WHERE judul LIKE ? OR bahan LIKE ?", [key, key], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Tambah resep baru
router.post("/", (req, res) => {
    const { judul, kategori, bahan, deskripsi } = req.body;
    db.query("INSERT INTO resep (judul, kategori, bahan, deskripsi) VALUES (?, ?, ?, ?)", 
    [judul, kategori, bahan, deskripsi], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Resep berhasil disimpan" });
    });
});

// Update resep
router.put("/:id", (req, res) => {
    const { judul, kategori, bahan, deskripsi } = req.body;
    db.query("UPDATE resep SET judul=?, kategori=?, bahan=?, deskripsi=? WHERE resep_id=?", 
    [judul, kategori, bahan, deskripsi, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Resep berhasil diperbarui" });
    });
});

// Hapus resep
router.delete("/:id", (req, res) => {
    db.query("DELETE FROM resep WHERE resep_id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Resep berhasil dihapus" });
    });
});

module.exports = router;