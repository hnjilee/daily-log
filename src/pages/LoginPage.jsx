import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { signInWithPopup } from 'firebase/auth';

export default function LoginPage() {
  const { setAuthInitializing, auth, provider } = useContext(AuthContext);

  const handleLogin = async () => {
    setAuthInitializing(true);
    await signInWithPopup(auth, provider);
  };

  return (
    <div className='login'>
      <h1>로그인</h1>
      <button onClick={handleLogin}>구글 계정으로 로그인</button>
    </div>
  );
}
