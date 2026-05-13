import { useState } from 'react';
import './App.css';
import { AuthContext } from './contexts/AuthContext';
import LogsPage from './pages/LogsPage';
import LoginPage from './pages/LoginPage';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  function login(response) {
    setCurrentUser(response);
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext value={{ currentUser, login, logout }}>
      {currentUser ? <LogsPage /> : <LoginPage />}
    </AuthContext>
  );
}

export default App;
