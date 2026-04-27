let WeatherDetail = () => {
  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="flex justify-around w-full text-yellow-400 text-lg font-semibold ">
        <h1>London</h1>
        <h1>2026,23 tues</h1>
      </div>
      <div className="flex justify-around items-center w-full">
        <img src="https://openweathermap.org/img/wn/02d@2x.png" alt="weather" />
        <h1 className="text-3xl font-bold">21' C</h1>
      </div>
    </div>
  );
};
export default WeatherDetail;
