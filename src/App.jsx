import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { AuthContext } from './contexts/AuthContext';
import LogsPage from './pages/LogsPage';
import LoginPage from './pages/LoginPage';
import { Navigate, Route, Routes, useNavigate } from 'react-router';
import ProtectedRoute from './routes/ProtectedRoute';
import { auth, provider } from './firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Loading from './components/Loading';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authInitializing, setAuthInitializing] = useState(true);

  let navigate = useNavigate();

  const login = useCallback(
    response => {
      setCurrentUser(response);
      navigate('/logs');
    },
    [navigate],
  );

  useEffect(() => {
    // login 중복 제거
    // LoginPage에서는 signInWithPopup만 하고,
    // 실제 상태 변경은 onAuthStateChanged가 담당
    // 결과: 인증 상태의 source가 Firebase auth state로 일원화
    // → 중복 상태 흐름 제거
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        login(user);
      }
      setAuthInitializing(false);
    });

    return () => unsubscribe();
  }, [login]);

  function logout() {
    setCurrentUser(null);
    navigate('/');
  }

  if (authInitializing) return <Loading message='로그인 중...' />;

  return (
    <AuthContext
      value={{
        currentUser,
        setAuthInitializing,
        logout,
        auth,
        provider,
      }}
    >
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
