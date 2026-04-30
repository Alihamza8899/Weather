import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useEffect } from "react";
import WeatherDetail from "./WeatherDetail";

let SideBar = () => {
  let { weatherData, searchData, setSearchData, setIsSearch, fetchData } =
    useContext(UserContext);

  useEffect(() => {
    let handleEnter = (e) => {
      if (e.key == "Enter") {
        setIsSearch(true);
      }
    };
    document.addEventListener("keypress", handleEnter);
    return () => document.removeEventListener("keypress", handleEnter);
  }, [searchData]);
  console.log(weatherData);

  return (
    <div className=" w-full md:w-[30%] bg-[rgba(255,255,255,0.1)] md:m-4 rounded-lg">
      <div className="w-full flex justify-center">
        <h1 className="m-4 p-2 text-3xl font-bold text-yellow-400 ">
          WeatherChecker
        </h1>
      </div>
      <div className="p-4 text-white transition-all duration-300 ease-in-out hover:scale-110">
        <input
          type="text"
          className="bg-[#42275a]  rounded-l-full min-w-[80%] h-[39px] outline-none  pl-4"
          value={searchData}
          onChange={(e) => setSearchData(e.target.value)}
        />
        <button
          onClick={() => fetchData()}
          className=" outline-none text-lg px-[12px] py-[5px] bg-[#42275a] text-white rounded-r-full"
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
      <WeatherDetail />
    </div>
  );
};
export default SideBar;
