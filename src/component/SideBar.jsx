import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useEffect } from "react";

let SideBar = () => {
  let { weatherData } = useContext(UserContext);

  console.log(weatherData);

  return (
    <div className="w-[30%] bg-blue-400">
      <div className="text-center">
        <h1 className="m-4 p-2 text-2xl font-bold ">WeatherChecker</h1>
      </div>
      <div className="p-4">
        <input
          type="text"
          className="border border-zinc-500 rounded-l-md w-[auto]"
        />
        <button className="text-lg px-[12px] py-[5px] bg-yellow-400">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </div>
  );
};
export default SideBar;
