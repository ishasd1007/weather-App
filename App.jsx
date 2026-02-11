import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState({
    temperature: '',
    description: '',
    main: ''
  });
  const API_KEY = import.meta.env.VITE_APP_KEY;
  console.log('API KEY:', API_KEY);

  const handleSearch = async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData({
          temperature: data.main.temp,
          description: data.weather[0].description,
          main: data.weather[0].main
        });
      } else {
        alert('City Not Found!');
      }
    } catch (err) {
      console.error('Error fetching weather data:', err);
      alert('Error fetching weather data');
    }
  };
  const getBackgroundClass = (main) => {
    switch(main){
      case 'Clear': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'Clouds': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'Rain': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'Snow': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
       default: return 'bg-gradient-to-r from-indigo-400 to-purple-600';

    };
  };
return (
    <div className={`min-h-screen flex items-center justify-center ${getBackgroundClass(weatherData.main)}`}>
      <div className="max-w-sm p-6 bg-white bg-opacity-30 backdrop-blur-md rounded-lg shadow-md text-center">
        <SearchBar city={city} setCity={setCity} handleSearch={handleSearch} />
        {weatherData.main && (
          <WeatherCard
            cityName={city}
            temperature={weatherData.temperature}
            description={weatherData.description}
            main={weatherData.main}
          />
        )}
      </div>
    </div>
  );
};
export default App;








