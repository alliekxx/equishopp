import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* Hero секция с фото */}
      <div className="h-screen relative">
        <img 
          src="/img/main1.jpg" 
          alt="Лошадь на лугу"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-6xl md:text-7xl font-light mb-6 tracking-wide">EquiShop</h1>
            <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto opacity-90">
              Премиальная амуниция и экипировка для всадников
            </p>
            <Link 
              to="/catalog" 
              className="inline-block px-10 py-3 border border-white text-white hover:bg-white hover:text-black transition duration-300"
            >
              Каталог
            </Link>
          </div>
        </div>
      </div>

      {/* Коллекция */}
      <div className="py-24 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-light mb-4">Коллекция 2026</h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Профессиональная амуниция для лошадей и экипировка для всадников. 
              Только проверенные бренды с многолетней историей.
            </p>
            <Link to="/catalog" className="text-black border-b border-black pb-1 hover:opacity-70 transition">
              Смотреть
            </Link>
          </div>
          <div>
            <img 
              src="/img/main3.jpg" 
              alt="Лошадь"
              className="w-full h-[400px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Категории с фото - теперь кликабельные */}
      <div className="bg-gray-50 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center mb-12">Категории</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Амуниция - ссылка на каталог */}
            <Link to="/catalog?category=tack" className="group cursor-pointer block">
              <div className="overflow-hidden rounded-lg">
                <img 
                  src="/img/amu1.jpg" 
                  alt="Амуниция"
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-light mb-2">Амуниция</h3>
                <p className="text-gray-500 text-sm">Для лошади: седла, оголовья, вальтрапы, ногавки</p>
                <p className="text-gray-400 text-sm mt-2">от 3 500 ₽</p>
              </div>
            </Link>

            {/* Экипировка - ссылка на каталог */}
            <Link to="/catalog?category=equipment" className="group cursor-pointer block">
              <div className="overflow-hidden rounded-lg">
                <img 
                  src="/img/amu2.jpg" 
                  alt="Экипировка"
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-light mb-2">Экипировка</h3>
                <p className="text-gray-500 text-sm">Для всадника: каски, бриджи, боты, шпоры</p>
                <p className="text-gray-400 text-sm mt-2">от 2 500 ₽</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Бренды */}
      <div className="py-20 px-4 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 text-sm tracking-wider mb-6">БРЕНДЫ</p>
        <div className="flex flex-wrap justify-center gap-12 text-gray-500 text-xl font-light">
          <span>Stübben</span>
          <span>Cavallo</span>
          <span>Kieffer</span>
          <span>Pikeur</span>
          <span>Equiline</span>
        </div>
      </div>
    </div>
  );
}

export default Home;