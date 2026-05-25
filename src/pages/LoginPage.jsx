import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { signInWithPopup } from 'firebase/auth';

export default function LoginPage() {
  const { setAuthInitializing, auth, provider } = useContext(AuthContext);

  const handleLogin = async () => {
    setAuthInitializing(true);
    await signInWithPopup(auth, provider);
  };

  return <button onClick={handleLogin}>Login</button>;
}
