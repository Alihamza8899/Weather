import { useContext } from "react";
import { UserContext } from "../context/UserContext";

let WeatherDetail = () => {
  let { weatherData } = useContext(UserContext);
  const date = new Date();
  let getDirection = (deg) => {
    if (deg >= 337 || deg < 22) return "North";
    if (deg >= 22 && deg < 67) return "North East";
    if (deg >= 67 && deg < 112) return "East";
    if (deg >= 112 && deg < 157) return "South East";
    if (deg >= 157 && deg < 202) return "South";
    if (deg >= 202 && deg < 247) return "South West";
    if (deg >= 247 && deg < 292) return "West";
    return "North West";
  };
  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="flex justify-around w-full text-yellow-400 text-lg font-semibold ">
        <h1>
          <i className="fa-solid fa-location-dot text-white"></i>
          {weatherData.name}
        </h1>
        <h1>{date.toLocaleDateString()}</h1>
      </div>
      <div className="flex justify-around items-center w-full pt-4 ">
        <img
          src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
          alt={`weather${weatherData.weather[0].icon}`}
        />
        <h1 className="text-5xl font-bold">
          {(weatherData.main.temp - 273).toFixed(0)}°C
        </h1>
      </div>
      <div className="flex justify-around w-full">
        <h1>{weatherData.weather[0].main}</h1>
        <h1>{weatherData.weather[0].description}</h1>
      </div>
      <div className="flex items-center flex-col w-full py-8">
        <h1 className="text-yellow-400 text-2xl font-semibold">Wind </h1>
        <div className="flex justify-around py-6 w-full">
          <h1>{weatherData.wind.speed} m/s</h1>
          <h1>{getDirection(weatherData.wind.deg)}</h1>
        </div>
      </div>
      <div className="flex justify-around w-full">
        <div className="flex flex-col items-center w-full ">
          <h1 className="text-2xl font-semibold text-yellow-400">
            Visibility{" "}
          </h1>
          <h1 className="p-2">{weatherData.visibility / 1000} km</h1>
        </div>
        <div className="flex flex-col items-center w-full ">
          <h1 className="text-2xl font-semibold text-yellow-400">Clouds</h1>
          <h1 className="p-2">{weatherData.clouds.all} %</h1>
        </div>
      </div>
    </div>
  );
};
export default WeatherDetail;
