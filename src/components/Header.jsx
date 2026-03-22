import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className='sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm'>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-xl tracking-wide text-gray-800">
            <Link to='/'>EquiShop</Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-500 hover:text-gray-800 transition text-sm">Главная</Link>
            <Link to="/catalog" className="text-gray-500 hover:text-gray-800 transition text-sm">Каталог</Link>
            <Link to="/profile" className="text-gray-500 hover:text-gray-800 transition text-sm">Профиль</Link>
            <Link to="/feedbackForm" className="text-gray-500 hover:text-gray-800 transition text-sm">Обратная связь</Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-500 hover:text-gray-800 transition text-sm">Вход</Link>
            <Link to="/cart" className="text-gray-500 hover:text-gray-800 transition text-sm">Корзина</Link>
          </div>
        </div>

        <div className="md:hidden flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
          <Link to="/" className="text-gray-500 text-xs">Главная</Link>
          <Link to="/catalog" className="text-gray-500 text-xs">Каталог</Link>
          <Link to="/cart" className="text-gray-500 text-xs">Корзина</Link>
          <Link to="/profile" className="text-gray-500 text-xs">Профиль</Link>
          <Link to="/feedbackForm" className="text-gray-500 text-xs">Связь</Link>
          <Link to="/login" className="text-gray-500 text-xs">Вход</Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;