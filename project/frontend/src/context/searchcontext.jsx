import React, { Children } from "react";
import { createContext, useState } from "react";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [search, setSearch] = useState("");

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
};


// eslint-disable-next-line react-refresh/only-export-components
export const useSearch = () => {
  return React.useContext(SearchContext);
};

export default SearchContext;
// import
//todo---- protected route... authcontext, sorting in home page, hosting
// todo----drop down on the filter button, categorise...  add frontend to backend..., edit profile in profile page...  
// todo---- order history page... add address in checkout page... optional
// add payment gateway... 
// todo---- design homepage
// 