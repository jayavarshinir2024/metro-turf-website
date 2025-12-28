import { useState } from 'react';
import './Dashboard.css';
import './EnhancedStyles.css';
import './AboutEnhanced.css';
import './ContactEnhanced.css';
import BookingSystem from './components/BookingSystem';
import TurfGallery from './components/TurfGallery';
import HeroSlider from './components/HeroSlider';
import { FaHome, FaCalendarAlt, FaImages, FaInfoCircle, FaPhoneAlt, FaClock, FaMapMarkerAlt, FaEnvelope, FaDollarSign, FaBolt, FaStar, FaCheckCircle, FaUsers, FaTrophy, FaQuoteLeft, FaBullseye, FaLightbulb, FaBuilding, FaCalendarCheck, FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { GiCricketBat } from 'react-icons/gi';

export default function Dashboard() {
  const [selectedMenu, setSelectedMenu] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const HomePage = () => (
    <div className="home-page">
      <HeroSlider onBookNow={() => setSelectedMenu('booking')} />

      <section className="highlights-section">
        <h2>Why Choose Metro Turf?</h2>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon"><GiCricketBat size={48} color="#09246d" /></div>
            <h3>Professional Pitch</h3>
            <p>International standard cricket pitch with premium synthetic turf</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon"><FaDollarSign size={48} color="#09246d" /></div>
            <h3>Affordable Rates</h3>
            <p>Starting from ₹500/hour on weekdays</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon"><FaBolt size={48} color="#09246d" /></div>
            <h3>Instant Booking</h3>
            <p>Book online and get instant confirmation</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon"><FaStar size={48} color="#09246d" /></div>
            <h3>Premium Facilities</h3>
            <p>Changing rooms, parking, and refreshments</p>
          </div>
        </div>
      </section>

      <section className="pricing-preview">
        <h2>Pricing</h2>
        <div className="pricing-cards">
          <div className="pricing-card">
            <h3>Weekday</h3>
            <div className="price-details">
              <div className="price-item">
                <span>Morning (Before 4 PM)</span>
                <strong>₹500/hr</strong>
              </div>
              <div className="price-item">
                <span>Evening (After 4 PM)</span>
                <strong>₹1000/hr</strong>
              </div>
            </div>
          </div>
          <div className="pricing-card featured">
            <div className="popular-badge">Popular</div>
            <h3>Weekend</h3>
            <div className="price-details">
              <div className="price-item">
                <span>Morning (Before 4 PM)</span>
                <strong>₹1000/hr</strong>
              </div>
              <div className="price-item">
                <span>Evening (After 4 PM)</span>
                <strong>₹1200/hr</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <FaUsers size={40} color="#fb9212" />
            <h3>5000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-card">
            <GiCricketBat size={40} color="#fb9212" />
            <h3>10000+</h3>
            <p>Matches Played</p>
          </div>
          <div className="stat-card">
            <FaTrophy size={40} color="#fb9212" />
            <h3>50+</h3>
            <p>Tournaments Hosted</p>
          </div>
          <div className="stat-card">
            <FaStar size={40} color="#fb9212" />
            <h3>4.9/5</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <FaQuoteLeft size={30} color="#09246d" className="quote-icon" />
            <p>"Best cricket turf in Chennai! The pitch quality is excellent and the staff is very professional. Highly recommended!"</p>
            <div className="testimonial-author">
              <strong>Rajesh Kumar</strong>
              <span>Regular Player</span>
            </div>
          </div>
          <div className="testimonial-card">
            <FaQuoteLeft size={30} color="#09246d" className="quote-icon" />
            <p>"Great facilities and affordable pricing. The floodlights make evening matches a real treat. Perfect for weekend games!"</p>
            <div className="testimonial-author">
              <strong>Priya Sharma</strong>
              <span>Team Captain</span>
            </div>
          </div>
          <div className="testimonial-card">
            <FaQuoteLeft size={30} color="#09246d" className="quote-icon" />
            <p>"Online booking is so convenient! The turf is always well-maintained and the changing rooms are clean. 5 stars!"</p>
            <div className="testimonial-author">
              <strong>Arun Vijay</strong>
              <span>Cricket Enthusiast</span>
            </div>
          </div>
        </div>
      </section>

      <section className="image-showcase">
        <h2>Experience Metro Turf</h2>
        <div className="showcase-grid">
          <div className="showcase-item large">
            <img src="/images/turf1.png" alt="Main Cricket Ground" />
            <div className="showcase-overlay">
              <h3>Professional Cricket Ground</h3>
            </div>
          </div>
          <div className="showcase-item">
            <img src="/images/turf2.png" alt="Night Matches" />
            <div className="showcase-overlay">
              <h3>Floodlit Matches</h3>
            </div>
          </div>
          <div className="showcase-item">
            <img src="/images/turf3.png" alt="Facilities" />
            <div className="showcase-overlay">
              <h3>Modern Facilities</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Metro Turf Vadachennai</h1>
        <p className="about-tagline">Chennai's Premier Cricket Arena - Where Champions Play</p>
      </div>

      {/* Introduction */}
      <div className="about-intro">
        <div className="intro-content">
          <h2>Welcome to Excellence</h2>
          <p>
            Metro Turf Vadachennai stands as Chennai's premier cricket facility, 
            delivering world-class amenities and an unparalleled sporting experience. 
            Strategically located in the vibrant heart of Vadachennai, our state-of-the-art 
            turf serves as the perfect venue for everyone—from casual players enjoying 
            weekend matches to serious athletes honing their skills.
          </p>
          <p>
            Since our establishment, we've been committed to fostering cricket excellence 
            and building a thriving sports community. Our facility combines professional-grade 
            infrastructure with exceptional customer service to create memorable sporting experiences.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <FaBullseye className="mv-icon" size={60} color="#09246d" />
            <h3>Our Mission</h3>
            <p>
              To provide accessible, world-class cricket facilities that inspire excellence, 
              promote healthy lifestyles, and unite the community through the spirit of sport.
            </p>
          </div>
          <div className="vision-card">
            <FaTrophy className="mv-icon" size={60} color="#09246d" />
            <h3>Our Vision</h3>
            <p>
              To be Chennai's most trusted and innovative cricket arena, nurturing talent 
              and creating champions while setting new standards in sports facility management.
            </p>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="key-features-section">
        <h2>Why Choose Metro Turf?</h2>
        <div className="features-showcase">
          <div className="feature-showcase-card">
            <FaBolt className="feature-showcase-icon" size={50} color="#fb9212" />
            <h3>Professional Infrastructure</h3>
            <p>International-standard synthetic turf with perfect bounce and consistency</p>
          </div>
          <div className="feature-showcase-card">
            <FaLightbulb className="feature-showcase-icon" size={50} color="#fb9212" />
            <h3>Premium Lighting</h3>
            <p>State-of-the-art LED floodlights for perfect visibility during night matches</p>
          </div>
          <div className="feature-showcase-card">
            <FaBuilding className="feature-showcase-icon" size={50} color="#fb9212" />
            <h3>Complete Facilities</h3>
            <p>Modern changing rooms, equipment rental, parking, and refreshment area</p>
          </div>
          <div className="feature-showcase-card">
            <FaCalendarCheck className="feature-showcase-icon" size={50} color="#fb9212" />
            <h3>Flexible Booking</h3>
            <p>Easy online booking with flexible time slots from early morning to late night</p>
          </div>
        </div>
      </div>

      {/* Comprehensive Facilities List */}
      <div className="facilities-detail-section">
        <h2>Our Comprehensive Facilities</h2>
        <div className="facilities-grid">
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Professional Cricket Pitch</h4>
            <p>Premium synthetic turf with international standards</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>LED Floodlighting</h4>
            <p>High-intensity lights for crystal-clear night matches</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Changing Rooms</h4>
            <p>Modern facilities with showers and secure lockers</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Secure Parking</h4>
            <p>Ample parking space for 50+ vehicles</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Equipment Rental</h4>
            <p>Quality cricket gear available for rent</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Refreshment Area</h4>
            <p>Snacks and beverages to keep you energized</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Coaching Services</h4>
            <p>Professional coaching for all skill levels</p>
          </div>
          <div className="facility-detail-card">
            <FaCheckCircle className="facility-icon" />
            <h4>Event Hosting</h4>
            <p>Perfect venue for tournaments and corporate events</p>
          </div>
        </div>
      </div>

      {/* Operating Info */}
      <div className="operating-info">
        <div className="info-card">
          <FaClock className="info-icon" size={55} color="#09246d" />
          <h3>Operating Hours</h3>
          <p className="info-highlight">7 Days a Week</p>
          <p>Morning: 6:00 AM - 12:00 PM</p>
          <p>Evening: 12:00 PM - 11:00 PM</p>
        </div>
        <div className="info-card">
          <FaMapMarkerAlt className="info-icon" size={55} color="#09246d" />
          <h3>Location</h3>
          <p className="info-highlight">Vadachennai, Chennai</p>
          <p>Easily accessible from all parts of Chennai</p>
          <p>Well-connected by public transport</p>
        </div>
        <div className="info-card">
          <FaPhoneAlt className="info-icon" size={55} color="#09246d" />
          <h3>Contact Us</h3>
          <p className="info-highlight">Always Available</p>
          <p>Phone: 9444057364</p>
          <p>Quick response guaranteed</p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="about-cta">
        <h2>Ready to Play?</h2>
        <p>Book your slot today and experience the best cricket facility in Chennai!</p>
        <button className="cta-button" onClick={() => setSelectedMenu('booking')}>
          Book Your Slot Now
        </button>
      </div>
    </div>
  );

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const ContactPage = () => (
    <div className="contact-page">
      {/* Contact Hero */}
      <div className="contact-hero">
        <h1>Get in Touch</h1>
        <p className="contact-tagline">We're here to help and answer any questions you might have</p>
      </div>

      {/* Contact Info Cards */}
      <div className="contact-info-section">
        <h2>How to Reach Us</h2>
        <p>Multiple ways to connect with Metro Turf - choose what works best for you</p>
        <div className="contact-info-grid">
          <div className="contact-info-card">
            <div className="contact-card-icon">
              <FaMapMarkerAlt size={40} color="#09246d" />
            </div>
            <h3>Visit Us</h3>
            <p><strong>Metro Turf Vadachennai</strong></p>
            <p>Vadachennai, Chennai</p>
            <p>Tamil Nadu, India</p>
          </div>
          
          <div className="contact-info-card">
            <div className="contact-card-icon">
              <FaPhoneAlt size={40} color="#09246d" />
            </div>
            <h3>Call Us</h3>
            <p><strong>+91 9444057364</strong></p>
            <p>+91 9003075577</p>
            <p>+91 7305096737</p>
          </div>
          
          <div className="contact-info-card">
            <div className="contact-card-icon">
              <FaEnvelope size={40} color="#09246d" />
            </div>
            <h3>Email Us</h3>
            <p><strong>info@metroturf.com</strong></p>
            <p>bookings@metroturf.com</p>
            <p>support@metroturf.com</p>
          </div>
          
          <div className="contact-info-card">
            <div className="contact-card-icon">
              <FaClock size={40} color="#09246d" />
            </div>
            <h3>Operating Hours</h3>
            <p><strong>Open Daily</strong></p>
            <p>Morning: 6:00 AM - 12:00 PM</p>
            <p>Evening: 12:00 PM - 11:00 PM</p>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="contact-form-section">
        <div className="contact-form-wrapper">
          {/* Left Sidebar with Information */}
          <div className="form-info-sidebar">
            <h3>Why Contact Us?</h3>
            <p>Whether you have questions about our facilities, want to book a slot, or need assistance, we're here to help!</p>
            
            <div className="sidebar-benefits">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaClock size={22} color="#fb9212" />
                </div>
                <span>Response within 24 hours</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle size={22} color="#fb9212" />
                </div>
                <span>Expert assistance available</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCalendarAlt size={22} color="#fb9212" />
                </div>
                <span>Easy booking support</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaPhoneAlt size={22} color="#fb9212" />
                </div>
                <span>24/7 customer support</span>
              </div>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div className="form-container">
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and we'll get back to you as soon as possible</p>
          </div>
          
          {formSubmitted ? (
            <div className="success-message-enhanced">
              <FaCheckCircle size={70} color="#09246d" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="enhanced-form">
              <div className="form-row">
                <div className="form-field">
                  <label><FaUsers size={18} /> Your Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Enter your full name" 
                    value={formData.name}
                    onChange={handleFormChange}
                    required 
                  />
                </div>
                <div className="form-field">
                  <label><FaEnvelope size={18} /> Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="your.email@example.com" 
                    value={formData.email}
                    onChange={handleFormChange}
                    required 
                  />
                </div>
              </div>
              
              <div className="form-field">
                <label><FaPhoneAlt size={18} /> Phone Number *</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="+91 XXXXX XXXXX" 
                  value={formData.phone}
                  onChange={handleFormChange}
                  required 
                />
              </div>
              
              <div className="form-field">
                <label><FaEnvelope size={18} /> Your Message *</label>
                <textarea 
                  name="message"
                  placeholder="Tell us how we can help you..." 
                  rows="6" 
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn-enhanced">
                <FaEnvelope size={20} />
                Send Message
              </button>
            </form>
          )}
        </div>
        </div>
      </div>

      {/* Social Media & Quick Actions */}
      <div className="contact-actions">
        <h3>Connect With Us</h3>
        <p>Follow us on social media for updates, offers, and cricket community news</p>
        <div className="social-links">
          <a href="#" className="social-btn facebook">
            <FaFacebook size={24} />
            <span>Facebook</span>
          </a>
          <a href="#" className="social-btn instagram">
            <FaInstagram size={24} />
            <span>Instagram</span>
          </a>
          <a href="#" className="social-btn twitter">
            <FaTwitter size={24} />
            <span>Twitter</span>
          </a>
          <a href="https://wa.me/919444057364" className="social-btn whatsapp" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp size={24} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Quick Contact CTA */}
      <div className="quick-contact-cta">
        <h2>Ready to Book?</h2>
        <p>Don't wait! Book your slot now and experience the best cricket facility in Chennai</p>
        <button className="cta-button" onClick={() => setSelectedMenu('booking')}>
          <FaCalendarAlt size={20} />
          Book Your Slot Now
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(selectedMenu) {
      case 'home':
        return <HomePage />;
      case 'booking':
        return <BookingSystem />;
      case 'gallery':
        return <TurfGallery />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <img src="/images/logo.png" alt="Metro Turf Logo" className="header-logo" onError={(e) => e.target.style.display = 'none'} />
            <div>
              <h1>Metro Turf Vadachennai</h1>
              <p className="subtitle">Chennai's Premier Cricket Arena</p>
            </div>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setSelectedMenu('booking')}>
            <FaCalendarAlt size={18} style={{marginRight: '8px'}} />
            Book Now
          </button>
        </div>
      </header>

      <nav className="dashboard-nav">
        {[
          { id: 'home', label: 'Home', Icon: FaHome },
          { id: 'booking', label: 'Book Slot', Icon: FaCalendarAlt },
          { id: 'gallery', label: 'Gallery', Icon: FaImages },
          { id: 'about', label: 'About', Icon: FaInfoCircle },
          { id: 'contact', label: 'Contact', Icon: FaPhoneAlt }
        ].map((item) => (
          <button
            key={item.id}
            className={`nav-item ${selectedMenu === item.id ? 'active' : ''}`}
            onClick={() => setSelectedMenu(item.id)}
          >
            <item.Icon size={20} className="nav-icon" />
            {item.label}
          </button>
        ))}
      </nav>

      <main className="dashboard-main">
        {renderContent()}
      </main>

      <footer className="dashboard-footer">
        <p>&copy; 2025 Metro Turf Vadachennai. All rights reserved.</p>
        <p>Chennai's Premier Cricket Arena</p>
      </footer>
    </div>
  );
}
