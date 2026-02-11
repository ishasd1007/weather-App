import React from 'react';
import { WiDaySunny, WiCloudy, WiRain, WiSnow } from 'react-icons/wi';

const WeatherCard = ({ cityName, temperature, description, main }) => {

  if (!main) {
    return null;  
  }

  const getWeatherIcon = (main) => {
    switch(main){
      case 'Clear': return <WiDaySunny size={60}/>;
      case 'Clouds': return <WiCloudy size={60}/>;
      case 'Rain': return <WiRain size={60}/>;
      case 'Snow': return <WiSnow size={60}/>;
      default:  return <WiDaySunny size={60}/>;
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 bg-white rounded-lg shadow-md text-center">
      <h2 className="text-2xl font-semibold mb-2">{cityName}</h2>
      <p className="text-4xl font-bold text-blue-600 mb-2">{temperature}°C</p>
      <p className="text-gray-700 capitalize">{description}</p>
      
      <div className="text-6xl">
        {getWeatherIcon(main)}
      </div>
    </div>
  );
};

export default WeatherCard;


