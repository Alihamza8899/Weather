import Card from "./Card";

let This_week = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold p-4">This Week</h1>
      <div className="flex overflow-x-auto  ">
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
      <button></button>
    </div>
  );
};
export default This_week;
