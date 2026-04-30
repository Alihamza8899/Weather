import { useContext } from "react";
import Card from "./Card";
import { UserContext } from "../context/UserContext";
import Loading from "./Loading";

let This_week = () => {
  let { pre_weatherData } = useContext(UserContext);
  let day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  if (!pre_weatherData) return <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold p-4">Previous Week</h1>
      <div className="flex overflow-x-auto  ">
        {pre_weatherData.map((data, i) => {
          return <Card data={data} day={day[i]} />;
        })}
      </div>
      <button></button>
    </div>
  );
};
export default This_week;
