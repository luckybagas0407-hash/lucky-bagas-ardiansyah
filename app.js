// 1. Seleksi elemen DOM
const btn = document.getElementById("btnHitung");
const btnReset = document.getElementById("btnReset"); // Selector tombol reset
const outputBox = document.getElementById("hasil");

// 2. Fungsi Utama Hitung
const hitungTotal = () => {
    // Ambil Value
    const nama = document.getElementById("namaBarang").value;
    const harga = Number(document.getElementById("hargaBarang").value);
    const jumlah = Number(document.getElementById("jumlahBeli").value);

    // Validasi Sederhana
    if (nama === "" || harga <= 0 || jumlah <= 0) {
        outputBox.innerHTML = "<span class='text-danger'>Mohon lengkapi data dengan benar!</span>";
        outputBox.style.backgroundColor = "#e9ecef"; // Kembali ke warna default
        return;
    }

    // Kalkulasi Dasar
    const subtotal = harga * jumlah;
    const pajak = subtotal * 0.11;
    let totalSebelumDiskon = subtotal + pajak;
    
    // Logika Diskon
    let diskon = 0;
    if (totalSebelumDiskon > 1000000) {
        diskon = totalSebelumDiskon * 0.05; // 5%
    }
    
    const totalBayar = totalSebelumDiskon - diskon;

    // Warna Dinamis
    if (diskon > 0) {
        outputBox.style.backgroundColor = "yellow";
    } else {
        outputBox.style.backgroundColor = "#e9ecef"; // Abu-abu default
    }

    // Tampilkan ke HTML
    outputBox.innerHTML = `
        <div class="text-success">Perhitungan Berhasil:</div>
        <hr>
        Item: <strong>${nama}</strong> <br>
        Subtotal: Rp ${subtotal.toLocaleString('id-ID')} <br>
        Pajak (11%): Rp ${pajak.toLocaleString('id-ID')} <br>
        Potongan Harga (5%): <span class="text-danger">- Rp ${diskon.toLocaleString('id-ID')}</span> <br>
        <hr>
        <strong>Total Bayar: Rp ${totalBayar.toLocaleString('id-ID')}</strong>
    `;
};

// 3. Fungsi Reset
const resetForm = () => {
    // Mengosongkan semua input
    document.getElementById("namaBarang").value = "";
    document.getElementById("hargaBarang").value = "";
    document.getElementById("jumlahBeli").value = "";
    
    // Membersihkan area hasil dan warna
    outputBox.innerHTML = "<p id='labelHasil'>Hasil perhitungan akan muncul di sini.</p>";
    outputBox.style.backgroundColor = "#e9ecef";
};

// 4. Event Listener
btn.addEventListener("click", hitungTotal);
btnReset.addEventListener("click", resetForm);