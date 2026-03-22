import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const total = getTotal();
  
  if (cartItems.length === 0) {
    return (
      <div>
        <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl font-light mb-4">Корзина</h1>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-gray-500 mb-6">Ваша корзина пуста</p>
          <Link to="/catalog" className="inline-block bg-stone-800 text-white px-8 py-3 rounded-lg hover:bg-stone-700 transition">
            Перейти в каталог
          </Link>
          <div className="mt-4">
            <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
              ← Назад
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Корзина</h1>
          <p className="text-gray-200">{cartItems.length} товара</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="space-y-4">
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b border-gray-100 py-4">
              <div>
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.brand}</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition">-</button>
                <span className="w-6 text-center text-sm">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition">+</button>
                <button onClick={() => removeFromCart(item.id)} className="ml-4 text-gray-400 text-sm hover:text-red-500 transition">Удалить</button>
              </div>
              <div className="w-24 text-right font-medium">
                {(item.price * item.quantity).toLocaleString()} ₽
              </div>
            </div>
          ))}
          
          <div className="flex justify-between items-center pt-6 mt-4 border-t border-gray-200">
            <span className="text-gray-500">Итого</span>
            <span className="text-2xl font-light">{total.toLocaleString()} ₽</span>
          </div>
          
          <div className="flex gap-4">
            <button onClick={clearCart} className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-lg hover:bg-gray-50 transition">
              Очистить корзину
            </button>
            <button 
              onClick={() => navigate('/checkout')} 
              className="flex-1 bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition"
            >
              Оформить заказ
            </button>
          </div>
          
          <div className="text-center mt-4">
            <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
              ← Назад
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;