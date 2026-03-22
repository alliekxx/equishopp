import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, getTotal, clearCart } = useCart();
  const total = getTotal();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    delivery: 'courier',
    payment: 'card'
  });
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      alert('Корзина пуста');
      return;
    }
    
    alert(`Заказ оформлен! Спасибо за покупку!\n\nДетали заказа будут отправлены на ${formData.email}`);
    clearCart();
    navigate('/profile/orders');
  };
  
  if (cartItems.length === 0) {
    return (
      <div>
        <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl font-light mb-4">Оформление заказа</h1>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-gray-500 mb-6">Корзина пуста</p>
          <Link to="/catalog" className="inline-block bg-stone-800 text-white px-8 py-3 rounded-lg hover:bg-stone-700 transition">
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }
  
  const deliveryCost = formData.delivery === 'courier' ? 500 : 300;
  const finalTotal = total + deliveryCost;
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">Оформление заказа</h1>
          <p className="text-gray-200">Заполните данные для доставки</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Форма */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-600 text-sm mb-1">ФИО *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm mb-1">Телефон *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm mb-1">Адрес *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-sm mb-1">Город *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 text-sm mb-1">Индекс</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-stone-400 transition"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm mb-2">Способ доставки</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="delivery"
                      value="courier"
                      checked={formData.delivery === 'courier'}
                      onChange={handleChange}
                    />
                    <span className="text-sm">Курьером (500 ₽)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={formData.delivery === 'pickup'}
                      onChange={handleChange}
                    />
                    <span className="text-sm">Самовывоз (300 ₽)</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm mb-2">Способ оплаты</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.payment === 'card'}
                      onChange={handleChange}
                    />
                    <span className="text-sm">Картой онлайн</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={formData.payment === 'cash'}
                      onChange={handleChange}
                    />
                    <span className="text-sm">Наличными при получении</span>
                  </label>
                </div>
              </div>
            </form>
          </div>
          
          {/* Итого */}
          <div>
            <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
              <h3 className="font-medium mb-4">Ваш заказ</h3>
              
              <div className="space-y-3 max-h-64 overflow-auto mb-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="text-gray-600">{(item.price * item.quantity).toLocaleString()} ₽</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Товары</span>
                  <span>{total.toLocaleString()} ₽</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Доставка</span>
                  <span>{deliveryCost.toLocaleString()} ₽</span>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-gray-200">
                  <span>Итого</span>
                  <span className="text-lg">{finalTotal.toLocaleString()} ₽</span>
                </div>
              </div>
              
              <button
                onClick={handleSubmit}
                className="w-full mt-6 bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition"
              >
                Подтвердить заказ
              </button>
              
              <div className="mt-4 text-center">
                <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
                  ← Назад
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;