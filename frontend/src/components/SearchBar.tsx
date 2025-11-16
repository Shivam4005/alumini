import { FaSearch, FaFilter } from "react-icons/fa";
import "../css/Searchbar.css";

const SearchBar: React.FC = () => {
  return (
    <div className="searchbar">
      <div className="search-input">
        <FaSearch className="icon" />
        <input type="text" placeholder="Search alumni by name or profession..." />
      </div>
      <button className="filter-btn">
        <FaFilter /> Filters
      </button>
    </div>
  );
};

export default SearchBar;
