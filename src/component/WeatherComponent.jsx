import { useContext } from "react";
import "../style/style.css";
import { UserContext } from "../context/UserContext";
let WeatherComponent = () => {
  let { weatherData } = useContext(UserContext);
  return (
    <div className="flex flex-wrap justify-around min-h-[50%] ">
      <div className="box ">
        <h1 className="box_heading">Temperature</h1>
        <h1>{(weatherData.main.temp - 273).toFixed(0)}°C</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Humidity</h1>
        <h1>{weatherData.main.humidity} %</h1>
      </div>
      <div className="box ">
        <h1 className="box_heading">pressure</h1>
        <h1>{weatherData.main.pressure} hPa</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Feels Like</h1>
        <h1>{(weatherData.main.feels_like - 273).toFixed(0)}°C</h1>
      </div>

      <div className="box">
        <h1 className="box_heading">Max Temp</h1>
        <h1>{(weatherData.main.temp_max - 273).toFixed(0)}°C</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Min Temp</h1>
        <h1>{(weatherData.main.temp_min - 273).toFixed(0)}°C</h1>
      </div>
    </div>
  );
};
export default WeatherComponent;
