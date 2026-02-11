import React from 'react'

const SearchBar = ({city,setCity,handleSearch}) => {
  


  return (
    <div>
      <input
      type="text"
      value={(city)}
         onChange={(e) => setCity(e.target.value)}
         placeholder= "Enter City name"
      />
      <button onClick={handleSearch} className="p-2 bg-blue-500 text-white rounded">  
       <i className="fas fa-search"></i>
      </button>
    </div>
  );
};

export default SearchBar;

