import React, { useState } from 'react';
import { FaShoppingCart, FaUser, FaSearch, FaPhone } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';

const Header = ({ setShowCart }) => {
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="contact-info">
              <FaPhone /> +1-234-567-8900 | 24x7 Support
            </div>
          </div>
        </div>
        
        <div className="header-main">
          <div className="container">
            <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
              <h1>XenHealth</h1>
              <span>Your Trusted Pharmacy</span>
            </Link>
            
            <div className="search-bar">
              <input type="text" placeholder="Search for medicines & health products..." />
              <button><FaSearch /></button>
            </div>
            
            <div className="header-actions">
              <button className="user-btn" onClick={() => setShowAuthModal(true)}>
                <FaUser /> Login/Signup
              </button>
              <button className="cart-btn" onClick={() => setShowCart(true)}>
                <FaShoppingCart />
                <span className="cart-count">{getCartCount()}</span>
                Cart
              </button>
            </div>
          </div>
        </div>
        
        <nav className="navbar">
          <div className="container">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/category/diabetes">Diabetes</Link></li>
              <li><Link to="/category/heart-care">Heart Care</Link></li>
              <li><Link to="/category/pain-relief">Pain Relief</Link></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Header;