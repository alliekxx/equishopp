import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Пытаемся войти с реальными данными
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        // Если ошибка - показываем сообщение
        if (error.message === 'Invalid login credentials') {
          setError('Неверный email или пароль');
        } else {
          setError(error.message);
        }
        return;
      }
      
      // Если успешно - переходим в профиль
      if (data.user) {
        navigate('/profile');
      }
      
    } catch (err) {
      setError('Ошибка подключения к серверу');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Вход</h1>
          <p className="text-gray-200">Войдите в свой аккаунт</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-md">
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              required
            />
          </div>
          
          <div>
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              required
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition disabled:opacity-50"
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-400 text-sm">
          Нет аккаунта? <Link to="/registration" className="text-stone-600 hover:underline">Зарегистрироваться</Link>
        </p>
        
        <div className="text-center mt-6">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
            ← Назад
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;