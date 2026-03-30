import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    getUser();
  }, []);
  
  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    setLoading(false);
  };
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };
  
  if (loading) {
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
          <h1 className="text-4xl font-light mb-4">Мой профиль</h1>
          <p className="text-gray-200">{user?.user_metadata?.name || user?.email?.split('@')[0]}</p>
          <p className="text-gray-300 text-sm mt-1">{user?.email}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Link to="/profile/edit" className="bg-white border border-gray-100 rounded-lg p-6 text-center hover:shadow-lg transition block">
            <h3 className="font-medium mb-2">Личные данные</h3>
            <p className="text-gray-400 text-sm mb-4">Имя, email, телефон</p>
            <span className="text-gray-500 text-sm hover:text-stone-700 transition">
              Редактировать →
            </span>
          </Link>
          
          <Link to="/profile/orders" className="bg-white border border-gray-100 rounded-lg p-6 text-center hover:shadow-lg transition block">
            <h3 className="font-medium mb-2">Мои заказы</h3>
            <p className="text-gray-400 text-sm mb-4">История покупок</p>
            <span className="text-gray-500 text-sm hover:text-stone-700 transition">
              Смотреть →
            </span>
          </Link>
        </div>
        
        <div className="mt-8 text-center space-x-4">
          <button 
            onClick={handleLogout}
            className="text-red-500 text-sm hover:text-red-600 transition"
          >
            Выйти
          </button>
          <span className="text-gray-300">|</span>
          <Link to="/" className="text-gray-400 text-sm hover:text-stone-700 transition">
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;