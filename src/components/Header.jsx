import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function Header() {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <>
      {currentUser}
      <button onClick={logout}>Logout</button>
    </>
  );
}
