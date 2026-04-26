import MainPage from "./MainPage";
import SideBar from "./SideBar";

let Home = () => {
  return (
    <div className="flex w-[100%] h-screen">
      <SideBar />
      <MainPage />
    </div>
  );
};
export default Home;
