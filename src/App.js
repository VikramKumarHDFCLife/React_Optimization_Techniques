import React, { Suspense, useState, useCallback, useMemo } from 'react';
import useSWR from 'swr';
import SearchAndFilter from './components/SearchAndFilter';
import UserList from './components/UserList';
import Pagination from './components/Pagination';

// Lazy load components for better performance
const UserDetail = React.lazy(() => import('./components/UserDetail'));
const AddUserForm = React.lazy(() => import('./components/AddUserForm'));

// SWR fetcher function
const fetcher = (url) => fetch(url).then((res) => res.json());

function App() {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [localUsers, setLocalUsers] = useState([]);
  
  const USERS_PER_PAGE = 6;

  // Fetch users using SWR for caching and revalidation
  const { data: apiUsers = [], error, isLoading } = useSWR(
    'https://jsonplaceholder.typicode.com/users',
    fetcher
  );

  // Combine API users with locally added users using useMemo
  const allUsers = useMemo(() => {
    return [...apiUsers, ...localUsers];
  }, [apiUsers, localUsers]);

  // Filter users based on search term using useMemo
  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return allUsers;
    
    return allUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allUsers, searchTerm]);

  // Pagination logic using useMemo
  const paginationData = useMemo(() => {
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;
    const endIndex = startIndex + USERS_PER_PAGE;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
    
    return {
      users: paginatedUsers,
      totalPages,
      totalUsers: filteredUsers.length
    };
  }, [filteredUsers, currentPage]);

  // Optimized callbacks using useCallback
  const handleUserSelect = useCallback((userId) => {
    setSelectedUserId(userId);
  }, []);

  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to first page when searching
  }, []);

  const handleAddUser = useCallback((newUser) => {
    const userWithId = {
      ...newUser,
      id: Date.now(), // Simple ID generation for demo
    };
    setLocalUsers(prev => [userWithId, ...prev]);
    setShowAddForm(false);
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleShowAddForm = useCallback(() => {
    setShowAddForm(true);
  }, []);

  const handleCloseAddForm = useCallback(() => {
    setShowAddForm(false);
  }, []);

  const selectedUser = useMemo(() => {
    return selectedUserId ? allUsers.find(user => user.id === selectedUserId) : null;
  }, [selectedUserId, allUsers]);

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <h2>Error loading users</h2>
          <p>Failed to fetch users from the API. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>User Dashboard</h1>
        <p>Optimized React Application with Performance Techniques</p>
      </header>

      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onAddUser={handleShowAddForm}
        totalUsers={paginationData.totalUsers}
      />

      {isLoading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <>
          <UserList
            users={paginationData.users}
            selectedUserId={selectedUserId}
            onUserSelect={handleUserSelect}
          />

          {paginationData.totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={paginationData.totalPages}
              onPageChange={handlePageChange}
            />
          )}

          {selectedUser && (
            <Suspense fallback={<div className="loading">Loading user details...</div>}>
              <UserDetail user={selectedUser} />
            </Suspense>
          )}

          {showAddForm && (
            <Suspense fallback={<div className="loading">Loading form...</div>}>
              <AddUserForm
                onSubmit={handleAddUser}
                onClose={handleCloseAddForm}
              />
            </Suspense>
          )}
        </>
      )}
    </div>
  );
}

export default App;
