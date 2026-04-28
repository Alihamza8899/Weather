let WeatherDetail = () => {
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
      <div className="flex items-start flex-col w-full p-8">
        <h1 className="text-yellow-400 text-2xl font-semibold">Wind </h1>
        <div className="flex justify-around py-6 w-full">
          <h1>5.14 m/s</h1>
          <h1>{getDirection(122)}</h1>
        </div>
      </div>
      <div className="flex justify-around w-full">
        <div className="flex flex-col items-center w-full ">
          <h1 className="text-2xl font-semibold text-yellow-400">
            Visibility{" "}
          </h1>
          <h1 className="p-2">1000 m</h1>
        </div>
        <div className="flex flex-col items-center w-full ">
          <h1 className="text-2xl font-semibold text-yellow-400">Clouds</h1>
          <h1 className="p-2">100%</h1>
        </div>
      </div>
    </div>
  );
};
export default WeatherDetail;
