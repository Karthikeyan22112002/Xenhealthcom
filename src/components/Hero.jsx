import React from 'react';

const Hero = () => {
  const banners = [
    {
      id: 1,
      title: "Flat 25% OFF",
      subtitle: "On all medicines",
      image: "https://as1.ftcdn.net/v2/jpg/04/66/41/42/1000_F_466414200_TUwqAaiQOM9RhMG38DXW03WXbzh4lHkX.jpg"
    }
  ];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-slider">
          {banners.map(banner => (
            <div key={banner.id} className="hero-slide">
              <img src={banner.image} alt={banner.title} />
              <div className="hero-content">
                <h2>{banner.title}</h2>
                <p>{banner.subtitle}</p>
                <button className="btn-primary">Shop Now</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="features">
          <div className="feature">
            <h3>✓ Genuine Medicines</h3>
          </div>
          <div className="feature">
            <h3>✓ Secure Payment</h3>
          </div>
          <div className="feature">
            <h3>✓ Easy Returns</h3>
          </div>
          <div className="feature">
            <h3>✓ Free Delivery</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;