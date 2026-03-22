import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Catalog from './pages/Catalog';
import CategoryProduct from './pages/CategoryProduct';
import FeedbackForm from './pages/FeedbackForm';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Registration from './pages/Registration';
import ProfileEdit from './pages/ProfileEdit';
import ProfileOrders from './pages/ProfileOrders';
import Product from './pages/Product';
import Checkout from './pages/Checkout';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/catalog" element={<Catalog/>}/>
        <Route path="/categoryProduct" element={<CategoryProduct/>}/>
        <Route path="/feedbackForm" element={<FeedbackForm/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/registration" element={<Registration/>}/>
        <Route path="/profile/edit" element={<ProfileEdit/>}/>
        <Route path="/profile/orders" element={<ProfileOrders/>}/>
        <Route path="/product/:id" element={<Product/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;