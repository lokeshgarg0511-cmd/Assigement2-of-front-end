const apiKey = "YOUR_API_KEY_HERE";
let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

const historyList = document.getElementById("historyList");
const weatherResult = document.getElementById("weatherResult");

function saveHistory() {
    localStorage.setItem("weatherHistory", JSON.stringify(history));
}

function renderHistory() {
    historyList.innerHTML = "";
    history.forEach(city => {
        const btn = document.createElement("button");
        btn.textContent = city;
        btn.onclick = () => getWeather(city);
        historyList.appendChild(btn);
    });
}

async function getWeather(cityName) {
    const city = cityName || document.getElementById("cityInput").value.trim();
    if (!city) return alert("Please enter a city");

    try {
        weatherResult.innerHTML = "Loading...";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            const errorData = await response.json(); throw new Error(errorData.message);
        }

        // } throw new Error("City not found");

        // const data = await response.json();

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>
            <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
            <p><strong>Weather:</strong> ${data.weather[0].description}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        `;

        if (!history.includes(data.name)) {
            history.push(data.name);
            saveHistory();
            renderHistory();
        }

    } catch (error) {
        weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}

renderHistory();