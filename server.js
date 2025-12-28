const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// --- DEBUGGING: Tampilkan lokasi folder di terminal ---
console.log("Lokasi server.js ada di:", __dirname);
console.log("Mencari index.html di:", path.join(__dirname, 'public', 'index.html'));
// -----------------------------------------------------

// CARA PAKSA: Kirim file index.html secara langsung saat buka '/'
app.get("/", (req, res) => {
    const fileLokasi = path.join(__dirname, 'public', 'index.html');
    res.sendFile(fileLokasi, (err) => {
        if (err) {
            console.error("Gagal mengirim file:", err);
            res.status(500).send("Error: File index.html tidak ditemukan! Cek terminal server.");
        }
    });
});

// Tetap aktifkan folder public untuk css dan js
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/resep", require("./routes/resep"));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});