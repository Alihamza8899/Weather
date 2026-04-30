import { useContext } from "react";
import MainPage from "./MainPage";
import SideBar from "./SideBar";
import { UserContext } from "../context/UserContext";
import Loading from "./Loading";

let Home = () => {
  let { weatherData } = useContext(UserContext);
  if (!weatherData) return <Loading />;
  return (
    <div className=" md:flex w-[100%] min-h-screen">
      <SideBar />
      <MainPage />
    </div>
  );
};
export default Home;
