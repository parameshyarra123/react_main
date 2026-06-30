import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function Navbar() {
  const { user, setUser, page, setPage } = useContext(AppContext);

  function logout() {
    setUser(null);
    setPage('login');
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="5" fill="#6264a7" />
          <path d="M7 12l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        TaskBoard
      </div>

      <div className="nav-links">
        <button className={page === 'dashboard' ? 'active' : ''} onClick={() => setPage('dashboard')}>Dashboard</button>
        <button className={page === 'profile' ? 'active' : ''} onClick={() => setPage('profile')}>Profile</button>
      </div>

      <div className="nav-user">
        <span className="avatar">{user?.slice(0, 2).toUpperCase()}</span>
        <button className="signout" onClick={logout}>Sign out</button>
      </div>
    </nav>
  );
}
