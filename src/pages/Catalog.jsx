import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function Catalog() {
  const [mainCategory, setMainCategory] = useState('all');
  const [subCategory, setSubCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadProducts();
  }, []);
  
  const loadProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id');
    
    if (error) {
      console.error('Ошибка загрузки:', error);
    } else {
      setProducts(data);
    }
    setLoading(false);
  };
  
  let filteredProducts = products;
  
  if (mainCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.main_cat === mainCategory);
  }
  
  if (subCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.sub_cat === subCategory);
  }
  
  const handleMainCategoryChange = (cat) => {
    setMainCategory(cat);
    setSubCategory('all');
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
      {/* Hero секция с локальным фото */}
      <div className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('/img/cat1.jpg')"}}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-light mb-4">Каталог</h1>
            <p className="text-lg md:text-xl font-light max-w-2xl mx-auto opacity-90">
              Профессиональная амуниция и экипировка
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center gap-4 mb-8 border-b border-gray-200 pb-4">
          <button 
            onClick={() => handleMainCategoryChange('all')} 
            className={`px-6 py-2 text-sm transition ${mainCategory === 'all' ? 'text-stone-800 border-b-2 border-stone-800' : 'text-gray-400 hover:text-stone-600'}`}
          >
            Все товары
          </button>
          <button 
            onClick={() => handleMainCategoryChange('tack')} 
            className={`px-6 py-2 text-sm transition ${mainCategory === 'tack' ? 'text-stone-800 border-b-2 border-stone-800' : 'text-gray-400 hover:text-stone-600'}`}
          >
            Амуниция
          </button>
          <button 
            onClick={() => handleMainCategoryChange('equipment')} 
            className={`px-6 py-2 text-sm transition ${mainCategory === 'equipment' ? 'text-stone-800 border-b-2 border-stone-800' : 'text-gray-400 hover:text-stone-600'}`}
          >
            Экипировка
          </button>
        </div>
        
        {mainCategory !== 'all' && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <button 
              onClick={() => setSubCategory('all')} 
              className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'all' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Все
            </button>
            
            {mainCategory === 'tack' && (
              <>
                <button onClick={() => setSubCategory('saddles')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'saddles' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Седла</button>
                <button onClick={() => setSubCategory('bridles')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'bridles' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Оголовья</button>
                <button onClick={() => setSubCategory('pads')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'pads' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Вальтрапы</button>
                <button onClick={() => setSubCategory('boots')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'boots' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Ногавки</button>
              </>
            )}
            
            {mainCategory === 'equipment' && (
              <>
                <button onClick={() => setSubCategory('helmets')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'helmets' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Каски</button>
                <button onClick={() => setSubCategory('breeches')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'breeches' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Бриджи</button>
                <button onClick={() => setSubCategory('footwear')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'footwear' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Обувь</button>
                <button onClick={() => setSubCategory('accessories')} className={`px-3 py-1 rounded-full text-xs transition ${subCategory === 'accessories' ? 'bg-stone-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Аксессуары</button>
              </>
            )}
          </div>
        )}
        
        <div className="text-center text-gray-400 text-sm mb-8">
          Найдено {filteredProducts.length} товаров
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 h-64">
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <span className="text-gray-400 text-sm">Нет фото</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-medium mb-1 text-sm">{product.name}</h3>
                <p className="text-gray-400 text-xs mb-2">{product.brand}</p>
                <p className="text-stone-700 font-medium text-sm">{product.price.toLocaleString()} ₽</p>
                <button className="mt-2 text-xs text-gray-500 hover:text-stone-700 transition">
                  Подробнее →
                </button>
              </div>
            </Link>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">Товары не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Catalog;