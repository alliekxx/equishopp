import { useParams, Link } from 'react-router-dom';

function CategoryProduct() {
  const { id } = useParams();
  
  const categories = {
    tack: { 
      name: 'Амуниция', 
      description: 'Всё для вашей лошади: профессиональные седла, оголовья, вальтрапы и защита',
      products: [
        { id: 1, name: 'Седло выездковое Stübben', price: 85000, brand: 'Stübben' },
        { id: 2, name: 'Оголовье Cavallo', price: 12500, brand: 'Cavallo' },
        { id: 3, name: 'Вальтрап Kieffer', price: 4800, brand: 'Kieffer' },
        { id: 4, name: 'Ногавки Stübben', price: 6500, brand: 'Stübben' },
      ]
    },
    equipment: { 
      name: 'Экипировка', 
      description: 'Профессиональная экипировка для всадника: комфорт и безопасность',
      products: [
        { id: 5, name: 'Каска Cavallo', price: 15900, brand: 'Cavallo' },
        { id: 6, name: 'Бриджи Cavallo', price: 8900, brand: 'Cavallo' },
        { id: 7, name: 'Краги Stübben', price: 7500, brand: 'Stübben' },
        { id: 8, name: 'Шпоры Stübben', price: 3200, brand: 'Stübben' },
      ]
    }
  };
  
  const category = categories[id] || categories.tack;
  
  return (
    <div>
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-light mb-4">{category.name}</h1>
          <p className="text-gray-200 max-w-2xl mx-auto">{category.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {category.products.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="bg-gray-50 rounded-lg p-6 mb-4 text-center h-48 flex items-center justify-center group-hover:bg-gray-100 transition">
                <span className="text-5xl opacity-50 group-hover:opacity-100 transition">
                  {category.name === 'Амуниция' ? '🐎' : '👤'}
                </span>
              </div>
              <div className="text-center">
                <h3 className="font-medium mb-1">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{product.brand}</p>
                <p className="text-stone-700 font-medium">{product.price.toLocaleString()} ₽</p>
                <button className="mt-3 text-sm text-gray-500 hover:text-stone-700 transition">
                  Подробнее →
                </button>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/catalog" className="text-gray-500 hover:text-stone-700 transition">
            ← Вернуться в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CategoryProduct;