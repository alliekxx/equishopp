import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  
  useEffect(() => {
    loadProduct();
  }, [id]);
  
  useEffect(() => {
    if (product && cartItems) {
      const isInCart = cartItems.some(item => item.id === parseInt(id));
      setAdded(isInCart);
    }
  }, [cartItems, product, id]);
  
  const loadProduct = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      console.error('Ошибка загрузки:', error);
      setProduct(null);
    } else {
      setProduct(data);
    }
    setLoading(false);
  };
  
  const handleAddToCart = () => {
    if (!added) {
      addToCart({ ...product, id: parseInt(id) });
      setAdded(true);
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Загрузка...</p>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div>
        <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl font-light mb-4">Товар не найден</h1>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16 text-center">
          <Link to="/catalog" className="text-gray-500 hover:text-stone-700 transition">
            ← Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">{product.name}</h1>
          <p className="text-gray-200">{product.brand}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Фиксированная квадратная плашка с тенью */}
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-2xl shadow-gray-400/40">
            {product.image_url ? (
              <img 
                src={product.image_url} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <span className="text-gray-400">Нет фото</span>
              </div>
            )}
          </div>
          
          {/* Информация о товаре */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-gray-400">
                {product.main_cat === 'tack' ? 'Амуниция' : 'Экипировка'} / 
                {product.sub_cat === 'saddles' ? ' Седла' : 
                 product.sub_cat === 'bridles' ? ' Оголовья' :
                 product.sub_cat === 'pads' ? ' Вальтрапы' :
                 product.sub_cat === 'boots' ? ' Ногавки' :
                 product.sub_cat === 'helmets' ? ' Каски' :
                 product.sub_cat === 'breeches' ? ' Бриджи' :
                 product.sub_cat === 'footwear' ? ' Обувь' :
                 product.sub_cat === 'accessories' ? ' Аксессуары' : ''}
              </span>
            </div>
            
            <p className="text-3xl font-light mb-4">{product.price.toLocaleString()} ₽</p>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description || 'Описание отсутствует'}
            </p>
            
            {product.details && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-500">{product.details}</p>
              </div>
            )}
            
            <div className="mb-6">
              {product.in_stock ? (
                <span className="text-green-600 text-sm">В наличии</span>
              ) : (
                <span className="text-red-500 text-sm">Нет в наличии</span>
              )}
            </div>
            
            <button 
              onClick={handleAddToCart}
              disabled={!product.in_stock || added}
              className={`w-full py-3 rounded-lg transition duration-300 ${
                added
                  ? 'bg-green-600 text-white cursor-default'
                  : product.in_stock 
                    ? 'bg-stone-800 text-white hover:bg-stone-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {added ? '✓ В корзине' : (product.in_stock ? 'Добавить в корзину' : 'Нет в наличии')}
            </button>
            
            <div className="mt-6 text-center">
              <button onClick={() => navigate(-1)} className="text-gray-400 text-sm hover:text-stone-700 transition">
                ← Назад
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;