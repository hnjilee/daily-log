import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { signOut } from 'firebase/auth';

export default function Header() {
  const { currentUser, logout, auth } = useContext(AuthContext);

  const handleLogout = async () => {
    await signOut(auth);
    logout();
  };

  return (
    <header>
      {currentUser.displayName}
      <button onClick={handleLogout}>로그아웃</button>
    </header>
  );
}
