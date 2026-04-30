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

  let fetchData = async () => {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${searchData}&APPID=b41899846bf573e0d962307a16303453`
    );
    let data = await response.json();
    setWeatherData(data);
    console.log(weatherData);
  };
  useEffect(() => {
    fetchData();
  }, [isSearch]);

  return (
    <UserContext.Provider
      value={{ weatherData, searchData, setSearchData, setIsSearch, fetchData }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
