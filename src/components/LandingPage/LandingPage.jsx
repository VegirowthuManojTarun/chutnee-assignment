import React from "react";
import "./LandingPage.css";

const LandingPage = () => {
  const menuCategories = [
    { title: "BREAKFAST", image: "breakfast.png", background: "backbreak.png" },
    {
      title: "STREET FOOD",
      image: "streetfood.png",
      background: "backstreet.png",
    },
    {
      title: "DESSERTS",
      image: "desserts.png",
      background: "backdesserts.png",
    },
    { title: "CHAI", image: "chaii.png", background: "backchai.png" },
    { title: "HOT DRINKS", image: "hotdrinks.png", background: "backhot.png" },
    {
      title: "COLD DRINKS",
      image: "colddrinks.png",
      background: "backcold.png",
    },
  ];

  return (
    <>
      {/* Menu Categories Section */}
      <div className="menu-categories-section">
        <div className="categories-header">
          <h2 className="categories-title">WHAT WE OFFER</h2>
        </div>

        <div className="categories-display">
          <img
            src="/assets/star3.png"
            alt="decoration"
            className="left-decoration"
          />

          <div className="categories-grid">
            {menuCategories.map((category, index) => (
              <div
                key={category.title}
                className="category-card"
                style={{
                  backgroundImage: `url(/assets/${category.background})`,
                }}
              >
                <img
                  src={`/assets/${category.image}`}
                  alt={category.title}
                  className="category-image"
                />
                <span className="category-title">{category.title}</span>
              </div>
            ))}
          </div>

          <img
            src="/assets/star4.png"
            alt="decoration"
            className="right-decoration"
          />
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section className="why-choose-us-section">
        <img
          src="/assets/star5.png"
          alt=""
          className="decorative-element top-left-star"
        />

        <div className="why-choose-content">
          <div className="visual-content">
            <img
              src="/assets/star6.png"
              alt=""
              className="small-star top-left-small"
            />
            <img
              src="/assets/whychoose.png"
              alt="Street Food"
              className="feature-image"
            />
            <img
              src="/assets/star7.png"
              alt=""
              className="small-star bottom-right-small"
            />
          </div>

          <div className="text-block">
            <h2 className="section-title">WHY CHOOSE CHUTNÉE</h2>
            <div className="section-subtitle">
              Fresh Flavours. Authentic Vibes.
            </div>
            <p className="section-description">
              Discover bold, South Asian-inspired cuisine in the heart of
              Southall. From indulgent halal breakfasts to refined fusion
              plates, Chutnée blends tradition with modern flair — all served in
              a vibrant, welcoming space.
            </p>

            <div className="statistics-row">
              <div className="stat-item">
                <div className="stat-number" style={{ color: "#16b34a" }}>
                  100%
                </div>
                <div className="stat-description">
                  Locally Sourced
                  <br />
                  Ingredients
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-number" style={{ color: "#11b3b5" }}>
                  98%
                </div>
                <div className="stat-description">
                  Friendly, Attentive
                  <br />
                  Service
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-number" style={{ color: "#a728a9" }}>
                  99%
                </div>
                <div className="stat-description">
                  Perfect for Social
                  <br />
                  Gatherings
                </div>
              </div>
            </div>
          </div>
        </div>

        <img
          src="/assets/star8.png"
          alt=""
          className="decorative-element bottom-right-star"
        />
      </section>
    </>
  );
};

export default LandingPage;
