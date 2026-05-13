import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    const user = await mockLogin();
    login(user);
  };

  return <button onClick={handleLogin}>Login</button>;
}

function mockLogin() {
  return new Promise(resolve => setTimeout(() => resolve('user123'), 0));
}
