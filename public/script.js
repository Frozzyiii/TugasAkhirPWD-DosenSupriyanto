const api = "http://localhost:3000/api/resep";
const container = document.getElementById("container");
const modal = document.getElementById("modal");
const totalDisplay = document.getElementById("total");

// Input Fields
const judulInp = document.getElementById("judul");
const kategoriInp = document.getElementById("kategori");
const bahanInp = document.getElementById("bahan");
const deskripsiInp = document.getElementById("deskripsi");

let editId = null;

function load(key = "") {
    const url = key ? `${api}/search/${key}` : api;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            totalDisplay.innerText = data.length;
            render(data);
        });
}

function render(data) {
    container.innerHTML = "";
    data.forEach(r => {
        container.innerHTML += `
            <div class="card">
                <span class="badge">${r.kategori || 'Umum'}</span>
                <h4>${r.judul}</h4>
                <div class="content-section">
                    <strong>Bahan:</strong>
                    <p>${r.bahan}</p>
                </div>
                <div class="content-section">
                    <strong>Cara Buat:</strong>
                    <p>${r.deskripsi}</p>
                </div>
                <div class="actions">
                    <button class="edit" onclick="prepareEdit(${JSON.stringify(r).replace(/"/g, '&quot;')})">Edit</button>
                    <button class="delete" onclick="hapus(${r.resep_id})">Hapus</button>
                </div>
            </div>
        `;
    });
}

function openModal() {
    editId = null;
    document.getElementById("modalTitle").innerText = "Tambah Resep Baru";
    [judulInp, kategoriInp, bahanInp, deskripsiInp].forEach(i => i.value = "");
    modal.style.display = "flex";
}

function closeModal() { modal.style.display = "none"; }

function prepareEdit(data) {
    editId = data.resep_id;
    document.getElementById("modalTitle").innerText = "Edit Resep";
    judulInp.value = data.judul;
    kategoriInp.value = data.kategori;
    bahanInp.value = data.bahan;
    deskripsiInp.value = data.deskripsi;
    modal.style.display = "flex";
}

function simpan() {
    const payload = {
        judul: judulInp.value,
        kategori: kategoriInp.value,
        bahan: bahanInp.value,
        deskripsi: deskripsiInp.value
    };

    if(!payload.judul || !payload.bahan) return alert("Judul dan Bahan wajib diisi!");

    fetch(editId ? `${api}/${editId}` : api, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).then(() => {
        closeModal();
        load();
    });
}

function hapus(id) {
    if(confirm("Hapus resep ini?")) {
        fetch(`${api}/${id}`, { method: "DELETE" }).then(() => load());
    }
}

document.getElementById("search").addEventListener("input", e => load(e.target.value));
load();