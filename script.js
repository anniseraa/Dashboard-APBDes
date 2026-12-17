
const API_URL = "https://script.google.com/macros/s/AKfycby2HPP6OPAMZP01qODVtRexUhAbQQ8Y5Zq8dGuRoBh7E-YEHhvhKhLky2Ok-iLNoiN3/exec";

const TOTAL_ANGGARAN = 350000000;


// Mengambil data menggunakan JSONP
function ambilJSONP(url, callbackName, callback, pesanGagal) {
    const script = document.createElement("script");

    script.src = url;
    script.id = "jsonp-" + callbackName;

    window[callbackName] = function(data) {
        script.remove();
        delete window[callbackName];

        callback(data);
    };

    script.onerror = function() {
        script.remove();
        delete window[callbackName];

        if (pesanGagal) {
            pesanGagal();
        }
    };

    document.body.appendChild(script);
}


// Memperbarui seluruh dashboard
function perbaruiDashboard() {
    ambilData();
    ambilDokumentasi();
}


// Mengambil data anggaran
function ambilData() {
    const status = document.getElementById("statusData");

    status.textContent = "Sedang mengambil data...";

    const callbackName = "terimaDataAPBDes";

    ambilJSONP(
        API_URL + "?callback=" + callbackName,
        callbackName,
        function(data) {
            if (!Array.isArray(data)) {
                status.textContent = "Data anggaran gagal dibaca.";
                return;
            }

            tampilkanData(data);
            status.textContent = "Data berhasil diperbarui dari Google Sheets.";
        },
        function() {
            status.textContent = "Gagal mengambil data anggaran. Periksa URL Web App.";
        }
    );
}


// Menampilkan data anggaran
function tampilkanData(data) {
    const tabel = document.getElementById("tabelAnggaran");

    tabel.innerHTML = "";

    let totalRealisasi = 0;

    data.forEach(function(item) {
        const baris = document.createElement("tr");

        const kolomKategori = document.createElement("td");
        kolomKategori.textContent = item.kategori;

        const kolomAnggaran = document.createElement("td");
        kolomAnggaran.textContent = formatRupiah(item.anggaran);

        const kolomRealisasi = document.createElement("td");
        kolomRealisasi.textContent = formatRupiah(item.realisasi);

        baris.append(kolomKategori, kolomAnggaran, kolomRealisasi);
        tabel.appendChild(baris);

        totalRealisasi += Number(item.realisasi) || 0;
    });

    const persen = (totalRealisasi / TOTAL_ANGGARAN) * 100;

    document.getElementById("totalRealisasi").textContent =
        formatRupiah(totalRealisasi);

    document.getElementById("persentase").textContent =
        persen.toFixed(1) + "%";

    document.getElementById("barRealisasi").style.width =
        Math.min(persen, 100) + "%";

    document.getElementById("keteranganGrafik").textContent =
        "Total realisasi: " + formatRupiah(totalRealisasi) +
        " dari total anggaran " + formatRupiah(TOTAL_ANGGARAN);

    if (totalRealisasi > TOTAL_ANGGARAN) {
        document.getElementById("keteranganGrafik").textContent +=
            " - Perhatian: realisasi melebihi total anggaran!";
    }
}


// Mengambil data laporan dan foto
function ambilDokumentasi() {
    const galeri = document.getElementById("galeriDokumentasi");

    const callbackName = "terimaDataDokumentasi";

    galeri.innerHTML = '<p class="info">Sedang mengambil dokumentasi...</p>';

    ambilJSONP(
        API_URL + "?data=laporan&callback=" + callbackName,
        callbackName,
        function(data) {
            if (!Array.isArray(data)) {
                galeri.innerHTML =
                    '<p class="info">Data dokumentasi gagal dibaca.</p>';
                return;
            }

            tampilkanDokumentasi(data);
        },
        function() {
            galeri.innerHTML =
                '<p class="info">Gagal mengambil dokumentasi. Coba perbarui dashboard.</p>';
        }
    );
}


// Menampilkan foto laporan di galeri
function tampilkanDokumentasi(data) {
    const galeri = document.getElementById("galeriDokumentasi");

    galeri.innerHTML = "";

    if (data.length === 0) {
        galeri.innerHTML = `
            <div class="dokumentasi-kosong">
                <div class="ikon-kosong">📷</div>
                <h3>Belum Ada Dokumentasi</h3>
                <p>Belum ada foto laporan kondisi jalan.</p>
            </div>
        `;
        return;
    }

    data.forEach(function(item) {
        const kartu = document.createElement("div");
        kartu.className = "kartu-dokumentasi";

        const gambar = document.createElement("img");
        gambar.className = "foto-dokumentasi";
        gambar.src = item.foto;
        gambar.alt = "Foto kondisi jalan di " + item.lokasi;
        gambar.loading = "lazy";

        // Alternatif jika alamat thumbnail gagal dimuat
        gambar.onerror = function() {
            const cocok = item.foto.match(/[?&]id=([a-zA-Z0-9_-]+)/);

            if (cocok && !gambar.dataset.cobaAlternatif) {
                gambar.dataset.cobaAlternatif = "ya";
                gambar.src =
                    "https://drive.google.com/uc?export=view&id=" + cocok[1];
            } else {
                gambar.alt = "Foto tidak dapat ditampilkan";
                gambar.style.display = "none";
            }
        };

        const isi = document.createElement("div");
        isi.className = "isi-dokumentasi";

        const judul = document.createElement("h3");
        judul.textContent = item.jenis || "Laporan Kondisi Jalan";

        const lokasi = document.createElement("p");
        lokasi.textContent = "📍 " + (item.lokasi || "-");

        const deskripsi = document.createElement("p");
        deskripsi.textContent = item.deskripsi || "-";

        const tanggal = document.createElement("small");
        tanggal.textContent = "📅 " + (item.waktu || "-");

        isi.append(judul, lokasi, deskripsi, tanggal);
        kartu.append(gambar, isi);

        galeri.appendChild(kartu);
    });
}


// Format angka menjadi Rupiah
function formatRupiah(angka) {
    return "Rp" + Number(angka).toLocaleString("id-ID");
}


// Menjalankan dashboard saat halaman dibuka
window.addEventListener("DOMContentLoaded", function() {
    perbaruiDashboard();

    const form = document.getElementById("formLaporan");

    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const status = document.getElementById("statusLaporan");
        const tombol = form.querySelector('button[type="submit"]');
        const foto = document.getElementById("fotoLaporan").files[0];

        if (!foto) {
            status.textContent = "Silakan pilih foto terlebih dahulu.";
            return;
        }

        if (!foto.type.startsWith("image/")) {
            status.textContent = "File harus berupa gambar.";
            return;
        }

        if (foto.size > 5 * 1024 * 1024) {
            status.textContent = "Ukuran foto maksimal 5 MB.";
            return;
        }

        tombol.disabled = true;
        tombol.textContent = "Mengirim...";
        status.textContent = "Sedang mengirim laporan...";

        try {
            const pembaca = new FileReader();

            const fotoBase64 = await new Promise(function(resolve, reject) {
                pembaca.onload = function() {
                    resolve(pembaca.result);
                };

                pembaca.onerror = function() {
                    reject(new Error("Foto gagal dibaca."));
                };

                pembaca.readAsDataURL(foto);
            });

            const dataLaporan = {
                nama: document.getElementById("namaPelapor").value,
                lokasi: document.getElementById("lokasiLaporan").value,
                jenis: document.getElementById("jenisLaporan").value,
                deskripsi: document.getElementById("deskripsiLaporan").value,
                foto: fotoBase64
            };

            await fetch(API_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(dataLaporan)
            });

            status.textContent =
                "Permintaan pengiriman sudah dikirim. Galeri akan diperbarui setelah laporan tersimpan.";

            form.reset();

            // Mengambil ulang dokumentasi setelah pengiriman
            setTimeout(function() {
                ambilDokumentasi();
            }, 2000);

        } catch (error) {
            status.textContent =
                "Pengiriman gagal. Periksa koneksi internet dan coba lagi.";

            console.error(error);

        } finally {
            tombol.disabled = false;
            tombol.textContent = "Kirim Laporan";
        }
    });
});
