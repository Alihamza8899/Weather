import { useState } from "react";
import { useEffect } from "react";
import { Children } from "react";
import { createContext } from "react";

//single api https://api.openweathermap.org/data/2.5/weather?q=London,uk&APPID=b41899846bf573e0d962307a16303453

const UserContext = createContext();

let UserProvider = ({ children }) => {
  let [weatherData, setWeatherData] = useState(null);
  let [searchData, setSearchData] = useState("lahore");
  let [isSearch, setIsSearch] = useState(false);
  let [pre_weatherData, setPre_WeatherData] = useState(null);

  let fetchData = async () => {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${searchData}&APPID=b41899846bf573e0d962307a16303453`
    );

    let data = await response.json();

    setWeatherData(data);
    let { lat, lon } = await data.coord;
    let date_now = Math.floor(Date.now() / 1000);
    let secondInDay = 86400;

    let fetchPreviosWeather = async () => {
      let pastData = [];
      for (let i = 1; i < 7; i++) {
        let targetDate = date_now - i * secondInDay;
        let pre_response = fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&dt=${targetDate}&APPID=b41899846bf573e0d962307a16303453`
        ).then((res) => res.json());

        pastData.push(pre_response);
      }
      try {
        let historyData = await Promise.all(pastData);
        setPre_WeatherData(historyData);
        // console.log(historyData);
      } catch (error) {
        console.log(error);
      }
    };
    fetchPreviosWeather();

    console.log(lat, lon);
  };
  useEffect(() => {
    fetchData();
  }, [isSearch]);

  return (
    <UserContext.Provider
      value={{
        weatherData,
        searchData,
        setSearchData,
        setIsSearch,
        fetchData,
        pre_weatherData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
