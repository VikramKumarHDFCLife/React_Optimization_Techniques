import React, { memo } from 'react';

// Memoized SearchAndFilter component to prevent unnecessary re-renders
const SearchAndFilter = memo(({ 
  searchTerm, 
  onSearchChange, 
  onAddUser, 
  totalUsers 
}) => {
  return (
    <div className="controls">
      <input
        type="text"
        placeholder="Search users by name, email, or username..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      
      <button
        onClick={onAddUser}
        className="add-user-btn"
      >
        Add New User
      </button>
      
      <div className="user-count">
        {totalUsers} user{totalUsers !== 1 ? 's' : ''} found
      </div>
    </div>
  );
});

SearchAndFilter.displayName = 'SearchAndFilter';

export default SearchAndFilter;
