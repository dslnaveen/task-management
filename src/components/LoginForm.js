import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const LoginForm = () => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    const creds = JSON.parse(localStorage.getItem('credentials'));

    const found = creds.find(
      c => c.username === username && c.password === password
    );

    if (!found) return alert('Invalid credentials');

    login(found);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button>Login</button>
    </form>
  );
};

export default LoginForm;
