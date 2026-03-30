import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ProfileEdit() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [initialLoading, setInitialLoading] = useState(true);
  
  // Загружаем данные пользователя при загрузке страницы
  useEffect(() => {
    loadUserData();
  }, []);
  
  const loadUserData = async () => {
    try {
      // Получаем текущего пользователя
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('Пользователь не найден');
      }
      
      setEmail(user.email || '');
      
      // Загружаем профиль из таблицы profiles
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        throw error;
      }
      
      if (profile) {
        setName(profile.name || '');
        setPhone(profile.phone || '');
      }
      
    } catch (err) {
      console.error('Ошибка загрузки:', err);
      setError(err.message);
    } finally {
      setInitialLoading(false);
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Получаем текущего пользователя
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('Пользователь не найден');
      }
      
      // Сохраняем данные в Supabase
      const { error } = await supabase
        .from('profiles')
        .upsert({ 
          id: user.id, 
          name: name,
          phone: phone,
          updated_at: new Date()
        });
      
      if (error) throw error;
      
      setSaved(true);
      
      // Через 1.5 секунды возвращаемся в профиль
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  if (initialLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Загрузка...</p>
      </div>
    );
  }
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Редактирование профиля</h1>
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
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              placeholder="Имя"
            />
          </div>
          
          <div>
            <input
              type="email"
              value={email}
              disabled
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
              placeholder="Email"
            />
            <p className="text-xs text-gray-400 mt-1">Email нельзя изменить</p>
          </div>
          
          <div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              placeholder="Телефон"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button 
              type="submit" 
              disabled={loading || saved}
              className={`flex-1 py-3 rounded-lg transition duration-300 ${
                saved
                  ? 'bg-green-600 text-white cursor-default'
                  : loading
                  ? 'bg-stone-400 text-white cursor-wait'
                  : 'bg-stone-800 text-white hover:bg-stone-700'
              }`}
            >
              {loading ? 'Сохранение...' : (saved ? '✓ Сохранено' : 'Сохранить')}
            </button>
            <Link 
              to="/profile" 
              className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-lg text-center hover:bg-gray-50 transition"
            >
              Отмена
            </Link>
          </div>
        </form>
        
        {saved && (
          <div className="mt-4 text-center text-green-600 text-sm">
            Данные успешно сохранены!
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileEdit;