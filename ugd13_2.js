const navigasi = {
    tampilkanRute(data) {
        console.log(`${this.nama} menampilkan rute ke ${data}.`);
    }
};

const autopilot = {
    aktifkanAutopilot(data) {
        console.log(`${this.nama} mengaktifkan autopilot menuju ${data}.`);
    }
};

const hiburan = {
    putarMusik(data) {
        console.log(`${this.nama} memutar musik ${data}.`);
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class MobilPremium {
    constructor(nama) {
        this.nama = nama;
    }
}

class MobilKota {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(MobilPremium, navigasi, autopilot, hiburan);
applyCapabilities(MobilKota, navigasi);

function jalankanTugas(perangkat, tugas, data) {
    if (typeof perangkat[tugas] !== 'function') {
        throw new Error(`${perangkat.nama} tidak mendukung ${tugas}()`);
    }
    perangkat[tugas](data);
}

console.log("=== SMART CAR FUTURE ROUTER ===");

try {
    const Premium_1234 = new MobilPremium("Premium_3334");
    jalankanTugas(Premium_1234, "tampilkanRute", "Kampus");
    jalankanTugas(Premium_1234, "aktifkanAutopilot", "Bandara");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const MobilKota_1234 = new MobilKota("MobilKota_3334");
    jalankanTugas(MobilKota_1234, "tampilkanRute", "Kampus");
    jalankanTugas(MobilKota_1234, "aktifkanAutopilot", "Bandara");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const MobilKota_1234 = new MobilKota("MobilKota_3334");
    jalankanTugas(MobilKota_1234, "putarMusik", "Lagu Santai");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}
