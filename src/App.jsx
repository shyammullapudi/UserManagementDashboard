import { useEffect, useMemo, useState } from 'react';
import AddUserForm from './components/AddUserForm';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';

function App() {
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [isLoading, setIsLoading] = useState(true);
  const [isSortEnabled, setIsSortEnabled] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDeleteUser = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  const handleAddUser = (newUser) => {
    const user = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      address: { city: 'Custom Entry' }
    };

    setUsers((prevUsers) => [user, ...prevUsers]);
  };

  const filteredUsers = useMemo(() => {
    const bySearch = users.filter((user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase())
    );

    if (!isSortEnabled) {
      return bySearch;
    }

    return [...bySearch].sort((a, b) => a.name.localeCompare(b.name));
  }, [users, searchText, isSortEnabled]);

  return (
    <div className="app-shell">
      <div className="background-glow" />
      <main className="dashboard">
        <header className="dashboard-header">
          <h1>User Management Dashboard</h1>
          <p>Fetch, search, add, and manage users with interactive controls.</p>
        </header>

        <section className="control-panel">
          <SearchBar searchText={searchText} onSearchChange={setSearchText} />
          <div className="button-group">
            <button
              type="button"
              onClick={() => setViewMode((prev) => (prev === 'grid' ? 'list' : 'grid'))}
            >
              Switch to {viewMode === 'grid' ? 'List' : 'Grid'} View
            </button>
            <button
              type="button"
              onClick={() => setIsSortEnabled((prev) => !prev)}
            >
              {isSortEnabled ? 'Clear Name Sort' : 'Sort by Name'}
            </button>
          </div>
        </section>

        <AddUserForm onAddUser={handleAddUser} />

        {isLoading ? (
          <div className="spinner-wrap" role="status" aria-live="polite">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <p className="empty-state">No users found for this search.</p>
        ) : (
          <section className={`users-layout ${viewMode}`}>
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                viewMode={viewMode}
                onDelete={handleDeleteUser}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
