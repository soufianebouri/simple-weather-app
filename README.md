# Simple Weather App

A minimal, responsive weather application built with vanilla HTML, CSS, and JavaScript. Get real-time weather information for any city in the world.

## Features

✨ **Simple & Clean UI** - Minimal design focused on usability

📱 **Fully Responsive** - Works on desktop, tablet, and mobile devices

🌍 **Global Weather Data** - Search weather for any city worldwide

⚡ **Real-time Data** - Powered by OpenWeatherMap API

🔍 **Instant Search** - Search by typing and pressing Enter or clicking the button

📊 **Detailed Information** - Temperature, humidity, wind speed, pressure, and "feels like" temperature

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling and animations
- **JavaScript (Vanilla)** - Logic and API calls
- **OpenWeatherMap API** - Weather data

## Setup & Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection

### Steps

1. Clone the repository:
```bash
git clone https://github.com/soufianebouri/simple-weather-app.git
cd simple-weather-app
```

2. Open `index.html` in your web browser:
   - Double-click the file, or
   - Right-click and select "Open with" → your browser

3. **Optional:** Start a local server for better performance:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if installed)
npx http-server
```

Then visit `http://localhost:8000` in your browser.

## How to Use

1. Enter a city name in the search box
2. Press Enter or click the "Search" button
3. View the weather information for that city
4. Search for another city anytime

## API Key

This app uses the **OpenWeatherMap Free API**. The included API key is for demonstration purposes.

To use your own API key:
1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Get your free API key
3. Replace the `API_KEY` value in `script.js`

## File Structure

```
simple-weather-app/
├── index.html       # Main HTML file
├── styles.css       # Styling
├── script.js        # JavaScript logic
└── README.md        # Documentation
```

## Features Details

### Weather Information Displayed

- **City Name** - City and country code
- **Temperature** - Current temperature in Celsius
- **Description** - Weather condition (e.g., "Cloudy", "Rainy")
- **Humidity** - Moisture percentage
- **Wind Speed** - In meters per second
- **Pressure** - Atmospheric pressure in hPa
- **Feels Like** - Perceived temperature

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Limitations

- Free API tier has rate limits (1000 calls/day)
- No authentication required
- No offline support
- Uses metric units (Celsius, m/s)

## Future Enhancements

- [ ] Add Fahrenheit/Celsius toggle
- [ ] Add forecast for next 5 days
- [ ] Add geolocation support
- [ ] Add local storage for recent searches
- [ ] Add weather icons/animations
- [ ] Dark mode toggle
- [ ] Multiple language support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to:
- Fork the repository
- Create a feature branch
- Submit a pull request

## Support

If you encounter any issues, please create an issue in the repository.

## Author

Created by [soufianebouri](https://github.com/soufianebouri)
