import React, { useState, useEffect } from 'react';
import './experiments.css';

// Mock weather data
const mockWeatherData = {
  'New York': {
    current: {
      location: 'New York, NY',
      temperature: 22,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      pressure: 1013,
      uvIndex: 6,
      visibility: 10,
      icon: '⛅'
    },
    forecast: [
      { day: 'Today', high: 25, low: 18, condition: 'Partly Cloudy', icon: '⛅', precipitation: 20 },
      { day: 'Tomorrow', high: 28, low: 20, condition: 'Sunny', icon: '☀️', precipitation: 0 },
      { day: 'Wednesday', high: 24, low: 16, condition: 'Rainy', icon: '🌧️', precipitation: 80 },
      { day: 'Thursday', high: 26, low: 19, condition: 'Cloudy', icon: '☁️', precipitation: 10 },
      { day: 'Friday', high: 29, low: 22, condition: 'Sunny', icon: '☀️', precipitation: 5 },
      { day: 'Saturday', high: 27, low: 21, condition: 'Partly Cloudy', icon: '⛅', precipitation: 15 },
      { day: 'Sunday', high: 23, low: 17, condition: 'Thunderstorm', icon: '⛈️', precipitation: 90 }
    ],
    hourly: [
      { time: '12:00', temp: 22, condition: 'Partly Cloudy', icon: '⛅' },
      { time: '13:00', temp: 24, condition: 'Sunny', icon: '☀️' },
      { time: '14:00', temp: 25, condition: 'Sunny', icon: '☀️' },
      { time: '15:00', temp: 26, condition: 'Partly Cloudy', icon: '⛅' },
      { time: '16:00', temp: 25, condition: 'Cloudy', icon: '☁️' },
      { time: '17:00', temp: 23, condition: 'Cloudy', icon: '☁️' },
      { time: '18:00', temp: 21, condition: 'Partly Cloudy', icon: '⛅' },
      { time: '19:00', temp: 20, condition: 'Clear', icon: '🌙' }
    ]
  },
  'London': {
    current: {
      location: 'London, UK',
      temperature: 15,
      condition: 'Rainy',
      humidity: 80,
      windSpeed: 8,
      pressure: 1008,
      uvIndex: 2,
      visibility: 6,
      icon: '🌧️'
    },
    forecast: [
      { day: 'Today', high: 17, low: 12, condition: 'Rainy', icon: '🌧️', precipitation: 85 },
      { day: 'Tomorrow', high: 19, low: 14, condition: 'Cloudy', icon: '☁️', precipitation: 30 },
      { day: 'Wednesday', high: 21, low: 15, condition: 'Partly Cloudy', icon: '⛅', precipitation: 20 },
      { day: 'Thursday', high: 18, low: 13, condition: 'Rainy', icon: '🌧️', precipitation: 70 },
      { day: 'Friday', high: 20, low: 16, condition: 'Sunny', icon: '☀️', precipitation: 10 },
      { day: 'Saturday', high: 22, low: 17, condition: 'Partly Cloudy', icon: '⛅', precipitation: 25 },
      { day: 'Sunday', high: 19, low: 14, condition: 'Cloudy', icon: '☁️', precipitation: 40 }
    ],
    hourly: [
      { time: '12:00', temp: 15, condition: 'Rainy', icon: '🌧️' },
      { time: '13:00', temp: 16, condition: 'Rainy', icon: '🌧️' },
      { time: '14:00', temp: 17, condition: 'Cloudy', icon: '☁️' },
      { time: '15:00', temp: 16, condition: 'Cloudy', icon: '☁️' },
      { time: '16:00', temp: 15, condition: 'Rainy', icon: '🌧️' },
      { time: '17:00', temp: 14, condition: 'Rainy', icon: '🌧️' },
      { time: '18:00', temp: 13, condition: 'Cloudy', icon: '☁️' },
      { time: '19:00', temp: 12, condition: 'Cloudy', icon: '☁️' }
    ]
  },
  'Tokyo': {
    current: {
      location: 'Tokyo, Japan',
      temperature: 28,
      condition: 'Sunny',
      humidity: 55,
      windSpeed: 6,
      pressure: 1020,
      uvIndex: 8,
      visibility: 15,
      icon: '☀️'
    },
    forecast: [
      { day: 'Today', high: 30, low: 24, condition: 'Sunny', icon: '☀️', precipitation: 0 },
      { day: 'Tomorrow', high: 32, low: 26, condition: 'Sunny', icon: '☀️', precipitation: 5 },
      { day: 'Wednesday', high: 29, low: 23, condition: 'Partly Cloudy', icon: '⛅', precipitation: 15 },
      { day: 'Thursday', high: 27, low: 21, condition: 'Rainy', icon: '🌧️', precipitation: 75 },
      { day: 'Friday', high: 25, low: 19, condition: 'Thunderstorm', icon: '⛈️', precipitation: 95 },
      { day: 'Saturday', high: 28, low: 22, condition: 'Cloudy', icon: '☁️', precipitation: 30 },
      { day: 'Sunday', high: 31, low: 25, condition: 'Sunny', icon: '☀️', precipitation: 0 }
    ],
    hourly: [
      { time: '12:00', temp: 28, condition: 'Sunny', icon: '☀️' },
      { time: '13:00', temp: 29, condition: 'Sunny', icon: '☀️' },
      { time: '14:00', temp: 30, condition: 'Sunny', icon: '☀️' },
      { time: '15:00', temp: 30, condition: 'Sunny', icon: '☀️' },
      { time: '16:00', temp: 29, condition: 'Partly Cloudy', icon: '⛅' },
      { time: '17:00', temp: 28, condition: 'Partly Cloudy', icon: '⛅' },
      { time: '18:00', temp: 26, condition: 'Clear', icon: '🌙' },
      { time: '19:00', temp: 25, condition: 'Clear', icon: '🌙' }
    ]
  }
};

const Experiment7 = () => {
  const [currentLocation, setCurrentLocation] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(['New York', 'London']);
  const [searchQuery, setSearchQuery] = useState('');
  const [unit, setUnit] = useState('celsius');
  const [activeTab, setActiveTab] = useState('current');

  const availableLocations = Object.keys(mockWeatherData);

  useEffect(() => {
    fetchWeatherData(currentLocation);
  }, [currentLocation]);

  const fetchWeatherData = async (location) => {
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setWeatherData(mockWeatherData[location] || null);
      setLoading(false);
    }, 500);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const location = availableLocations.find(loc => 
      loc.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (location) {
      setCurrentLocation(location);
      setSearchQuery('');
    }
  };

  const addToFavorites = (location) => {
    if (!favorites.includes(location)) {
      setFavorites([...favorites, location]);
    }
  };

  const removeFromFavorites = (location) => {
    setFavorites(favorites.filter(fav => fav !== location));
  };

  const convertTemp = (temp) => {
    if (unit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32);
    }
    return temp;
  };

  const getUnitSymbol = () => unit === 'celsius' ? '°C' : '°F';

  if (loading) {
    return (
      <div className="experiment7">
        <div className="experiment-container">
          <h1 className="experiment-title">Experiment 7: Weather Application</h1>
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="experiment7">
        <div className="experiment-container">
          <h1 className="experiment-title">Experiment 7: Weather Application</h1>
          <div className="error-state">
            <p>Weather data not available for this location.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="experiment7">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 7: Weather Application</h1>
        <p className="experiment-description">
          Comprehensive weather app with location search, favorites, forecasts, and unit conversion
        </p>
      </div>

      <div className="weather-app">
        <div className="weather-header">
          <div className="search-section">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a city..."
                className="search-input"
              />
              <button type="submit" className="search-btn">
                🔍
              </button>
            </form>
            
            <div className="unit-toggle">
              <button
                className={`unit-btn ${unit === 'celsius' ? 'active' : ''}`}
                onClick={() => setUnit('celsius')}
              >
                °C
              </button>
              <button
                className={`unit-btn ${unit === 'fahrenheit' ? 'active' : ''}`}
                onClick={() => setUnit('fahrenheit')}
              >
                °F
              </button>
            </div>
          </div>

          <div className="favorites-section">
            <h3>Favorites</h3>
            <div className="favorites-list">
              {favorites.map(location => (
                <div key={location} className="favorite-item">
                  <button
                    onClick={() => setCurrentLocation(location)}
                    className={`favorite-btn ${currentLocation === location ? 'active' : ''}`}
                  >
                    {location}
                  </button>
                  <button
                    onClick={() => removeFromFavorites(location)}
                    className="remove-favorite"
                  >
                    ×
                  </button>
                </div>
              ))}
              {!favorites.includes(currentLocation) && (
                <button
                  onClick={() => addToFavorites(currentLocation)}
                  className="add-favorite"
                >
                  + Add {currentLocation}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="weather-tabs">
          <button
            className={`tab-btn ${activeTab === 'current' ? 'active' : ''}`}
            onClick={() => setActiveTab('current')}
          >
            Current Weather
          </button>
          <button
            className={`tab-btn ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            7-Day Forecast
          </button>
          <button
            className={`tab-btn ${activeTab === 'hourly' ? 'active' : ''}`}
            onClick={() => setActiveTab('hourly')}
          >
            Hourly Forecast
          </button>
        </div>

        <div className="weather-content">
          {activeTab === 'current' && (
            <div className="current-weather">
              <div className="current-main">
                <div className="current-temp">
                  <span className="temp-value">
                    {convertTemp(weatherData.current.temperature)}
                  </span>
                  <span className="temp-unit">{getUnitSymbol()}</span>
                </div>
                <div className="current-condition">
                  <div className="condition-icon">
                    {weatherData.current.icon}
                  </div>
                  <div className="condition-text">
                    {weatherData.current.condition}
                  </div>
                </div>
              </div>
              
              <div className="current-location">
                <h2>{weatherData.current.location}</h2>
                <p>{new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
              </div>

              <div className="current-details">
                <div className="detail-item">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{weatherData.current.humidity}%</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">{weatherData.current.windSpeed} km/h</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Pressure</span>
                  <span className="detail-value">{weatherData.current.pressure} hPa</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">UV Index</span>
                  <span className="detail-value">{weatherData.current.uvIndex}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Visibility</span>
                  <span className="detail-value">{weatherData.current.visibility} km</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'forecast' && (
            <div className="forecast-weather">
              <h3>7-Day Forecast</h3>
              <div className="forecast-list">
                {weatherData.forecast.map((day, index) => (
                  <div key={index} className="forecast-item">
                    <div className="forecast-day">{day.day}</div>
                    <div className="forecast-icon">{day.icon}</div>
                    <div className="forecast-condition">{day.condition}</div>
                    <div className="forecast-temps">
                      <span className="high-temp">
                        {convertTemp(day.high)}{getUnitSymbol()}
                      </span>
                      <span className="low-temp">
                        {convertTemp(day.low)}{getUnitSymbol()}
                      </span>
                    </div>
                    <div className="forecast-precipitation">
                      💧 {day.precipitation}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'hourly' && (
            <div className="hourly-weather">
              <h3>24-Hour Forecast</h3>
              <div className="hourly-list">
                {weatherData.hourly.map((hour, index) => (
                  <div key={index} className="hourly-item">
                    <div className="hourly-time">{hour.time}</div>
                    <div className="hourly-icon">{hour.icon}</div>
                    <div className="hourly-temp">
                      {convertTemp(hour.temp)}{getUnitSymbol()}
                    </div>
                    <div className="hourly-condition">{hour.condition}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="weather-info">
          <div className="app-features">
            <h3>Weather App Features</h3>
            <ul>
              <li>✓ Real-time weather conditions</li>
              <li>✓ 7-day weather forecast</li>
              <li>✓ 24-hour hourly forecast</li>
              <li>✓ Location search functionality</li>
              <li>✓ Favorite locations management</li>
              <li>✓ Temperature unit conversion (°C/°F)</li>
              <li>✓ Detailed weather metrics</li>
              <li>✓ Responsive design</li>
            </ul>
          </div>

          <div className="available-locations">
            <h3>Available Locations</h3>
            <div className="location-list">
              {availableLocations.map(location => (
                <button
                  key={location}
                  onClick={() => setCurrentLocation(location)}
                  className={`location-btn ${currentLocation === location ? 'active' : ''}`}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment7;
