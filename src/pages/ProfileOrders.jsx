import { Link, useNavigate } from 'react-router-dom';

function ProfileOrders() {
  const navigate = useNavigate();
  
  const orders = [
    { id: 'A-001', date: '15 марта 2024', total: 97800, status: 'Доставлен', items: ['Седло выездковое Stübben', 'Оголовье Cavallo'] },
    { id: 'A-002', date: '28 февраля 2024', total: 15900, status: 'В пути', items: ['Каска Cavallo'] },
    { id: 'A-003', date: '10 января 2024', total: 4800, status: 'Доставлен', items: ['Вальтрап Kieffer'] },
  ];

  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Мои заказы</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white border border-gray-100 rounded-lg p-5 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium">Заказ #{order.id}</h3>
                  <p className="text-gray-400 text-sm">{order.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  order.status === 'Доставлен' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {order.status}
                </span>
              </div>
              
              <p className="text-gray-500 text-sm mb-2">
                {order.items.join(', ')}
              </p>
              
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                <span className="text-stone-700 font-medium">{order.total.toLocaleString()} ₽</span>
                <button className="text-gray-400 text-sm hover:text-stone-700 transition">
                  Подробнее →
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {orders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">У вас пока нет заказов</p>
            <Link to="/catalog" className="inline-block mt-4 text-stone-600 hover:underline">
              Перейти в каталог
            </Link>
          </div>
        )}
        
        <div className="mt-8 text-center">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
            ← Назад
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileOrders;