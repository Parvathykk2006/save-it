import { useEffect, useState } from 'react';
import { api, getToken, clearToken } from './api.js';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => clearToken())
      .finally(() => setChecking(false));
  }, []);

  function logout() {
    clearToken();
    setUser(null);
  }

  if (checking) return <div className="splash">Loading...</div>;
  if (!user) return <Login onAuth={setUser} />;
  return <Home user={user} onLogout={logout} />;
}
