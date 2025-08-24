import React, { useState, useEffect } from "react";
import "./CountriesSearch.css";

const CountriesSearch = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const apiUrl =
      "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        // console.log("Countries API data:", data);
    //   data.forEach((country) => {
    //     console.log(`Country: ${country.common}, Flag: ${country.flag}`);
    //   });
    console.log("First country object:", data[0]);
      
        setCountries(data);
        
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);

      });
  }, []);

  // filter countries by search input
  const filteredCountries = countries.filter((country) =>
    country.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Search Country</h1>

      {/* Search bar */}
      <input className="searchBar"
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        
      />

        <div className="countriesGrid">

            {filteredCountries.map((country, index) => (
              <div className="countryCard" key={index}>
                {/* ✅ img tag for flag */}
                 <img src={country.png} alt={country.common} />
            <p>{country.common}</p>
              </div>
            ))}

        </div>
    </div>
  );
};

export default CountriesSearch;
