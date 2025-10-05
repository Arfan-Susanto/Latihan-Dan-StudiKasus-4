function cekKelulusan() {
    console.clear();
    let nilai = document.getElementById("nilai").value;

    if (nilai === "") {
        console.log("⚠️ Silahkan masuk nilai terlebih dahulu.");
        return;
    }

    nilai = parseInt(nilai);

    if (nilai >= 70) {
        console.log("Nilai anda:", nilai, "→ Status: Lulus ✅");
     } else {
            console.log("Nilai anda:", nilai, "→ Status: Tidak Lulus ❌");
        }
    }