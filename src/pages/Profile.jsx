import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ProfileEdit() {
  const navigate = useNavigate();
  const [name, setName] = useState('Иван Петров');
  const [email, setEmail] = useState('ivan@example.com');
  const [phone, setPhone] = useState('+7 (999) 123-45-67');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Данные сохранены!');
    navigate('/profile');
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
            <button type="submit" className="flex-1 bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition">
              Сохранить
            </button>
            <button type="button" onClick={() => navigate('/profile')} className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-lg hover:bg-gray-50 transition">
              Отмена
            </button>
          </div>
        </form>
        
        <div className="mt-6 text-center">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
            ← Назад
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileEdit;