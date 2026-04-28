import This_week from "./This_week";
import WeatherComponent from "./WeatherComponent";

let MainPage = () => {
  return (
    <div className="min-w-[65%] bg-[rgba(255,255,255,0.1)] m-4 rounded-lg text-white">
      <WeatherComponent />
      <This_week />
    </div>
  );
};
export default MainPage;
