const databaseMedis = {
    demam: {
        pertanyaan: [
            "Apakah suhu tubuh Anda lebih dari 39°C?",
            "Apakah demam sudah berlangsung lebih dari 3 days?",
            "Apakah muncul bintik merah di kulit atau gusi berdarah?",
            "Apakah disertai menggigil hebat, mual, atau muntah berulang?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 25, nama: "Demam Biasa / Kelelahan", saran: "Istirahat yang cukup, perbanyak minum air putih, dan konsumsi obat penurun panas (Paracetamol). Kompres dahi dengan air hangat." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 60, nama: "Infeksi Virus / Radang", saran: "Tetap pantau suhu tubuh secara berkala. Jika demam tidak turun atau gejala semakin memburuk dalam 24 jam ke depan, segera kunjungi klinik terdekat." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 95, nama: "Waspada DBD / Malaria", saran: "SEGERA KE IGD/RUMAH SAKIT! Gejala Anda merupakan tanda bahaya yang memerlukan tes darah dan penanganan dokter segera." }
        ]
    },
    batuk_flu: {
        pertanyaan: [
            "Apakah Anda mengalami pilek, hidung tersumbat, atau sakit tenggorokan?",
            "Apakah batuk Anda berdahak kental (kuning/hijau) atau berlangsung lebih dari 1 minggu?",
            "Apakah disertai nyeri otot, demam, dan kelelahan yang membuat sulit beraktivitas?",
            "Apakah Anda merasakan sesak napas, dada terasa berat, atau batuk berdarah?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 20, nama: "Common Cold (Pilek Biasa)", saran: "Perbanyak minum air hangat, konsumsi vitamin C, istirahat cukup, dan hindari minuman es." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 65, nama: "Influenza / ISPA Ringan", saran: "Istirahat total (bed rest), gunakan masker, dan konsumsi obat flu/batuk. Jika sesak napas mulai muncul, periksa ke dokter." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 92, nama: "Waspada Pneumonia / Infeksi Paru", saran: "SEGERA KE DOKTER PARU/IGD! Gejala sesak napas berat atau batuk berdarah memerlukan observasi paru-paru secepatnya." }
        ]
    },
    perut: {
        pertanyaan: [
            "Apakah nyeri terasa sangat tajam di bagian perut kanan bawah atau ulu hati?",
            "Apakah disertai muntah hebat atau rasa panas di kerongkongan?",
            "Apakah Anda sering terlambat makan atau mengonsumsi makanan pedas/asam berlebih?",
            "Apakah nyeri perut membuat Anda tidak bisa berdiri tegak?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 30, nama: "Dispepsia / Maag", saran: "Kompres perut dengan botol air hangat. Hindari makanan pedas, asam, bersantan, dan kopi untuk sementara waktu." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 65, nama: "GERD / Infeksi Lambung", saran: "Makan dalam porsi kecil namun sering. Jangan langsung berbaring setelah makan. Jika perih berlanjut, konsumsi antasida." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 98, nama: "Waspada Usus Buntu / Luka Lambung", saran: "SEGERA KE UGD RUMAH SAKIT! Nyeri perut yang tak tertahankan hingga tidak bisa berdiri adalah indikasi gawat darurat." }
        ]
    },
    diare: {
        pertanyaan: [
            "Apakah Anda buang air besar (BAB) cair lebih dari 3 kali sehari?",
            "Apakah perut terasa sangat melilit atau kram sebelum BAB?",
            "Apakah Anda merasa sangat kehausan, mulut kering, dan lemas?",
            "Apakah terdapat lendir atau darah pada tinja (BAB) Anda?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 30, nama: "Diare Ringan / Salah Makan", saran: "Perbanyak minum air putih atau oralit untuk mengganti cairan tubuh. Hindari makanan pedas and bersantan." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 65, nama: "Infeksi Bakteri / Keracunan Makanan", saran: "Teruskan minum oralit setiap sehabis BAB. Konsumsi makanan lunak seperti bubur. Jika diare berlanjut lebih dari 2 hari, segera ke klinik." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 95, nama: "Waspada Disentri / Dehidrasi Berat", saran: "SEGERA KE IGD! Lendir/darah pada BAB dan dehidrasi berat sangat berbahaya dan membutuhkan penanganan infus segera." }
        ]
    },
    kepala: {
        pertanyaan: [
            "Apakah sakit kepala terasa berdenyut parah di satu sisi?",
            "Apakah disertai pandangan kabur, silau terhadap cahaya, atau berdenging?",
            "Apakah Anda merasa tengkuk/leher belakang sangat kaku dan berat?",
            "Apakah rasa sakit muncul tiba-tiba dengan intensitas tidak tertahankan?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 25, nama: "Tension Headache", saran: "Istirahatkan mata Anda dari layar gadget. Minum air putih yang banyak, kurangi stres, dan coba tidur sejenak." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 60, nama: "Migrain / Hipertensi Ringan", saran: "Berbaring di ruangan yang gelap dan tenang. Jika Anda punya riwayat darah tinggi, segera cek tensi Anda." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 95, nama: "Waspada Hipertensi Berat / Stroke", saran: "SEGERA KE RUMAH SAKIT! Sakit kepala hebat mendadak, tengkuk kaku, dan pandangan kabur bisa menjadi tanda bahaya saraf." }
        ]
    },
    kulit: {
        pertanyaan: [
            "Apakah Anda mengalami gatal-gatal hebat yang menyebar luas?",
            "Apakah muncul bintik berisi cairan (lenting air) atau ruam kemerahan parah?",
            "Apakah area yang gatal bengkak dan terasa panas saat disentuh?",
            "Apakah ruam disertai sesak napas atau bengkak pada area bibir/mata?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 20, nama: "Alergi Ringan / Eksim", saran: "Jaga kelembapan kulit dengan losion. Hindari mandi dengan air terlalu panas dan jangan digaruk keras agar tidak infeksi." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 70, nama: "Cacar Air / Infeksi Kulit", saran: "Gunakan bedak salisil atau losion kalamin. Jika muncul bintik air yang menyebar, isolasi diri agar tidak menularkan ke orang lain." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 90, nama: "Reaksi Alergi Berat (Anafilaksis)", saran: "SEGERA KE IGD! Jika gatal disertai sesak napas atau bengkak di wajah, ini adalah reaksi alergi parah yang mengancam nyawa." }
        ]
    },
    gigi: {
        pertanyaan: [
            "Apakah gigi terasa ngilu saat minum sesuatu yang dingin atau panas?",
            "Apakah gusi tampak bengkak kemerahan dan mudah berdarah saat sikat gigi?",
            "Apakah rasa nyeri berdenyut kuat hingga membuat Anda sulit tidur?",
            "Apakah pipi tampak bengkak besar memerah dan disertai demam?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 20, nama: "Gigi Sensitif / Gingivitis", saran: "Gunakan pasta gigi khusus gigi sensitif. Sikat gigi dengan lembut 2 kali sehari dan gunakan obat kumur antiseptik." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 65, nama: "Pulpitis / Gigi Berlubang Parah", saran: "Berkumur dengan air garam hangat dan minum obat pereda nyeri. Segera jadwalkan kunjungan ke dokter gigi." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 90, nama: "Abses Gigi (Infeksi Menyebar)", saran: "SEGERA KE DOKTER GIGI/IGD! Pipi bengkak parah yang disertai demam menunjukkan infeksi bakteri sudah menyebar." }
        ]
    },
    sendi: {
        pertanyaan: [
            "Apakah nyeri terasa setelah melakukan aktivitas fisik berat atau olahraga?",
            "Apakah sendi tampak bengkak, kemerahan, dan terasa panas?",
            "Apakah Anda baru saja mengonsumsi banyak jeroan, emping, atau hidangan laut?",
            "Apakah nyeri membuat Anda sama sekali tidak bisa bergerak atau berjalan?"
        ],
        history: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 15, nama: "Nyeri Otot / Kelelahan", saran: "Istirahatkan bagian yang sakit, lakukan peregangan ringan, dan kompres dengan air dingin (es) selama 15 menit." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 75, nama: "Asam Urat (Gout) / Radang Sendi", saran: "Hindari makanan tinggi purin (jeroan, hidangan laut). Perbanyak minum air putih untuk membantu membuang kristal asam urat." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 88, nama: "Cedera Serius / Patah Tulang", saran: "JANGAN PAKSAKAN BERGERAK! Jika sendi tidak bisa digerakkan sama sekali, segera ke rumah sakit untuk rontgen." }
        ]
    },
    diabetes: {
        pertanyaan: [
            "Apakah Anda sering merasa sangat kehausan dan buang air kecil terus (terutama malam)?",
            "Apakah Anda merasa cepat lelah dan selalu lapar meski sudah makan?",
            "Apakah Anda sering mengalami kesemutan atau mati rasa di tangan/kaki?",
            "Apakah Anda memiliki luka yang sangat lama atau sulit untuk sembuh?"
        ],
        hasil: [
            { batasYa: 1, tingkat: "RINGAN", warna: "#28a745", persen: 20, nama: "Kelelahan Biasa / Kurang Minum", saran: "Pastikan Anda minum cukup air setiap hari dan perbaiki pola tidur. Kurangi konsumsi minuman manis." },
            { batasYa: 2, tingkat: "SEDANG", warna: "#ffc107", persen: 70, nama: "Indikasi Pre-Diabetes", saran: "Kurangi makanan manis dan karbohidrat sederhana secara drastis. Mulailah berolahraga rutin. Disarankan cek gula darah puasa ke klinik." },
            { batasYa: 4, tingkat: "DARURAT", warna: "#dc3545", persen: 92, nama: "Waspada Diabetes Mellitus", saran: "SEGERA PERIKSA KE DOKTER! Gejala klasik seperti sering haus, kencing, dan luka sulit sembuh adalah indikasi kuat diabetes yang butuh penanganan medis." }
        ]
    }
};

let gejalaAktif = "";

function mulaiKonsultasi() {
    const dropdown = document.getElementById("pilihanGejala");
    const pesanError = document.getElementById("pesanError");
    gejalaAktif = dropdown.value;

    if (!gejalaAktif) {
        pesanError.style.display = "block";
        return;
    }
    
    pesanError.style.display = "none";
    dropdown.style.display = "none";
    document.getElementById("btnMulai").style.display = "none";

    const areaPertanyaan = document.getElementById("areaPertanyaan");
    areaPertanyaan.innerHTML = `<h3 style="color: #2e7d32; margin-top:0;">Jawab Pertanyaan Berikut:</h3>`;
    
    const daftarTanya = databaseMedis[gejalaAktif].pertanyaan;
    
    daftarTanya.forEach((tanya, index) => {
        areaPertanyaan.innerHTML += `
            <div class="kartu-pertanyaan">
                <p>${index + 1}. ${tanya}</p>
                <div class="opsi-radio">
                    <label><input type="radio" name="q${index}" value="ya"> Ya</label>
                    <label><input type="radio" name="q${index}" value="tidak"> Tidak</label>
                </div>
            </div>
        `;
    });

    areaPertanyaan.style.display = "block";
    document.getElementById("btnDiagnosis").style.display = "block";
    document.getElementById("btnKembali").style.display = "block";
}

function kembaliAwal() {
    document.getElementById("pilihanGejala").style.display = "block";
    document.getElementById("pilihanGejala").value = "";
    document.getElementById("btnMulai").style.display = "block";
    document.getElementById("areaPertanyaan").style.display = "none";
    document.getElementById("btnDiagnosis").style.display = "none";
    document.getElementById("btnKembali").style.display = "none";
    document.getElementById("pesanError").style.display = "none";
}

function hitungDiagnosis() {
    const daftarTanya = databaseMedis[gejalaAktif].pertanyaan;
    let jumlahYa = 0;
    let semuaTerjawab = true;

    for (let i = 0; i < daftarTanya.length; i++) {
        const opsi = document.querySelector(`input[name="q${i}"]:checked`);
        if (!opsi) {
            semuaTerjawab = false;
            break;
        }
        if (opsi.value === "ya") {
            jumlahYa++;
        }
    }

    if (!semuaTerjawab) {
        document.getElementById("pesanError").innerText = "⚠️ Mohon jawab seluruh pertanyaan (Ya/Tidak)!";
        document.getElementById("pesanError").style.display = "block";
        return;
    }
    
    document.getElementById("pesanError").style.display = "none";

    // Proteksi error jika properti bernama 'hasil' atau 'history' (khusus kategori 'sendi')
    const referensiHasil = databaseMedis[gejalaAktif].hasil || databaseMedis[gejalaAktif].history;
    let hasilAkhir = referensiHasil[0];

    if (jumlahYa === 2 || jumlahYa === 3) {
        hasilAkhir = referensiHasil[1];
    } else if (jumlahYa === 4) {
        hasilAkhir = referensiHasil[2];
    }

    document.getElementById("hasilPenyakit").innerText = hasilAkhir.nama;
    document.getElementById("hasilSaran").innerText = hasilAkhir.saran;
    
    const elemenTingkat = document.getElementById("hasilTingkat");
    elemenTingkat.innerText = `Status: ${hasilAkhir.tingkat}`;
    elemenTingkat.style.backgroundColor = hasilAkhir.warna;

    const elemenPersen = document.getElementById("hasilPersen");
    const elemenLingkaran = document.getElementById("lingkaranProgress");
    
    elemenPersen.innerText = `${hasilAkhir.persen}%`;
    elemenPersen.style.color = hasilAkhir.warna;
    
    let derajat = (hasilAkhir.persen / 100) * 360;
    elemenLingkaran.style.background = `conic-gradient(${hasilAkhir.warna} ${derajat}deg, #e0e0e0 0deg)`;

    document.getElementById("jendelaHasil").style.display = "block";
}

function tutupModal() {
    document.getElementById("jendelaHasil").style.display = "none";
}