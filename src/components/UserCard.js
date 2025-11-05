import React, { memo, useCallback } from 'react';

// Memoized UserCard component to prevent unnecessary re-renders
const UserCard = memo(({ user, isSelected, onSelect }) => {
  // Use useCallback to memoize the click handler
  const handleClick = useCallback(() => {
    onSelect(user.id);
  }, [user.id, onSelect]);

  return (
    <div
      className={`user-card ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      <h3>{user.name}</h3>
      <div className="username">@{user.username}</div>
      <div className="email">{user.email}</div>
      {user.company && (
        <div className="company">
          {typeof user.company === 'string' ? user.company : user.company.name}
        </div>
      )}
    </div>
  );
});

UserCard.displayName = 'UserCard';

export default UserCard;
