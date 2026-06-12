import React from "react";
import "./Categories.css";

const Categories = () => {
  const categories = [
    { name: "Orchard", count: "3 Properties", img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80" },
    { name: "Rose Cottage", count: "6 Properties", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },
    { name: "Ong Barn", count: "2 Properties", img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=80" },
    { name: "Beach House", count: "7 Properties", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80" },
    { name: "Family House", count: "1 Properties", img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80" }
  ];

  return (
    <section className="categories">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">We are offering the best real estate</span>
          <h2 className="section-title">Popular Categories</h2>
        </div>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <img src={category.img} alt={category.name} />
              <div className="category-overlay">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;