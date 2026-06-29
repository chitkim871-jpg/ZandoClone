import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center border rounded  py-2 bg-white shadow-sm w-50 max-w-md"
    >
      <FaSearch className="text-gray-400 mr-2" />

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search "
        className="items-center w-full outline-none text-sm"
      />

      
    </form> 
  );
}