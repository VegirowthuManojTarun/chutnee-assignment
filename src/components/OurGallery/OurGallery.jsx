import React, { useRef, useEffect } from "react";
import "./OurGallery.css";

const galleryImages = [
  "/assets/1.png",
  "/assets/2.png",
  "/assets/3.png",
  "/assets/4.png",
];

const OurGallery = () => {
  const galleryScrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = galleryScrollRef.current;
    let animationId;
    let startTime = Date.now();

    function autoScroll() {
      if (!scrollContainer) return;

      scrollContainer.scrollLeft += 1;

      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      }
      animationId = requestAnimationFrame(autoScroll);
    }

    animationId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const duplicatedImages = [...galleryImages, ...galleryImages];

  return (
    <section className="gallery-showcase-wrapper">
      <div className="gallery-main-title">OUR GALLERY</div>

      <div className="gallery-scroll-container">
        <div className="gallery-scroll-track" ref={galleryScrollRef}>
          {duplicatedImages.map((imageSrc, index) => (
            <div className="gallery-image-frame" key={index}>
              <img
                src={imageSrc}
                alt={`Gallery Item ${(index % galleryImages.length) + 1}`}
                className="gallery-item-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurGallery;
