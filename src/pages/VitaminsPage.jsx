import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { vitaminsProducts } from '../data/categoryProducts';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const VitaminsPage = () => {
  return (
    <div className="category-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/"><FaHome /> Home</Link>
          <FaChevronRight />
          <span>Vitamins & Supplements</span>
        </div>
      </div>

      {/* Category Banner */}
      <div className="category-banner" style={{ background: 'linear-gradient(135deg, #F7DC6F 0%, #F4D03F 100%)' }}>
        <div className="container">
          <div className="banner-content">
            <h1>Vitamins & Supplements</h1>
            <p>Essential nutrients for optimal health and wellness</p>
            <div className="category-features">
              <span>✓ Multivitamins</span>
              <span>✓ Single Vitamins</span>
              <span>✓ Minerals</span>
              <span>✓ Immunity Boosters</span>
            </div>
          </div>
          <div className="banner-image">
            <span style={{ fontSize: '100px' }}>💊</span>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-left">
              <h3>Showing {vitaminsProducts.length} Products</h3>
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
            {vitaminsProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Info */}
      <section className="category-info">
        <div className="container">
          <h2>About Vitamins & Supplements</h2>
          <p>
            Bridge the nutritional gaps in your diet with our comprehensive range of vitamins 
            and supplements. From essential vitamins like D3 and B-complex to specialized 
            supplements for hair, skin, and immunity, we have everything you need to support 
            your health goals and maintain optimal wellness.
          </p>
          <div className="info-cards">
            <div className="info-card">
              <h3>Daily Nutrition</h3>
              <p>Complete multivitamins for your daily nutritional needs</p>
            </div>
            <div className="info-card">
              <h3>Targeted Support</h3>
              <p>Specific vitamins for immunity, bones, skin, and more</p>
            </div>
            <div className="info-card">
              <h3>Quality Assured</h3>
              <p>Premium supplements from trusted pharmaceutical brands</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VitaminsPage;