// ================= MAIN FUNCTION =================
function startApp() {
     document.getElementById("result").innerHTML = "Loading...";

    let crop = document.getElementById("crop").value;

navigator.geolocation.getCurrentPosition(async (pos) => {

    let lat = pos.coords.latitude;
    let lon = pos.coords.longitude;

    try {

        // 🌍 WEATHER API
        let weatherKey = "52c6c7109679e1dd1ef10b4734e63e23";

        let weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`;

        let wres = await fetch(weatherURL);
        let wdata = await wres.json();

        let temp = wdata.main.temp;
        let weather = wdata.weather[0].description;

        // 📍 GPS → VILLAGE NAME (THIS IS YOUR NEW PART)
        let geoURL =
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;

        let gres = await fetch(geoURL);
        let gdata = await gres.json();

        let village =
            gdata.address.village ||
            gdata.address.town ||
            gdata.address.city ||
            gdata.address.municipality ||
            "Unknown Location";

        let crop = document.getElementById("crop").value;

        let suggestion = getCropSuggestion(temp);
        let market = getMarketPrice(crop);

        document.getElementById("result").innerHTML = `
            <b>📍 Village:</b> ${village}<br><br>

            🌦 Weather: ${weather}<br>
            🌡 Temp: ${temp}°C<br><br>

            🌾 Crop: ${crop}<br>
            🧠 Suggestion: ${suggestion}<br><br>

            📊 Market Price:<br>
            ${market}
        `;

    } catch (err) {
        document.getElementById("result").innerHTML =
            "⚠ Error fetching data";
    }

}, () => {
    document.getElementById("result").innerHTML =
        "❌ Please enable GPS location";
});
}
// ================= CROP SUGGESTION =================
function getCropSuggestion(temp) {

    if (temp < 20) return "Wheat / Gram";
    if (temp < 30) return "Rice / Maize";
    return "Cotton / Groundnut";
}


// ================= MARKET (MANUAL - NO API) =================
function getMarketPrice(crop) {

    let data = {
        rice: "₹2200 - ₹2600 (tanuku)",
        wheat: "₹2000 - ₹2400 (AP)",
        maize: "₹1800 - ₹2100",
        cotton: "₹5500 - ₹6500",
        lemon: "₹3000 - ₹4000"
    };

    return data[crop] || "Data not available";
}
