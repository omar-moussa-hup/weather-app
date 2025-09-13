let citySearchInput = document.getElementById('citySearch');
let weatherCards = document.getElementById('weatherCards');

citySearchInput.addEventListener('input', async (event) => {
    let city = event.target.value;
    if (city.length > 0) {
        await getWeather(city);
    } else {
        weatherCards.innerHTML = '';
    }
});

async function getWeather(city) {
    let apiKey = 'b73111a9fc5a4e4a890162753241312';
    let url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`;

    try {
        let response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        if (!data.forecast) {
            weatherCards.innerHTML = '<p>No data available for this city.</p>';
            return;
        }

        let forecast = data.forecast.forecastday;
        weatherCards.innerHTML = weatherCards.innerHTML = forecast.map((day, index) => `
        <div class="col-12 col-md-4 mb-4">
          <div class="card border-warning text-white bg-dark">
            <div class="card-header text-center bg-black">
              ${getDayName(index)}<br />
              ${day.date}
            </div>
            <div class="card-body">
              <h5 class="card-title text-center">${city}</h5>
              <p class="card-text text-center h3">${day.day.avgtemp_c}°C</p>
              <img src="https:${day.day.condition.icon}" class="mx-auto d-block" alt="Weather Icon">
              <p class="text-center text-success">${day.day.condition.text}</p>
              <div class="d-flex justify-content-between mt-3">
                <div class="text-center">
                  <img src="IMAGES/icon-umberella@2x.png" width="20%" alt="">
                  <p class="my-auto">${day.day.daily_chance_of_rain}%</p>
                </div>
                <div class="text-center">
                  <img src="IMAGES/icon-wind@2x.png" width="20%" alt="">
                  <p class="my-auto">${day.day.maxwind_kph} km/h</p>
                </div>
                <div class="text-center">
                  <img src="IMAGES/icon-compass@2x.png" width="20%" alt="">
                  <p class="my-auto">${day.day.wind_dir}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `).join('');

    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherCards.innerHTML = '<p>Failed to fetch weather data.</p>';
    }
}

function getDayName(index) {
    const days = ['Today', 'Tomorrow', 'Day after tomorrow'];
    return days[index] || 'Day ' + (index + 1);
}