import React from "react";
import "./Reservation.css";

const Reservation = () => {
  const popularDishes = [
    { image: "/assets/chicken.png", title: "CHICKEN BURGER" },
    { image: "/assets/panni.png", title: "PANNI POORI" },
    { image: "/assets/cake.png", title: "CHOCOLATE CAKE" },
    { image: "/assets/mango.png", title: "MANGO SHAKE" },
  ];

  const testimonialData = [
    {
      stars: 5,
      review:
        "NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.",
      reviewer: "Anu Ajit",
    },
    {
      stars: 5,
      review:
        "Amazing food quality and exceptional service. The fusion of traditional and modern flavors is absolutely delightful. Highly recommended for anyone looking for authentic taste.",
      reviewer: "Sarah Khan",
    },
    {
      stars: 5,
      review:
        "Perfect ambiance for family gatherings. The staff is friendly and the food is consistently excellent. Their chai collection is particularly impressive and authentic.",
      reviewer: "Michael Chen",
    },
  ];

  const videoReels = [
    "/assets/1.png",
    "/assets/2.png",
    "/assets/3.png",
    "/assets/4.png",
  ];

  return (
    <>
      {/* Table Reservation Section */}
      <section className="table-booking-section">
        <div className="booking-overlay"></div>
        <div className="booking-content">
          <h1 className="booking-title">
            RESERVE YOUR
            <br />
            TABLE AT CHUTNÉE
          </h1>
          <p className="booking-description">
            Whether you're planning a cozy breakfast, a family dinner, or
            <br />
            a special catch-up with friends — we've got the perfect seat
            <br />
            waiting for you.
          </p>
          <button className="reserve-table-btn">
            BOOK A TABLE <span className="reserve-arrow">›</span>
          </button>
        </div>

        <svg
          className="video-play-button"
          width="89"
          height="89"
          viewBox="0 0 89 89"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="44.2786" cy="44.2786" r="44.2786" fill="white" />
          <path
            d="M38.2654 52.9985V36.3786C38.2654 35.9236 38.426 35.542 38.7471 35.2337C39.0683 34.9254 39.443 34.7718 39.8712 34.7728C40.005 34.7728 40.1458 34.7926 40.2935 34.8322C40.4412 34.8719 40.5815 34.9323 40.7142 35.0137L53.8013 43.3236C54.0422 43.4842 54.2231 43.6849 54.3441 43.9258C54.4651 44.1667 54.525 44.4209 54.5239 44.6885C54.5229 44.9562 54.4629 45.2104 54.3441 45.4513C54.2253 45.6922 54.0443 45.8929 53.8013 46.0535L40.7142 54.3634C40.5804 54.4437 40.4401 54.5042 40.2935 54.5448C40.1468 54.5855 40.006 54.6053 39.8712 54.6042C39.443 54.6042 39.0683 54.4501 38.7471 54.1418C38.426 53.8335 38.2654 53.4524 38.2654 52.9985Z"
            fill="#FE1795"
          />
        </svg>
      </section>

      {/* Popular Dishes Section */}
      <section className="dishes-showcase">
        <div className="dishes-header">
          <h2>MOST POPULAR DISHES</h2>
          <p>
            Get a taste of what everyone's talking about. These are the Chutnée
            favorites our guests keep coming back for:
          </p>
        </div>

        <div className="dishes-display">
          <img src="/assets/star9.png" alt="" className="decorative-sticker" />
          {popularDishes.map((dish, index) => (
            <div className="dish-card" key={dish.title}>
              <img src={dish.image} className="dish-photo" alt={dish.title} />
              <div className="dish-name">{dish.title}</div>
            </div>
          ))}
        </div>

        <div className="dishes-menu-action">
          <a href="#menu" className="dishes-menu-link">
            VIEW MENU <span className="menu-arrow">{">"}</span>
          </a>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="reviews-section">
        <svg
          className="reviews-decoration"
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
        >
          <path
            d="M2,30 Q20,2 45,20 Q68,37 60,60 Q37,70 25,100"
            stroke="#ffefdc"
            strokeWidth="8"
            fill="none"
          />
        </svg>

        <div className="reviews-header">
          <h2>ABOUT US</h2>
          <h3>LOVE ABOUT US</h3>
        </div>

        <div className="reviews-grid">
          {testimonialData.map((testimonial, index) => (
            <div
              key={index}
              className={`review-card ${
                index % 2 === 0 ? "text-card" : "image-card"
              }`}
            >
              {index % 2 === 0 ? (
                <>
                  <div className="review-stars">
                    {"★".repeat(testimonial.stars)}
                  </div>
                  <div className="review-text">{testimonial.review}</div>
                  <div className="reviewer-name">{testimonial.reviewer}</div>
                </>
              ) : (
                <img
                  src={
                    index === 1 ? "/assets/dessert.png" : "/assets/person.png"
                  }
                  alt="Review visual"
                  className="review-image"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Video Reels Section */}
      <section className="video-reels-section">
        <img
          src="/assets/sticker1.png"
          alt=""
          className="reel-sticker left-sticker"
        />
        <img
          src="/assets/sticker2.png"
          alt=""
          className="reel-sticker right-sticker"
        />

        <div className="reels-header">
          <h2>WATCH OUR REELS</h2>
          <p>
            Get a taste of what everyone's talking about. These are the Chutnée
            favorites our guests keep coming back for:
          </p>
        </div>

        <div className="reels-display">
          {videoReels.map((videoSrc, index) => (
            <div className="reel-video-card" key={index}>
              <img src={videoSrc} alt={`Reel ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Reservation;
