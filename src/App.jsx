import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
const API = (path) => `${API_BASE}/api${path}`;

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const [page, setPage] = useState('login'); // 'login' | 'signup' | 'home'

  useEffect(() => {
    if (token) setPage('home');
  }, [token]);

  const afterAuth = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setPage('login');
  };

  return (
    <div className="container">
      <header>
        <h1>Minimal Auth App</h1>
        <nav>
          {!token && (
            <>
              <button onClick={() => setPage('login')}>Login</button>
              <button onClick={() => setPage('signup')}>Signup</button>
            </>
          )}
          {token && <button onClick={logout}>Logout</button>}
        </nav>
      </header>

      <main>
        {page === 'login' && !token && <Login api={API} onAuth={afterAuth} switchToSignup={() => setPage('signup')} />}
        {page === 'signup' && !token && <Signup api={API} onAuth={afterAuth} switchToLogin={() => setPage('login')} />}
        {page === 'home' && token && <Home api={API} token={token} user={user} />}
      </main>

      <footer>
        <small>Backend: http://localhost:4000 | Frontend: http://localhost:3000</small>
      </footer>
    </div>
  );
}
