import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ProfileOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    loadOrders();
  }, []);
  
  const loadOrders = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Получаем текущего пользователя
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError) throw userError;
      
      if (!user) {
        throw new Error('Пользователь не найден');
      }
      
      console.log('Загружаем заказы для пользователя:', user.id);
      
      // Загружаем заказы пользователя
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (ordersError) throw ordersError;
      
      console.log('Найдено заказов:', ordersData?.length || 0);
      
      // Для каждого заказа загружаем товары
      const ordersWithItems = await Promise.all(
        (ordersData || []).map(async (order) => {
          const { data: items, error: itemsError } = await supabase
            .from('order_items')
            .select(`
              quantity,
              price,
              product:products (
                id, 
                name, 
                brand
              )
            `)
            .eq('order_id', order.id);
          
          if (itemsError) {
            console.error('Ошибка загрузки товаров заказа:', itemsError);
            return { ...order, items: [] };
          }
          
          console.log(`Заказ ${order.id}: ${items?.length || 0} товаров`);
          
          return {
            ...order,
            items: items || []
          };
        })
      );
      
      setOrders(ordersWithItems);
      
    } catch (err) {
      console.error('Ошибка загрузки заказов:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  const getStatusText = (status) => {
    const statuses = {
      'new': 'Новый',
      'processing': 'В обработке',
      'delivered': 'Доставлен',
      'cancelled': 'Отменен'
    };
    return statuses[status] || status;
  };
  
  const getStatusColor = (status) => {
    const colors = {
      'new': 'bg-amber-50 text-amber-700',
      'processing': 'bg-blue-50 text-blue-700',
      'delivered': 'bg-green-50 text-green-700',
      'cancelled': 'bg-red-50 text-red-700'
    };
    return colors[status] || 'bg-gray-50 text-gray-700';
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Загрузка заказов...</p>
      </div>
    );
  }
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Мои заказы</h1>
          <p className="text-gray-200">История ваших покупок</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">У вас пока нет заказов</p>
            <Link to="/catalog" className="inline-block bg-stone-800 text-white px-6 py-2 rounded-lg hover:bg-stone-700 transition">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white border border-gray-100 rounded-lg p-6 hover:shadow-md transition">
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <h3 className="font-medium text-lg">Заказ #{order.id}</h3>
                    <p className="text-gray-400 text-sm">
                      {order.created_at ? new Date(order.created_at).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : 'Дата не указана'}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                
                <div className="border-t border-gray-100 pt-4 mb-4">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2">
                        <div>
                          <p className="font-medium">{item.product?.name || 'Товар'}</p>
                          <p className="text-gray-400 text-sm">{item.product?.brand}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{item.quantity} шт.</p>
                          <p className="font-medium">{item.price.toLocaleString()} ₽</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-sm">Нет информации о товарах</p>
                  )}
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500">Способ доставки</p>
                    <p className="text-sm">
                      {order.delivery_method === 'courier' ? 'Курьером' : 
                       order.delivery_method === 'pickup' ? 'Самовывоз' : 'Не указан'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Итого</p>
                    <p className="text-xl font-light">{order.total?.toLocaleString() || 0} ₽</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-8 text-center">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
            ← Назад
          </button>
          <button 
            onClick={() => loadOrders()} 
            className="ml-4 text-gray-400 text-sm hover:text-stone-700 transition"
          >
            Обновить ↻
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileOrders;