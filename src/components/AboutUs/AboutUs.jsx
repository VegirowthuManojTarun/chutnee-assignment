import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="content-wrapper">
          <div className="text-content">
            <h2 className="section-heading">
              WHERE TRADITION <br /> MEETS INNOVATION IN <br /> EVERY BITE.
            </h2>
            <p className="description-text">
              Founded by a passionate husband-and-wife duo, Chutnee is London's
              go-to for a bold and refreshing twist on South Asian street food.
              Our dishes are crafted from cherished family recipes using
              hand-picked ingredients, blending authentic flavours with Western
              finesse.
            </p>
            <p className="description-text">
              From signature chai to inventive plates paired with our vibrant
              chutneys, every bite is made to surprise and comfort. More than a
              café, our House of Chai is an experience—where rich teas, soulful
              food, and fusion delights bring the warmth of home to every dish.
            </p>
            <button className="cta-button">VIEW ABOUT US</button>
          </div>

          <div className="media-content">
            <div className="video-container">
              <div className="video-play-btn">
                <span className="play-icon">▶</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
