import ResturantCard from "./ResCard";
import listOfRestaurant from "../utils/mockdata";
import ShimmerUi from "./Shimmer";
import { useState } from "react";
import { useEffect } from "react";

const Body = () => {
  const [filter, setFilter] = useState(listOfRestaurant || []);

  // for Filtered Resturant creating a state
  const [onlyfiltered,setOnlyfiltered] = useState(listOfRestaurant || [])
  const [search, setSearch] = useState("");
  // When ever you state are loaded the whole components are loaded example here
  // everytime when the search text is loaded the whole component is reloaded beacuse whenever the state or props are changed reconcling happens
  // here react is re rendering the whole component but its updating only the search thing}

  const handleFilter = () => {
    const result = filter.filter((data) => {
      return data.data.avgRating > 4;
    });
    setOnlyfiltered(result);
  };

  useEffect(() => {
    console.log("render second");
    fetchData();
  }, []);

  const fetchData = async () => {
    const Data = await fetch("");
    const res = await Data.json();
    console.log(res);
    setFilter(res);
  };

  // Way Of Fetch Using the Promise
  // const fetchData = () =>{
  //   fetch('https://jsonplaceholder.typicode.com/users')
  //   .then((Data)=>{
  //     const res = Data.json()
  //     .then((res)=>{
  //       console.log(res)
  //     })
  //   })
  // }

  console.log(
    "This is render first First ui is displayed then useEffect is rendered"
  );
  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return listOfRestaurant.length == 0 ? (
    <ShimmerUi />
  ) : (
    <div className="body">
      <div className="search">
        <input
          type="type"
          className="searchBox"
          value={search}
          onChange={handleSearch}
        />
        <button
          onClick={() => {
            // Restore the card and restore the cards
            let result = listOfRestaurant.filter((data) => {
              return data.data.name
                .toLowerCase()
                .includes(search.toLowerCase());
            });
            setFilter(result);
            setOnlyfiltered(result)
          }}
        >
          Search
        </button>

        <div className="filter">
          <button className="filter-btn" onClick={handleFilter}>
            Top Resturante
          </button>
        </div>
      </div>

      <div className="res-container">
        {onlyfiltered.map((data, i) => {
          return <ResturantCard key={i} resData={data} />;
        })}
      </div>
    </div>
  );
};

export default Body;
