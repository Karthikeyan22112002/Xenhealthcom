import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { painReliefProducts } from '../data/categoryProducts';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const PainReliefPage = () => {
  return (
    <div className="category-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/"><FaHome /> Home</Link>
          <FaChevronRight />
          <span>Pain Relief</span>
        </div>
      </div>

      {/* Category Banner */}
      <div className="category-banner" style={{ background: 'linear-gradient(135deg, #DDA0DD 0%, #DA70D6 100%)' }}>
        <div className="container">
          <div className="banner-content">
            <h1>Pain Relief</h1>
            <p>Fast and effective solutions for all types of pain</p>
            <div className="category-features">
              <span>✓ Pain Medications</span>
              <span>✓ Topical Solutions</span>
              <span>✓ Support Products</span>
              <span>✓ Hot & Cold Therapy</span>
            </div>
          </div>
          <div className="banner-image">
            <span style={{ fontSize: '100px' }}>💉</span>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-left">
              <h3>Showing {painReliefProducts.length} Products</h3>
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
            {painReliefProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Info */}
      <section className="category-info">
        <div className="container">
          <h2>About Pain Relief</h2>
          <p>
            Don't let pain hold you back. Our pain relief category offers a comprehensive range 
            of products to manage various types of pain - from headaches and muscle pain to 
            joint pain and backaches. Find the right solution with our selection of oral medications, 
            topical applications, and supportive devices.
          </p>
          <div className="info-cards">
            <div className="info-card">
              <h3>Quick Relief</h3>
              <p>Fast-acting medications and sprays for immediate pain relief</p>
            </div>
            <div className="info-card">
              <h3>Targeted Solutions</h3>
              <p>Specific products for different types of pain and body parts</p>
            </div>
            <div className="info-card">
              <h3>Support Products</h3>
              <p>Belts, bands, and supports for long-term pain management</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PainReliefPage;