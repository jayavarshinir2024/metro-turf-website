import { useState } from 'react';
import './TurfGallery.css';
import { GiCricketBat } from 'react-icons/gi';
import { FaLightbulb, FaDoorOpen, FaParking, FaImages, FaExpand, FaChevronLeft, FaChevronRight, FaTimes, FaPlay } from 'react-icons/fa';
import { MdSportsCricket, MdNightlight, MdPeople, MdPlace } from 'react-icons/md';

export default function TurfGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Enhanced turf images with categories - You can easily add more images here
  const turfImages = [
    {
      id: 1,
      url: '/images/turf1.png',
      title: 'Main Cricket Ground',
      description: 'Our premium cricket pitch with professional setup and international standards',
      category: 'ground',
      featured: true
    },
    {
      id: 2,
      url: '/images/turf2.png',
      title: 'Night Match Setup',
      description: 'Experience cricket under the lights with our state-of-the-art LED floodlights',
      category: 'lighting',
      featured: false
    },
    {
      id: 3,
      url: '/images/turf3.png',
      title: 'Pitch Surface',
      description: 'High-quality synthetic turf surface for consistent bounce and performance',
      category: 'ground',
      featured: false
    },
    {
      id: 4,
      url: '/images/logo.png',
      title: 'Metro Turf Brand',
      description: 'Metro Turf Vadachennai - Chennai\'s Premier Cricket Arena',
      category: 'facilities',
      featured: false
    },
    {
      id: 5,
      url: '/images/turf4.png',
      title: 'Night Match Arena',
      description: 'Spectacular aerial view of our premium night matches with world-class lighting',
      category: 'lighting',
      featured: true
    },
    {
      id: 6,
      url: '/images/turf5.png',
      title: 'Night Match View',
      description: 'Perfect lighting conditions for evening matches with professional floodlights',
      category: 'lighting',
      featured: false
    },
    {
      id: 7,
      url: '/images/turf6.png',
      title: 'Outdoor Events & Activities',
      description: 'Perfect venue for all outdoor sports events and community gatherings',
      category: 'facilities',
      featured: false
    },
    {
      id: 8,
      url: '/images/turf7.png',
      title: 'Sports Day Celebrations',
      description: 'Host memorable sports events and tournaments with our comprehensive facilities',
      category: 'facilities',
      featured: false
    },
    {
      id: 9,
      url: '/images/turf8.png',
      title: 'Multi-Sport Arena',
      description: 'Versatile sports facility for cricket, football, and various outdoor activities',
      category: 'facilities',
      featured: false
    },
    // Add more images easily - just add more objects here with url, title, description, and category
    // Example:
    // {
    //   id: 5,
    //   url: '/images/turf4.png',
    //   title: 'Changing Rooms',
    //   description: 'Modern and clean changing facilities',
    //   category: 'facilities',
    //   featured: false
    // },
  ];

  const categories = [
    { id: 'all', label: 'All Photos', icon: <FaImages size={20} /> },
    { id: 'ground', label: 'Cricket Ground', icon: <MdSportsCricket size={20} /> },
    { id: 'lighting', label: 'Night Matches', icon: <MdNightlight size={20} /> },
    { id: 'facilities', label: 'Facilities', icon: <MdPlace size={20} /> }
  ];

  const filteredImages = activeCategory === 'all' 
    ? turfImages 
    : turfImages.filter(img => img.category === activeCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsPlaying(false);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  // Auto-play slideshow
  useState(() => {
    let interval;
    if (isPlaying && selectedImage) {
      interval = setInterval(nextImage, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedImage]);

  return (
    <div className="turf-gallery">
      <div className="gallery-hero">
        <div className="hero-content">
          <h2>Gallery</h2>
          <p>Explore our world-class cricket facility</p>
          <div className="hero-stats">
            <div className="stat">
              <FaImages size={24} />
              <span>{turfImages.length}+ Photos</span>
            </div>
            <div className="stat">
              <MdSportsCricket size={24} />
              <span>Professional Ground</span>
            </div>
            <div className="stat">
              <MdNightlight size={24} />
              <span>Night Matches</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.icon}
            <span>{cat.label}</span>
            <span className="count">
              ({cat.id === 'all' ? turfImages.length : turfImages.filter(img => img.category === cat.id).length})
            </span>
          </button>
        ))}
      </div>

      {/* Featured Image */}
      {activeCategory === 'all' && turfImages.find(img => img.featured) && (
        <div className="featured-section">
          <h3>Featured</h3>
          <div 
            className="featured-image"
            onClick={() => openLightbox(turfImages.find(img => img.featured), 0)}
          >
            <img src={turfImages.find(img => img.featured).url} alt="Featured" />
            <div className="featured-overlay">
              <FaExpand size={40} />
              <h4>{turfImages.find(img => img.featured).title}</h4>
              <p>{turfImages.find(img => img.featured).description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Grid */}
      <div className="gallery-section">
        <h3>{activeCategory === 'all' ? 'All Photos' : categories.find(c => c.id === activeCategory)?.label}</h3>
        <div className="gallery-grid-enhanced">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`gallery-item-enhanced ${image.featured ? 'featured-item' : ''}`}
              onClick={() => openLightbox(image, index)}
            >
              <div className="image-wrapper">
                <img
                  src={image.url}
                  alt={image.title}
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2309246d" width="400" height="300"/%3E%3Ctext fill="white" font-size="16" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + encodeURIComponent(image.title) + '%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="image-overlay-enhanced">
                  <div className="overlay-content">
                    <FaExpand size={30} className="expand-icon" />
                    <h4>{image.title}</h4>
                    <p>{image.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Navigation */}
      {selectedImage && (
        <div className="lightbox-enhanced" onClick={closeLightbox}>
          <button className="close-btn-enhanced" onClick={closeLightbox}>
            <FaTimes size={24} />
          </button>
          
          <button className="nav-btn prev-btn" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
            <FaChevronLeft size={30} />
          </button>
          
          <div className="lightbox-content-enhanced" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <div className="lightbox-info-enhanced">
              <div className="info-header">
                <h3>{selectedImage.title}</h3>
                <button 
                  className="play-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  <FaPlay size={16} />
                  {isPlaying ? 'Pause' : 'Play Slideshow'}
                </button>
              </div>
              <p>{selectedImage.description}</p>
              <div className="image-counter">
                {currentImageIndex + 1} / {filteredImages.length}
              </div>
            </div>
          </div>
          
          <button className="nav-btn next-btn" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
            <FaChevronRight size={30} />
          </button>
        </div>
      )}

      {/* Features Grid */}
      <div className="features-section">
        <h3>Our Facilities</h3>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><GiCricketBat size={48} color="#09246d" /></div>
            <h3>Professional Pitch</h3>
            <p>International standard cricket pitch with premium synthetic turf</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaLightbulb size={48} color="#09246d" /></div>
            <h3>LED Floodlights</h3>
            <p>High-quality LED floodlighting for evening and night matches</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaDoorOpen size={48} color="#09246d" /></div>
            <h3>Changing Rooms</h3>
            <p>Modern changing rooms with showers and lockers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaParking size={48} color="#09246d" /></div>
            <h3>Ample Parking</h3>
            <p>Secure parking space for 50+ vehicles</p>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="specifications">
        <h3>Turf Specifications</h3>
        <div className="specs-grid">
          <div className="spec-item">
            <strong>Surface Type:</strong>
            <span>Premium Synthetic Turf</span>
          </div>
          <div className="spec-item">
            <strong>Pitch Size:</strong>
            <span>Standard Cricket Pitch (22 yards)</span>
          </div>
          <div className="spec-item">
            <strong>Capacity:</strong>
            <span>22 Players + 100 Spectators</span>
          </div>
          <div className="spec-item">
            <strong>Lighting:</strong>
            <span>High-Intensity LED Floodlights (4000 Lux)</span>
          </div>
          <div className="spec-item">
            <strong>Equipment:</strong>
            <span>Professional Stumps, Mats & Boundary Ropes</span>
          </div>
          <div className="spec-item">
            <strong>Location:</strong>
            <span>Vadachennai, Chennai, Tamil Nadu</span>
          </div>
        </div>
      </div>
    </div>
  );
}
