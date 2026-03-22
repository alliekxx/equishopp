import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function Registration() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    
    // Проверка пароля
    if (password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      setLoading(false);
      return;
    }
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            name: name.trim()
          }
        }
      });
      
      if (error) {
        console.error('Ошибка регистрации:', error);
        
        if (error.message === 'User already registered') {
          setError('Пользователь с таким email уже существует');
        } else if (error.message.includes('password')) {
          setError('Пароль слишком простой. Используйте не менее 6 символов');
        } else {
          setError(error.message);
        }
        return;
      }
      
      if (data.user) {
        setSuccess('Регистрация успешна! Теперь вы можете войти.');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
      
    } catch (err) {
      console.error('Ошибка:', err);
      setError('Ошибка подключения к серверу');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Регистрация</h1>
          <p className="text-gray-200">Создайте новый аккаунт</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-md">
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-sm">
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              required
            />
          </div>
          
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
              placeholder="Пароль (минимум 6 символов)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              required
              minLength={6}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition disabled:opacity-50"
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-400 text-sm">
          Уже есть аккаунт? <Link to="/login" className="text-stone-600 hover:underline">Войти</Link>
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

export default Registration;