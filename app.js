const API_KEY = 'b3aae0de6999cb5966237cf310cad9dc';
const RECENT_KEY = 'recentCities';
const MAX_RECENT = 5;

// Get DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const weatherInfoEl = document.getElementById('weatherInfo');
const cityNameEl = document.getElementById('cityName');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const pressureEl = document.getElementById('pressure');

// Helper functions
function showLoading() { loadingEl.classList.remove('hidden'); }
function hideLoading() { loadingEl.classList.add('hidden'); }
function showError(msg) { 
  errorEl.textContent = msg; 
  errorEl.classList.remove('hidden'); 
}
function hideError() { errorEl.classList.add('hidden'); }
function showWeather() { weatherInfoEl.classList.remove('hidden'); }
function hideWeather() { weatherInfoEl.classList.add('hidden'); }

// Recent Searches
function saveRecentSearch(city) {
  let recent = JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
  recent = recent.filter(c => c.toLowerCase() !== city.toLowerCase());
  recent.unshift(city);
  recent = recent.slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  renderRecentSearches();
}

function renderRecentSearches() {
  const recent = JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
  const container = document.getElementById('recentList');
  const section = document.getElementById('recentSearches');
  
  if (!container || !section) return; // This fixes your null error
  
  if (recent.length === 0) {
    section.classList.add('hidden');
    return;
  }
  
  section.classList.remove('hidden');
  container.innerHTML = recent.map(city => 
    `<button onclick="searchCity('${city}')">${city}</button>`
  ).join('');
}

function searchCity(city) {
  cityInput.value = city;
  getWeather(city);
}

// Main weather function
async function getWeather(city) {
  showLoading();
  hideError();
  hideWeather();
  
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(response.status === 401 ? 'API key not active yet' : 'City not found');
    }
    
    const data = await response.json();
    
    cityNameEl.textContent = data.name;
    temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionEl.textContent = data.weather[0].description;
    feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${data.wind.speed} m/s`;
    pressureEl.textContent = `${data.main.pressure} hPa`;
    
    saveRecentSearch(data.name);
    showWeather();
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoading();
  }
}

// Event listeners
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
  }
});

// Load recent searches on page load
document.addEventListener('DOMContentLoaded', renderRecentSearches);