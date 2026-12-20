
// Kamus terjemahan Bahasa Indonesia & Bahasa Inggris
const translations = {
    id: {
        title: "Dashboard Transparansi APBDes",
        subtitle: "Informasi Pembangunan Jalan Desa",
        card_budget: "Total Anggaran",
        card_length: "Panjang Jalan",
        card_realization: "Realisasi Dana",
        card_percentage: "Persentase Realisasi",
        gallery_title: "Dokumentasi Kondisi Jalan",
        gallery_info: "Dokumentasi foto kondisi jalan dari waktu ke waktu.",
        gallery_loading: "Memuat dokumentasi...",
        gallery_fetching: "Sedang mengambil dokumentasi...",
        gallery_parse_error: "Data dokumentasi gagal dibaca.",
        gallery_fetch_error: "Gagal mengambil dokumentasi. Coba perbarui dashboard.",
        gallery_empty_title: "Belum Ada Dokumentasi",
        gallery_empty_desc: "Belum ada foto laporan kondisi jalan.",
        gallery_alt_prefix: "Foto kondisi jalan di ",
        gallery_alt_error: "Foto tidak dapat ditampilkan",
        gallery_default_type: "Laporan Kondisi Jalan",
        report_title: "Laporkan Kondisi Jalan",
        report_info: "Masyarakat dapat mengirimkan laporan jika menemukan kerusakan atau permasalahan pada jalan.",
        label_name: "Nama Pelapor",
        placeholder_name: "Masukkan nama",
        label_location: "Lokasi Kerusakan",
        placeholder_location: "Contoh: Jalan bagian dekat balai desa",
        label_type: "Jenis Permasalahan",
        option_default: "Pilih permasalahan",
        option_pothole: "Jalan berlubang",
        option_peeling: "Aspal mengelupas",
        option_puddle: "Genangan air",
        option_drainage: "Drainase bermasalah",
        option_other: "Lainnya",
        label_desc: "Deskripsi Laporan",
        placeholder_desc: "Jelaskan kondisi jalan yang ditemukan...",
        label_photo: "Foto Kondisi Jalan",
        btn_submit: "Kirim Laporan",
        btn_submitting: "Mengirim...",
        budget_title: "Rincian Anggaran",
        budget_info: "Masukkan data sesuai laporan resmi APBDes.",
        th_category: "Kategori",
        th_budget: "Anggaran (Rp)",
        th_realization: "Realisasi (Rp)",
        table_loading: "Memuat data...",
        btn_refresh: "Perbarui Data Dashboard",
        status_fetching: "Sedang mengambil data...",
        status_parse_error: "Data anggaran gagal dibaca.",
        status_success: "Data berhasil diperbarui dari Google Sheets.",
        status_fetch_error: "Gagal mengambil data anggaran. Periksa URL Web App.",
        chart_title: "Grafik Realisasi Anggaran",
        chart_empty: "Belum ada data realisasi.",
        chart_summary: "Total realisasi: {realisasi} dari total anggaran {anggaran}",
        chart_over: " - Perhatian: realisasi melebihi total anggaran!",
        footer_text: "Dashboard Transparansi APBDes | Kelompok 4",
        err_no_photo: "Silakan pilih foto terlebih dahulu.",
        err_not_image: "File harus berupa gambar.",
        err_max_size: "Ukuran foto maksimal 5 MB.",
        err_read_photo: "Foto gagal dibaca.",
        status_sending: "Sedang mengirim laporan...",
        status_sent: "Permintaan pengiriman sudah dikirim. Galeri akan diperbarui setelah laporan tersimpan.",
        status_send_error: "Pengiriman gagal. Periksa koneksi internet dan coba lagi."
    },
    en: {
        title: "APBDes Transparency Dashboard",
        subtitle: "Village Road Construction Information",
        card_budget: "Total Budget",
        card_length: "Road Length",
        card_realization: "Fund Realization",
        card_percentage: "Realization Percentage",
        gallery_title: "Road Condition Documentation",
        gallery_info: "Photo documentation of road conditions over time.",
        gallery_loading: "Loading documentation...",
        gallery_fetching: "Fetching documentation...",
        gallery_parse_error: "Failed to read documentation data.",
        gallery_fetch_error: "Failed to fetch documentation. Try refreshing the dashboard.",
        gallery_empty_title: "No Documentation Yet",
        gallery_empty_desc: "There are no road condition report photos yet.",
        gallery_alt_prefix: "Road condition photo at ",
        gallery_alt_error: "Photo cannot be displayed",
        gallery_default_type: "Road Condition Report",
        report_title: "Report Road Condition",
        report_info: "Residents can submit a report if they find damage or issues on the road.",
        label_name: "Reporter Name",
        placeholder_name: "Enter your name",
        label_location: "Damage Location",
        placeholder_location: "Example: Road section near the village hall",
        label_type: "Issue Type",
        option_default: "Select an issue",
        option_pothole: "Potholes",
        option_peeling: "Peeling asphalt",
        option_puddle: "Water pooling",
        option_drainage: "Drainage issue",
        option_other: "Other",
        label_desc: "Report Description",
        placeholder_desc: "Describe the road condition found...",
        label_photo: "Road Condition Photo",
        btn_submit: "Submit Report",
        btn_submitting: "Submitting...",
        budget_title: "Budget Breakdown",
        budget_info: "Data according to the official APBDes report.",
        th_category: "Category",
        th_budget: "Budget (Rp)",
        th_realization: "Realization (Rp)",
        table_loading: "Loading data...",
        btn_refresh: "Refresh Dashboard Data",
        status_fetching: "Fetching data...",
        status_parse_error: "Failed to read budget data.",
        status_success: "Data successfully updated from Google Sheets.",
        status_fetch_error: "Failed to fetch budget data. Check the Web App URL.",
        chart_title: "Budget Realization Chart",
        chart_empty: "No realization data yet.",
        chart_summary: "Total realization: {realisasi} out of total budget {anggaran}",
        chart_over: " - Warning: realization exceeds total budget!",
        footer_text: "APBDes Transparency Dashboard | Group 4",
        err_no_photo: "Please select a photo first.",
        err_not_image: "The file must be an image.",
        err_max_size: "Maximum photo size is 5 MB.",
        err_read_photo: "Failed to read photo.",
        status_sending: "Submitting report...",
        status_sent: "Submission request sent. The gallery will update after the report is saved.",
        status_send_error: "Submission failed. Check your internet connection and try again."
    }
};

let currentLang = localStorage.getItem("apbdes_lang") === "en" ? "en" : "id";
let lastAnggaranData = null;
let lastDokumentasiData = null;

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
}

function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("apbdes_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.title = t("title");

    document.querySelectorAll("[data-i18n]").forEach(function(el) {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el) {
        const key = el.getAttribute("data-i18n-placeholder");
        el.placeholder = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach(function(btn) {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    if (lastAnggaranData) {
        tampilkanData(lastAnggaranData);
    }
    if (lastDokumentasiData) {
        tampilkanDokumentasi(lastDokumentasiData);
    }
}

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

    status.textContent = t("status_fetching");

    const callbackName = "terimaDataAPBDes";

    ambilJSONP(
        API_URL + "?callback=" + callbackName,
        callbackName,
        function(data) {
            if (!Array.isArray(data)) {
                status.textContent = t("status_parse_error");
                return;
            }

            lastAnggaranData = data;
            tampilkanData(data);
            status.textContent = t("status_success");
        },
        function() {
            status.textContent = t("status_fetch_error");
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
        t("chart_summary")
            .replace("{realisasi}", formatRupiah(totalRealisasi))
            .replace("{anggaran}", formatRupiah(TOTAL_ANGGARAN));

    if (totalRealisasi > TOTAL_ANGGARAN) {
        document.getElementById("keteranganGrafik").textContent +=
            t("chart_over");
    }
}


// Mengambil data laporan dan foto
function ambilDokumentasi() {
    const galeri = document.getElementById("galeriDokumentasi");

    const callbackName = "terimaDataDokumentasi";

    galeri.innerHTML = '<p class="info">' + t("gallery_fetching") + '</p>';

    ambilJSONP(
        API_URL + "?data=laporan&callback=" + callbackName,
        callbackName,
        function(data) {
            if (!Array.isArray(data)) {
                galeri.innerHTML =
                    '<p class="info">' + t("gallery_parse_error") + '</p>';
                return;
            }

            lastDokumentasiData = data;
            tampilkanDokumentasi(data);
        },
        function() {
            galeri.innerHTML =
                '<p class="info">' + t("gallery_fetch_error") + '</p>';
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
                <h3>${t("gallery_empty_title")}</h3>
                <p>${t("gallery_empty_desc")}</p>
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
        gambar.alt = t("gallery_alt_prefix") + item.lokasi;
        gambar.loading = "lazy";

        // Alternatif jika alamat thumbnail gagal dimuat
        gambar.onerror = function() {
            const cocok = item.foto.match(/[?&]id=([a-zA-Z0-9_-]+)/);

            if (cocok && !gambar.dataset.cobaAlternatif) {
                gambar.dataset.cobaAlternatif = "ya";
                gambar.src =
                    "https://drive.google.com/uc?export=view&id=" + cocok[1];
            } else {
                gambar.alt = t("gallery_alt_error");
                gambar.style.display = "none";
            }
        };

        const isi = document.createElement("div");
        isi.className = "isi-dokumentasi";

        const judul = document.createElement("h3");
        judul.textContent = item.jenis || t("gallery_default_type");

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
    document.querySelectorAll(".lang-btn").forEach(function(btn) {
        btn.addEventListener("click", function() {
            setLanguage(btn.getAttribute("data-lang"));
        });
    });

    setLanguage(currentLang);
    perbaruiDashboard();

    const form = document.getElementById("formLaporan");

    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const status = document.getElementById("statusLaporan");
        const tombol = form.querySelector('button[type="submit"]');
        const foto = document.getElementById("fotoLaporan").files[0];

        if (!foto) {
            status.textContent = t("err_no_photo");
            return;
        }

        if (!foto.type.startsWith("image/")) {
            status.textContent = t("err_not_image");
            return;
        }

        if (foto.size > 5 * 1024 * 1024) {
            status.textContent = t("err_max_size");
            return;
        }

        tombol.disabled = true;
        tombol.textContent = t("btn_submitting");
        status.textContent = t("status_sending");

        try {
            const pembaca = new FileReader();

            const fotoBase64 = await new Promise(function(resolve, reject) {
                pembaca.onload = function() {
                    resolve(pembaca.result);
                };

                pembaca.onerror = function() {
                    reject(new Error(t("err_read_photo")));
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

            status.textContent = t("status_sent");

            form.reset();

            // Mengambil ulang dokumentasi setelah pengiriman
            setTimeout(function() {
                ambilDokumentasi();
            }, 2000);

        } catch (error) {
            status.textContent = t("status_send_error");

            console.error(error);

        } finally {
            tombol.disabled = false;
            tombol.textContent = t("btn_submit");
        }
    });
});
