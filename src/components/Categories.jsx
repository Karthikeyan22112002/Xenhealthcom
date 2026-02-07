import React from 'react';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  const navigate = useNavigate();
  
  const categories = [
    { id: 1, name: "Diabetes", icon: "🩺", color: "#FF6B6B", path: "/category/diabetes" },
    { id: 2, name: "Heart Care", icon: "❤️", color: "#4ECDC4", path: "/category/heart-care" },
    { id: 3, name: "Stomach Care", icon: "🏥", color: "#45B7D1", path: "/" },
    { id: 4, name: "Liver Care", icon: "🫀", color: "#96CEB4", path: "/" },
    { id: 5, name: "Kidney Care", icon: "🧬", color: "#FFEAA7", path: "/" },
    { id: 6, name: "Pain Relief", icon: "💉", color: "#DDA0DD", path: "/category/pain-relief" },
    { id: 7, name: "Fever", icon: "🌡️", color: "#98D8C8", path: "/" },
    { id: 8, name: "Vitamins", icon: "💊", color: "#F7DC6F", path: "/category/vitamins" },
    { id: 9, name: "Baby Care", icon: "👶", color: "#FFB6C1" },
    { id: 10, name: "Skin Care", icon: "✨", color: "#DDA0DD" },
    { id: 11, name: "Eye Care", icon: "👁️", color: "#87CEEB" },
    { id: 12, name: "Orthopedic", icon: "🦴", color: "#D2691E" },
    { id: 13, name: "Ayurveda", icon: "🌿", color: "#90EE90" },
    { id: 14, name: "Homeopathy", icon: "🌸", color: "#FFB6C1" },
  ];

  const handleCategoryClick = (path) => {
    navigate(path);
  };

  return (
    <section className="categories">
      <div className="container">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {categories.map(category => (
            <div 
              key={category.id} 
              className="category-card" 
              style={{ backgroundColor: category.color }}
              onClick={() => handleCategoryClick(category.path)}
            >
              <span className="category-icon">{category.icon}</span>
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;