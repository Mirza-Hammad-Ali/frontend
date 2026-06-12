import React from "react";
import "./NewsFeeds.css";

const NewsFeeds = () => {
  const news = [
    { tag: "Family House", title: "House ipsum dolor consectetur", date: "Marce 9, 2020", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80" },
    { tag: "Daily Apartment", title: "Daily ipsum dolor consectetur", date: "Marce 9, 2020", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80" },
    { tag: "Hotel Resort", title: "Resort ipsum dolor consectetur", date: "Marce 9, 2020", img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80" }
  ];

  return (
    <section className="news-feeds">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">News Feeds</h2>
        </div>
        
        <div className="news-grid">
          {news.map((item, index) => (
            <div className="news-card" key={index}>
              <img src={item.img} alt={item.title} className="news-image" />
              <div className="news-content">
                <p className="news-meta">By Admin | {item.date}</p>
                <h3 className="news-title">{item.tag}</h3>
                <p className="news-excerpt">
                  {item.title} adipisicing elit, sed do eius Lorum ipsum dolo ame conse.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsFeeds;