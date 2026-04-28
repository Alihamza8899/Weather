let WeatherDetail = () => {
  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="flex justify-around w-full text-yellow-400 text-lg font-semibold ">
        <h1>
          <i className="fa-solid fa-location-dot text-white"></i>London
        </h1>
        <h1>2026,23 tues</h1>
      </div>
      <div className="flex justify-around items-center w-full pt-4">
        <img src="https://openweathermap.org/img/wn/04d@2x.png" alt="weather" />
        <h1 className="text-5xl font-bold">21°C</h1>
      </div>
      <div className="flex justify-around w-full">
        <h1>Clouds</h1>
        <h1>Overcast Clouds</h1>
      </div>
    </div>
  );
};
export default WeatherDetail;
