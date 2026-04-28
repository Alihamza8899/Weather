import "../style/style.css";
let WeatherComponent = () => {
  return (
    <div className="flex flex-wrap justify-around">
      <div className="box">
        <h1 className="box_heading">Temperature</h1>
        <h1>292</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Humidity</h1>
        <h1>2323</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">pressure</h1>
        <h1>1233</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Feels Like</h1>
        <h1>2342</h1>
      </div>

      <div className="box">
        <h1 className="box_heading">Max Temp</h1>
        <h1>233</h1>
      </div>
      <div className="box">
        <h1 className="box_heading">Min Temp</h1>
        <h1>233</h1>
      </div>
    </div>
  );
};
export default WeatherComponent;
