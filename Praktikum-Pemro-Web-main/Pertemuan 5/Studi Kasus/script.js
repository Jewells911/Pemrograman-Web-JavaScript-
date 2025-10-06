// Simulasi data cuaca
const weatherData = {
  "Jakarta": {
    temperature: 30,
    condition: "Cerah"
  },
  "Bandung": {
    temperature: 25,
    condition: "Hujan Ringan"
  },
  "Surabaya": {
    temperature: 33,
    condition: "Panas Terik"
  },
  "Samarinda": {
    temperature: 28,
    condition: "Mendung"
  }
};

function checkWeather() {
  const city = document.getElementById("cityInput").value;
  if (weatherData[city]) {
    console.log(`Cuaca di ${city}:`);
    console.log(`Suhu: ${weatherData[city].temperature}°C`);
    console.log(`Kondisi: ${weatherData[city].condition}`);
  } else {
    console.log(`Data cuaca untuk kota ${city} tidak tersedia.`);
  }
}
