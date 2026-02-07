import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { diabetesProducts } from '../data/categoryProducts';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const DiabetesPage = () => {
  return (
    <div className="category-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/"><FaHome /> Home</Link>
          <FaChevronRight />
          <span>Diabetes Care</span>
        </div>
      </div>

      {/* Category Banner */}
      <div className="category-banner" style={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #FFB6B6 100%)' }}>
        <div className="container">
          <div className="banner-content">
            <h1>Diabetes Care</h1>
            <p>Complete range of diabetes management products</p>
            <div className="category-features">
              <span>✓ Blood Sugar Monitors</span>
              <span>✓ Test Strips</span>
              <span>✓ Sugar-Free Products</span>
              <span>✓ Diabetic Nutrition</span>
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
              <h3>Showing {diabetesProducts.length} Products</h3>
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
            {diabetesProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Info */}
      <section className="category-info">
        <div className="container">
          <h2>About Diabetes Care</h2>
          <p>
            Managing diabetes requires the right tools and products. Our diabetes care section offers 
            everything from blood glucose monitors and test strips to sugar-free alternatives and 
            specialized nutrition. We provide quality products from trusted brands to help you maintain 
            healthy blood sugar levels and live a better life with diabetes.
          </p>
          <div className="info-cards">
            <div className="info-card">
              <h3>Regular Monitoring</h3>
              <p>Keep track of your blood sugar levels with our accurate monitoring devices</p>
            </div>
            <div className="info-card">
              <h3>Nutritional Support</h3>
              <p>Special diabetic-friendly nutrition products and supplements</p>
            </div>
            <div className="info-card">
              <h3>Expert Guidance</h3>
              <p>Get advice from healthcare professionals for better diabetes management</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DiabetesPage;