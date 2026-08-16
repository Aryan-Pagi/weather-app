# Weather App

A simple weather application built with HTML, CSS, and JavaScript. It lets users enter a city name and fetch real-time weather data from the OpenWeatherMap API.

## Overview

This project is a beginner-friendly web app that demonstrates how to:

- fetch data from a public API
- handle form input in JavaScript
- update the DOM dynamically
- display weather information like temperature, humidity, wind speed, and sky condition
- show a weather icon for the current condition

The app is designed to be lightweight and easy to understand, making it a good project for practicing front-end development and API integration.

## Features

- Search weather by city name
- Display current temperature in Celsius
- Show weather condition like clear sky, clouds, rain, etc.
- Display humidity percentage
- Display wind speed
- Show weather icon from OpenWeatherMap
- Error handling for invalid city names or empty input
- Loading state while fetching data

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- OpenWeatherMap API

## Project Structure

```bash
weatherApplication/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. The user enters a city name in the search box.
2. The form is submitted and the app validates the input.
3. A request is sent to the OpenWeatherMap API with the city name and API key.
4. The response is processed and displayed on the page.
5. The app updates the UI with:
   - city name
   - temperature
   - humidity
   - wind speed
   - weather condition
   - weather icon

## Setup Instructions

### 1. Clone or download the project

```bash
git clone <your-repository-url>
```

Or download the folder manually and open it in your code editor.

### 2. Get an API key

Create an account at:

https://openweathermap.org/

Then generate your free API key.

### 3. Add your API key

Open the file `script.js` and update the value of `API_KEY`:

```javascript
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
```

### 4. Run the app

You can simply open `index.html` in your browser.

If you want to use a local development server, you can also run a simple server in the project folder:

```bash
python -m http.server 8000
```

Then open:

```bash
http://localhost:8000
```

## Usage

- Type the name of a city in the input box.
- Press the search button or hit Enter.
- The app will fetch and display the current weather for that city.

## Example

If you search for `London`, the app will show:

- city name: London
- temperature: 18°C
- sky: clear sky
- humidity: 60%
- wind: 4.1 m/s

## Important Note for GitHub

This project currently stores the API key directly inside `script.js`.

Before uploading to a public GitHub repository, it is strongly recommended to remove the hardcoded API key and use a safer method such as:

- environment variables
- a separate config file ignored by Git
- a `.env` file (for backend-based apps)

For a front-end-only app like this one, a simple local config file is often used, but make sure the key is not committed publicly.

## Future Improvements

- Add a dark/light theme toggle
- Show multi-day forecast
- Search by ZIP code or country code
- Add a loading spinner animation
- Improve mobile responsiveness
- Store recent searches
- Add unit switching between Celsius and Fahrenheit

## License

This project is for learning and personal use. You can modify and reuse it as needed.

## Author

Built as a beginner JavaScript project for learning weather API integration and front-end development.
