import React from "react";
import "./ShareExperience.css";

const ShareExperience = () => {
  const socialPlatforms = [
    {
      name: "TIKTOK",
      image: "/assets/img1.png",
    },
    {
      name: "IG",
      image: "/assets/img2.png",
    },
    {
      name: "SNAP",
      image: "/assets/img3.png",
    },
  ];

  return (
    <section className="share-experience-wrapper">
      <div className="experience-title">
        STAY CONNECTED & SHARE
        <br />
        YOUR EXPERIENCE WITH US!
      </div>

      <div className="social-platforms-row">
        {socialPlatforms.map((platform, index) => (
          <div className="platform-container" key={platform.name}>
            <img
              src={platform.image}
              alt={platform.name}
              className="platform-image"
            />
            <span className="platform-name">{platform.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShareExperience;
