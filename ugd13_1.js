class PenyimpananData {
    simpan(namaFile, isi) {
        throw new Error("Method simpan() wajib diimplementasikan!");
    }
}

class SimpanLokal extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    simpan(namaFile, isi) {
        console.log(`[LOKAL] ${this.nama} menyimpan ${namaFile} -> ${isi}`);
    }
}

class SimpanCloud extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    simpan(namaFile, isi) {
        console.log(`[CLOUD] ${this.nama} menyimpan ${namaFile} -> ${isi}`);
    }
}

class FlashdiskRusak extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }
}

class LayananLaporan {
    constructor(penyimpanan) {
        LayananLaporan.validasi(penyimpanan);
        this.penyimpanan = penyimpanan;
    }

    static validasi(penyimpanan) {
        if (!(penyimpanan instanceof PenyimpananData)) {
            throw new Error("Penyimpanan harus turunan PenyimpananData!");
        }
    }

    gantiPenyimpanan(penyimpananBaru) {
        LayananLaporan.validasi(penyimpananBaru);
        this.penyimpanan = penyimpananBaru;
        console.log(`[INFO] Penyimpanan diganti ke ${penyimpananBaru.nama}.`);
    }

    buatLaporan(npm, nilai) {
        console.log(`[LAPORAN] Nilai ${npm} = ${nilai}`);
        this.penyimpanan.simpan(`Laporan_${npm}.txt`, `Nilai: ${nilai}`);
    }
}

console.log("=== GRADE REPORT STORAGE SERVICE ===");

try {
    const layanan1 = new LayananLaporan(new SimpanLokal("Lokal_1234"));
    layanan1.buatLaporan("230711001", 85);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const layanan2 = new LayananLaporan(new SimpanCloud("Cloud_1234"));
    layanan2.buatLaporan("230711002", 92);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const layanan3 = new LayananLaporan(new FlashdiskRusak("Flashdisk_1234"));
    layanan3.buatLaporan("230711003", 78);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const layanan4 = new LayananLaporan({ simpan() {} });
} catch (error) {
    console.log("[GAGAL] " + error.message);
}