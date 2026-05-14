import { useState } from 'react';
import './App.css';
import { AuthContext } from './contexts/AuthContext';
import LogsPage from './pages/LogsPage';
import LoginPage from './pages/LoginPage';
import { Navigate, Route, Routes, useNavigate } from 'react-router';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  let navigate = useNavigate();

  function login(response) {
    setCurrentUser(response);
    navigate('/logs');
  }

  function logout() {
    setCurrentUser(null);
    navigate('/');
  }

  return (
    <AuthContext value={{ currentUser, login, logout }}>
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<LoginPage />} />
        <Route
          path='/logs'
          element={
            <ProtectedRoute>
              <LogsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthContext>
  );
}

export default App;
