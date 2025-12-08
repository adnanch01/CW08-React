import { useState } from "react";
import List from "./List.jsx";

function FilteredList({ items }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType = type === "All" || item.type === type;

    return matchesSearch && matchesType;
  });

  return (
    <div>
      <h2>Produce Filter</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setType(e.target.value)}>
        <option>All</option>
        <option>Fruit</option>
        <option>Vegetable</option>
      </select>

      <List items={filteredItems} />
    </div>
  );
}

export default FilteredList;
