import { useContext, useState } from 'react';
import { AppContext, AppProvider } from './context/AppContext';
import { Navbar } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Profile } from './components/Profile';
import './App.css';

function App() {
  const { page, setUser, setPage } = useContext(AppContext);
  const [name, setName] = useState('');

  function login(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setUser(name.trim());
    setPage('dashboard');
  }

  if (page === 'login') {
    return (
      <div className="login-page">
        <div className="login-box">
          <div className="login-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#6264a7" />
              <path d="M7 12l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2>TaskBoard</h2>
          <p>Sign in to manage your tasks</p>
          <form onSubmit={login}>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
            />
            <button type="submit">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="shell">
      <Navbar />
      <main>
        {page === 'dashboard' && <Dashboard />}
        {page === 'profile' && <Profile />}
      </main>
    </div>
  );
}

export default function Root() {
  return <AppProvider><App /></AppProvider>;
}
