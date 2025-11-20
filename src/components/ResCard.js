

const ResturantCard = (resData) => {
  console.log(resData)
const {name,cuisines,
avgRating,
costForTwo,deliverytime} = resData.resData.data
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src="https://www.shutterstock.com/image-vector/illustration-pizza-isolated-on-white-260nw-2501952971.jpg"
        alt="Food"
      />
      <h3>{name} - Name</h3>
      <h4>{cuisines.map((data)=>data)} - Cusine</h4>
      <h4>{
avgRating} - avgrating</h4>
      <h4>{
costForTwo} - cost for two</h4>
       <h4>{deliverytime} - delivery time</h4>
    </div>
  );
};


export default ResturantCard