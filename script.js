// Weather API configuration
const API_KEY = 'b6fd43b52d1a82b4516b7e0b2d8f5c3a'; // Free tier API key from openweathermap.org
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');

// Event Listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Search weather function
async function searchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    hideAll();
    showLoading();

    try {
        const response = await fetch(
            `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            }
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    hideAll();

    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;

    weatherResult.classList.remove('hidden');
    cityInput.value = '';
}

// Show error message
function showError(message) {
    hideAll();
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

// Show loading spinner
function showLoading() {
    loadingSpinner.classList.remove('hidden');
}

// Hide all elements
function hideAll() {
    weatherResult.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loadingSpinner.classList.add('hidden');
}

// Optional: Load weather for a default city on page load
window.addEventListener('load', () => {
    // You can set a default city here
    // cityInput.value = 'London';
    // searchWeather();
});