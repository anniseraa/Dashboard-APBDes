
function doGet(e) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

    // Mengambil data laporan untuk galeri dokumentasi
    if (e && e.parameter && e.parameter.data === "laporan") {
      const sheet = spreadsheet.getSheetByName("Laporan");

      if (!sheet) {
        throw new Error("Sheet Laporan tidak ditemukan.");
      }

      const data = sheet.getDataRange().getValues();
      const hasil = [];

      for (let i = 1; i < data.length; i++) {
        if (!data[i][5]) continue;

        const linkFoto = String(data[i][5]);
        const cocok = linkFoto.match(/\/d\/([a-zA-Z0-9_-]+)/)
          || linkFoto.match(/[?&]id=([a-zA-Z0-9_-]+)/);

        if (!cocok) continue;

        hasil.push({
          id: data[i][0],
          nama: data[i][1],
          lokasi: data[i][2],
          jenis: data[i][3],
          deskripsi: data[i][4],
          foto: "https://drive.google.com/thumbnail?id=" + cocok[1] + "&sz=w1000",
          waktu: data[i][6]
            ? Utilities.formatDate(
                new Date(data[i][6]),
                "Asia/Jakarta",
                "dd/MM/yyyy HH:mm"
              )
            : ""
        });
      }

      hasil.reverse();

      const json = JSON.stringify(hasil);
      const callback = e.parameter.callback;

      if (callback && /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(callback)) {
        return ContentService
          .createTextOutput(callback + "(" + json + ")")
          .setMimeType(ContentService.MimeType.JAVASCRIPT);
      }

      return ContentService
        .createTextOutput(json)
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Mengambil data anggaran
    const sheet = spreadsheet.getSheetByName("Anggaran");

    if (!sheet) {
      throw new Error("Sheet Anggaran tidak ditemukan.");
    }

    const data = sheet.getDataRange().getValues();
    const hasil = [];

    for (let i = 1; i < data.length; i++) {
      hasil.push({
        kategori: data[i][0],
        anggaran: Number(data[i][1]) || 0,
        realisasi: Number(data[i][2]) || 0
      });
    }

    const json = JSON.stringify(hasil);
    const callback = e && e.parameter ? e.parameter.callback : null;

    if (callback && /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(callback)) {
      return ContentService
        .createTextOutput(callback + "(" + json + ")")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    return ContentService
      .createTextOutput(json)
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log("ERROR DOGET: " + error.message);

    return ContentService
      .createTextOutput(JSON.stringify({
        sukses: false,
        pesan: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}


// Menerima laporan masyarakat
function doPost(e) {
  try {
    Logger.log("DOPOST DIMULAI");

    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Data dari website tidak diterima.");
    }

    const data = JSON.parse(e.postData.contents);

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName("Laporan");

    if (!sheet) {
      throw new Error("Sheet Laporan tidak ditemukan.");
    }

    if (
      !data.nama ||
      !data.lokasi ||
      !data.jenis ||
      !data.deskripsi ||
      !data.foto
    ) {
      throw new Error("Data laporan belum lengkap.");
    }

    const bagianFoto = data.foto.split(",");
    const informasiFoto = bagianFoto[0].match(/^data:(image\/[a-zA-Z0-9.+-]+);base64$/);

    if (!informasiFoto || !bagianFoto[1]) {
      throw new Error("Format foto tidak valid.");
    }

    const mimeType = informasiFoto[1];

    const folder = DriveApp.getFolderById(FOLDER_ID);

    const bytes = Utilities.base64Decode(bagianFoto[1]);
    const namaFile = "Laporan_" + new Date().getTime();

    const blob = Utilities.newBlob(bytes, mimeType, namaFile);
    const file = folder.createFile(blob);

    file.setSharing(
      DriveApp.Access.ANYONE_WITH_LINK,
      DriveApp.Permission.VIEW
    );

    Logger.log("FOTO BERHASIL DISIMPAN");

    const idLaporan = "LAP-" + new Date().getTime();

    sheet.appendRow([
      idLaporan,
      data.nama,
      data.lokasi,
      data.jenis,
      data.deskripsi,
      file.getUrl(),
      new Date(),
      "Menunggu Verifikasi"
    ]);

    Logger.log("LAPORAN BERHASIL DISIMPAN");

    return ContentService
      .createTextOutput(JSON.stringify({
        sukses: true,
        pesan: "Laporan berhasil dikirim."
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log("ERROR DOPOST: " + error.message);

    return ContentService
      .createTextOutput(JSON.stringify({
        sukses: false,
        pesan: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}



function tesSimpanLaporan() {
  const dataTes = {
    nama: "Pengujian Dashboard",
    lokasi: "Jalan Desa - Lokasi Percobaan",
    jenis: "Jalan berlubang",
    deskripsi: "Ini adalah laporan percobaan untuk menguji penyimpanan.",
    foto: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/zWQAAAAASUVORK5CYII="
  };

  const e = {
    postData: {
      contents: JSON.stringify(dataTes)
    }
  };

  const hasil = doPost(e);
  Logger.log("HASIL PENGUJIAN: " + hasil.getContent());
}



function mintaIzinDrive() {
  const folder = DriveApp.getFolderById(FOLDER_ID);

  const file = folder.createFile(
    "tes_izin_drive.txt",
    "Pengujian izin Google Drive berhasil."
  );

  Logger.log("File berhasil dibuat: " + file.getUrl());
}



