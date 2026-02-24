function SearchBar({ searchText, onSearchChange }) {
  return (
    <label className="search-bar" htmlFor="search-user">
      <span>Search by name</span>
      <input
        id="search-user"
        type="text"
        placeholder="Type a name..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
