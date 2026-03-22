import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ProfileEdit() {
  const navigate = useNavigate();
  const [name, setName] = useState('Иван Петров');
  const [email, setEmail] = useState('ivan@example.com');
  const [phone, setPhone] = useState('+7 (999) 123-45-67');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Имитация сохранения
    setTimeout(() => {
      setSaved(true);
      setLoading(false);
      
      // Через 1.5 секунды возвращаемся в профиль
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    }, 500);
  };
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Редактирование профиля</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-md">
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
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              placeholder="Email"
            />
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