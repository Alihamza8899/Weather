let Card = () => {
  return (
    <div className="m-2 min-w-[12rem] md:w-[30%] min-h-[13rem] rounded-md p-2 bg-gradient-to-br from-[#42275a] to-[#734b6d]">
      <h1 className="p-2">Monday</h1>
      <div className="w-full flex justify-center ">
        <img
          src={`https://openweathermap.org/img/wn/02d@2x.png`}
          alt={`weather`}
        />
      </div>
      <h1 className="text-3xl font-bold text-center">38°C</h1>
    </div>
  );
};
export default Card;
