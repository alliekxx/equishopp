import { useState } from 'react';

function FeedbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Спасибо за обращение! Мы свяжемся с вами в ближайшее время.');
    setName('');
    setEmail('');
    setMessage('');
  };
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Обратная связь</h1>
          <p className="text-gray-200">Мы всегда рады помочь</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Ваше имя"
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
            <textarea
              placeholder="Сообщение"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
              required
            ></textarea>
          </div>
          
          <button type="submit" className="w-full bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition">
            Отправить сообщение
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm mb-2">Или свяжитесь с нами:</p>
          <p className="text-gray-400 text-sm"> +7 (999) 123-45-67</p>
          <p className="text-gray-400 text-sm"> info@equishop.ru</p>
          <p className="text-gray-400 text-sm"> Москва, ул. Конная, д. 15</p>
        </div>
      </div>
    </div>
  );
}

export default FeedbackForm;