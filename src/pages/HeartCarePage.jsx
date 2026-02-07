import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { heartCareProducts } from '../data/categoryProducts';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const HeartCarePage = () => {
  return (
    <div className="category-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/"><FaHome /> Home</Link>
          <FaChevronRight />
          <span>Heart Care</span>
        </div>
      </div>

      {/* Category Banner */}
      <div className="category-banner" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
        <div className="container">
          <div className="banner-content">
            <h1>Heart Care</h1>
            <p>Keep your heart healthy with our cardiovascular products</p>
            <div className="category-features">
              <span>✓ BP Monitors</span>
              <span>✓ Heart Supplements</span>
              <span>✓ ECG Devices</span>
              <span>✓ Cholesterol Management</span>
            </div>
          </div>
          <div className="banner-image">
            <span style={{ fontSize: '100px' }}>❤️</span>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-left">
              <h3>Showing {heartCareProducts.length} Products</h3>
            </div>
            <div className="filter-right">
              <select className="sort-dropdown">
                <option>Sort by: Relevance</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Discount</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="category-products">
        <div className="container">
          <div className="products-grid">
            {heartCareProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Info */}
      <section className="category-info">
        <div className="container">
          <h2>About Heart Care</h2>
          <p>
            Your heart is the engine of your body. Our heart care category offers comprehensive 
            solutions for cardiovascular health, including blood pressure monitors, heart-healthy 
            supplements, and diagnostic devices. Take charge of your heart health with products 
            designed to support and monitor your cardiovascular system.
          </p>
          <div className="info-cards">
            <div className="info-card">
              <h3>Monitor Regularly</h3>
              <p>Track your blood pressure and heart rate with advanced monitoring devices</p>
            </div>
            <div className="info-card">
              <h3>Heart Nutrition</h3>
              <p>Omega-3, CoQ10, and other supplements for heart health</p>
            </div>
            <div className="info-card">
              <h3>Prevention First</h3>
              <p>Preventive care products to maintain cardiovascular wellness</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeartCarePage;