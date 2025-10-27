import React, { useState, useEffect } from "react";
import "./BestSeller.css";

const BestSeller = () => {
  const [activeSlide, setActiveSlide] = useState(2);
  const [autoPlayPaused, setAutoPlayPaused] = useState(false);

  const menuItems = [
    { name: "BREAKFAST", image: "breakfast.png", backdrop: "backbreak.png" },
    {
      name: "STREET FOOD",
      image: "streetfood.png",
      backdrop: "backstreet.png",
    },
    { name: "DESSERTS", image: "desserts.png", backdrop: "backdesserts.png" },
    { name: "CHAI", image: "chaii.png", backdrop: "backchai.png" },
    { name: "HOT DRINKS", image: "hotdrinks.png", backdrop: "backhot.png" },
    { name: "COLD DRINKS", image: "colddrinks.png", backdrop: "backcold.png" },
  ];

  useEffect(() => {
    if (!autoPlayPaused) {
      const slideInterval = setInterval(() => {
        setActiveSlide((current) =>
          current === menuItems.length - 1 ? 0 : current + 1
        );
      }, 3000);

      return () => clearInterval(slideInterval);
    }
  }, [autoPlayPaused, menuItems.length]);

  const navigateToPrevious = () => {
    setAutoPlayPaused(true);
    setActiveSlide((current) =>
      current === 0 ? menuItems.length - 1 : current - 1
    );
    setTimeout(() => setAutoPlayPaused(false), 5000);
  };

  const navigateToNext = () => {
    setAutoPlayPaused(true);
    setActiveSlide((current) =>
      current === menuItems.length - 1 ? 0 : current + 1
    );
    setTimeout(() => setAutoPlayPaused(false), 5000);
  };

  const getDisplayItems = () => {
    const displayItems = [];
    for (let i = -1; i <= 1; i++) {
      const index = (activeSlide + i + menuItems.length) % menuItems.length;
      displayItems.push({ ...menuItems[index], slidePosition: i });
    }
    return displayItems;
  };

  return (
    <div
      className="best-seller-wrapper"
      onMouseEnter={() => setAutoPlayPaused(true)}
      onMouseLeave={() => setAutoPlayPaused(false)}
    >
      <h1 className="main-title">BEST SELLERS</h1>

      <div className="carousel-container">
        <button
          className="navigation-btn prev-btn"
          onClick={navigateToPrevious}
        >
          ‹
        </button>

        <div className="slides-track">
          {getDisplayItems().map((item, idx) => (
            <div
              key={idx}
              className={`slide-item ${
                item.slidePosition === 0 ? "center-slide" : ""
              } ${
                item.slidePosition === -1
                  ? "left-slide"
                  : item.slidePosition === 1
                  ? "right-slide"
                  : ""
              }`}
            >
              <div className="slide-background">
                <img
                  src={
                    item.slidePosition === 0
                      ? "/assets/bestseller1.png"
                      : "/assets/bestseller2.png"
                  }
                  alt=""
                  className="background-element"
                />
              </div>
              <img
                src={`/assets/${item.image}`}
                alt={item.name}
                className="slide-image"
              />
            </div>
          ))}
        </div>

        <button className="navigation-btn next-btn" onClick={navigateToNext}>
          ›
        </button>
      </div>

      <h2 className="current-item-name">{menuItems[activeSlide].name}</h2>

      <button className="menu-view-btn">
        VIEW MENU <span className="btn-arrow">→</span>
      </button>
    </div>
  );
};

export default BestSeller;
