    // ==== DATA CUACA DUMMY ====
    const weatherData = {
      Jakarta: { temperature: 30, condition: "Cerah" },
      Bandung: { temperature: 25, condition: "Hujan Ringan" },
      Surabaya: { temperature: 33, condition: "Panas Terik" },
      Samarinda: { temperature: 28, condition: "Mendung" },
    };

    // ==== TAMPILKAN DATA CUACA ====
    function showWeather() {
      const city = document.getElementById("cityInput").value.trim();
      const rainContainer = document.querySelector(".rain");
      rainContainer.innerHTML = ""; // hapus hujan lama

      if (weatherData[city]) {
        const { temperature, condition } = weatherData[city];
        console.clear();
        console.log(`Kota: ${city}`);
        console.log(`Suhu: ${temperature}°C`);
        console.log(`Kondisi: ${condition}`);

        // kalau mendung atau hujan → tampilkan hujan
        if (condition.includes("Hujan") || condition === "Mendung") {
          createRain();
        }
      } else {
        console.clear();
        console.log(`Data cuaca untuk "${city}" tidak ditemukan.`);
      }
    }

    // ==== FUNGSI BUAT HUJAN ====
    function createRain() {
      const rainContainer = document.querySelector(".rain");
      const totalDrops = 150;

      for (let i = 0; i < totalDrops; i++) {
        const drop = document.createElement("div");
        drop.classList.add("drop");

        // posisi & durasi acak
        drop.style.left = `${Math.random() * 100}vw`;
        drop.style.animationDuration = `${0.5 + Math.random() * 1.5}s`;
        drop.style.animationDelay = `${Math.random() * 2}s`;

        rainContainer.appendChild(drop);
      }
    }

    // tampilkan hujan default biar kelihatan dulu
    createRain();