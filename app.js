const apiKey = "8db8b9980bdf710ed87fe64cb398c3fc"; // Replace with your OpenWeatherMap key
const city = "London";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)
  .then(response => {
    const data = response.data;
    displayWeather(data);
  })
  .catch(error => {
    console.error("Error fetching weather data:", error);
  });

function displayWeather(data) {
  const weatherDiv = document.getElementById("weather");
  weatherDiv.innerHTML = `
    <h2>${data.name}</h2>
    <p>${data.main.temp}°C</p>
    <p>${data.weather[0].description}</p>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">
  `;
}
