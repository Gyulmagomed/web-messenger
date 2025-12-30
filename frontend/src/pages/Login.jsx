import { useState } from 'react';
import { api } from '../api/http';

export default function Login({ onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    try {
      const url = isRegister ? '/register' : '/login';
      const body = isRegister
        ? { email, password, nickname }
        : { email, password };

      const res = await api.post(url, body);
      localStorage.setItem('token', res.data.token);
      onAuth(res.data.user);
    } catch {
      setError('Ошибка авторизации');
    }
  };

  return (
    <div>
      <h2>{isRegister ? 'Регистрация' : 'Вход'}</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Пароль" onChange={e => setPassword(e.target.value)} />

      {isRegister && (
        <input placeholder="Ник" onChange={e => setNickname(e.target.value)} />
      )}

      <button onClick={submit}>Отправить</button>
      <button onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'У меня есть аккаунт' : 'Регистрация'}
      </button>

      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  );
}
