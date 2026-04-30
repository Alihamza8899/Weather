import This_week from "./This_week";
import WeatherComponent from "./WeatherComponent";

let MainPage = () => {
  return (
    <div className="w-full md:min-w-[65%] bg-[rgba(255,255,255,0.1)] my-4 rounded-lg text-white min-h-[95%]">
      <WeatherComponent />
      <This_week />
    </div>
  );
};
export default MainPage;
