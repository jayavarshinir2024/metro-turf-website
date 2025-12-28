import { useState, useEffect } from 'react';
import './HeroSlider.css';

const HeroSlider = ({ onBookNow }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/images/turf1.png',
      title: 'World-Class Cricket Facilities',
      subtitle: 'Professional Synthetic Turf',
      description: 'Experience the best cricket arena in Chennai'
    },
    {
      image: '/images/turf2.png',
      title: 'Floodlit Evening Matches',
      subtitle: 'Play Under the Lights',
      description: 'Premium lighting for night cricket'
    },
    {
      image: '/images/turf3.png',
      title: 'Book Your Slot Today',
      subtitle: 'Easy Online Booking',
      description: 'Instant confirmation and hassle-free booking'
    },
    {
      image: '/images/turf4.png',
      title: 'Premium Amenities',
      subtitle: 'Complete Facilities',
      description: 'Changing rooms, parking, and refreshments'
    }
  ];

  useEffect(() => {
    // Disable auto-slide on mobile for better performance
    if (window.innerWidth <= 768) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="hero-slider">
      <div className="slider-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''} ${
              index === (currentSlide - 1 + slides.length) % slides.length ? 'prev' : ''
            } ${index === (currentSlide + 1) % slides.length ? 'next' : ''}`}
          >
            <div className="slide-image">
              <img 
                src={slide.image} 
                alt={slide.title} 
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="slide-overlay"></div>
            </div>
            <div className="slide-content">
              <div className="slide-content-inner">
                <span className="slide-subtitle">{slide.subtitle}</span>
                <h1 className="slide-title">{slide.title}</h1>
                <p className="slide-description">{slide.description}</p>
                <div className="slide-actions">
                  <button className="btn-primary-hero" onClick={onBookNow}>
                    Book Now
                  </button>
                  <button className="btn-secondary-hero">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="slider-nav prev" onClick={prevSlide} aria-label="Previous slide">
        ‹
      </button>
      <button className="slider-nav next" onClick={nextSlide} aria-label="Next slide">
        ›
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="floating-cards">
        {[1, 2, 3].map((num) => (
          <div key={num} className={`floating-card card-${num}`}>
            <img src={`/images/turf${num + 4}.png`} alt={`Turf ${num + 4}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
