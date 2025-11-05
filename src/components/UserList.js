import React, { memo } from 'react';
import UserCard from './UserCard';

// Memoized UserList component
const UserList = memo(({ users, selectedUserId, onUserSelect }) => {
  if (users.length === 0) {
    return (
      <div className="no-users">
        <h3>No users found</h3>
        <p>Try adjusting your search criteria or add a new user.</p>
      </div>
    );
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          isSelected={selectedUserId === user.id}
          onSelect={onUserSelect}
        />
      ))}
    </div>
  );
});

UserList.displayName = 'UserList';

export default UserList;
