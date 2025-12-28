import { useState } from 'react';
import './BookingSystem.css';
import { FaCalendarAlt, FaClock, FaUser, FaPhoneAlt, FaEnvelope, FaCheckCircle, FaRupeeSign, FaMapMarkerAlt } from 'react-icons/fa';

export default function BookingSystem() {
  const [bookingData, setBookingData] = useState({
    date: '',
    timeSlot: '',
    duration: 1,
    name: '',
    phone: '',
    email: ''
  });

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Generate time slots from 6 AM to 11 PM
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 6; hour <= 23; hour++) {
      const time = hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`;
      const endTime = hour + 1 > 12 ? `${hour + 1 - 12}:00 PM` : `${hour + 1}:00 AM`;
      slots.push({
        time: `${time} - ${endTime}`,
        hour: hour,
        available: Math.random() > 0.3 // Random availability for demo
      });
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Calculate price based on day and time
  const calculatePrice = (date, hour) => {
    if (!date || !hour) return 0;
    
    const selectedDate = new Date(date);
    const isWeekend = selectedDate.getDay() === 0 || selectedDate.getDay() === 6;
    
    if (isWeekend) {
      return hour < 16 ? 1000 : 1200;
    } else {
      return hour < 16 ? 500 : 1000;
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setBookingData({ ...bookingData, timeSlot: slot.time });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = calculatePrice(bookingData.date, selectedSlot?.hour) * bookingData.duration;
    
    setBookingConfirmed(true);
    
    setTimeout(() => {
      setBookingConfirmed(false);
      setBookingData({
        date: '',
        timeSlot: '',
        duration: 1,
        name: '',
        phone: '',
        email: ''
      });
      setSelectedSlot(null);
    }, 5000);
  };

  const currentPrice = calculatePrice(bookingData.date, selectedSlot?.hour);
  const totalPrice = currentPrice * bookingData.duration;

  return (
    <div className="booking-system">
      {bookingConfirmed ? (
        <div className="booking-success">
          <div className="success-animation">
            <FaCheckCircle size={80} color="#4caf50" />
          </div>
          <h2>Booking Confirmed!</h2>
          <p>Your slot has been successfully booked.</p>
          <div className="success-details">
            <div className="detail-item">
              <FaUser size={20} />
              <span>{bookingData.name}</span>
            </div>
            <div className="detail-item">
              <FaCalendarAlt size={20} />
              <span>{new Date(bookingData.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="detail-item">
              <FaClock size={20} />
              <span>{bookingData.timeSlot}</span>
            </div>
            <div className="detail-item">
              <FaRupeeSign size={20} />
              <span>Total: ₹{totalPrice}</span>
            </div>
          </div>
          <p className="success-note">Confirmation sent to {bookingData.email}</p>
        </div>
      ) : (
        <>
          <div className="booking-header">
            <div className="header-icon">
              <FaCalendarAlt size={50} color="#ffffff" />
            </div>
            <h2>Book Your Cricket Slot</h2>
            <p>Reserve your spot in just a few clicks</p>
            <div className="header-features">
              <div className="feature-badge">
                <FaCheckCircle size={16} />
                <span>Instant Confirmation</span>
              </div>
              <div className="feature-badge">
                <FaMapMarkerAlt size={16} />
                <span>Prime Location</span>
              </div>
              <div className="feature-badge">
                <FaClock size={16} />
                <span>Flexible Timing</span>
              </div>
            </div>
          </div>

      <form onSubmit={handleSubmit} className="booking-form">
        {/* Date Selection */}
        <div className="form-section">
          <label className="form-label">
            <FaCalendarAlt className="label-icon" />
            Select Date
          </label>
          <input
            type="date"
            className="form-input"
            value={bookingData.date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
            required
          />
          {bookingData.date && (
            <div className="date-info">
              {new Date(bookingData.date).getDay() === 0 || new Date(bookingData.date).getDay() === 6 ? (
                <span className="weekend-badge">🎉 Weekend Rates Apply</span>
              ) : (
                <span className="weekday-badge">💼 Weekday Rates Apply</span>
              )}
            </div>
          )}
        </div>

        {/* Pricing Info */}
        {bookingData.date && (
          <div className="pricing-info">
            <div className="pricing-header">
              <FaRupeeSign size={24} />
              <h3>Today's Pricing</h3>
            </div>
            <div className="pricing-grid">
              {new Date(bookingData.date).getDay() === 0 || new Date(bookingData.date).getDay() === 6 ? (
                <>
                  <div className="price-item">
                    <div className="price-icon">☀️</div>
                    <span>Morning Slot</span>
                    <strong>₹1000/hr</strong>
                    <small>Before 4 PM</small>
                  </div>
                  <div className="price-item featured">
                    <div className="price-icon">🌙</div>
                    <span>Evening Slot</span>
                    <strong>₹1200/hr</strong>
                    <small>After 4 PM</small>
                  </div>
                </>
              ) : (
                <>
                  <div className="price-item">
                    <div className="price-icon">☀️</div>
                    <span>Morning Slot</span>
                    <strong>₹500/hr</strong>
                    <small>Before 4 PM</small>
                  </div>
                  <div className="price-item featured">
                    <div className="price-icon">🌙</div>
                    <span>Evening Slot</span>
                    <strong>₹1000/hr</strong>
                    <small>After 4 PM</small>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Time Slot Selection */}
        {bookingData.date && (
          <div className="form-section">
            <label className="form-label">
              <FaClock className="label-icon" />
              Select Time Slot
            </label>
            <div className="time-slots-grid">
              {timeSlots.map((slot, index) => (
                <button
                  key={index}
                  type="button"
                  className={`time-slot ${selectedSlot?.time === slot.time ? 'selected' : ''} ${!slot.available ? 'disabled' : ''}`}
                  onClick={() => slot.available && handleSlotSelect(slot)}
                  disabled={!slot.available}
                >
                  <span className="slot-time">{slot.time}</span>
                  <span className="slot-price">₹{calculatePrice(bookingData.date, slot.hour)}</span>
                  {!slot.available && <span className="slot-status">Booked</span>}
                  {selectedSlot?.time === slot.time && <FaCheckCircle className="check-icon" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Duration Selection */}
        {selectedSlot && (
          <div className="form-section">
            <label className="form-label">
              <FaClock className="label-icon" />
              Duration (Hours)
            </label>
            <select
              className="form-input"
              value={bookingData.duration}
              onChange={(e) => setBookingData({ ...bookingData, duration: parseInt(e.target.value) })}
            >
              {[1, 2, 3, 4].map(num => (
                <option key={num} value={num}>{num} Hour{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        )}

        {/* Personal Information */}
        {selectedSlot && (
          <>
            <div className="personal-info-header">
              <h3>Your Information</h3>
              <p>We'll use this to confirm your booking</p>
            </div>
            
            <div className="form-section">
              <label className="form-label">
                <FaUser className="label-icon" />
                Full Name
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your name"
                value={bookingData.name}
                onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-section">
              <label className="form-label">
                <FaPhoneAlt className="label-icon" />
                Phone Number
              </label>
              <input
                type="tel"
                className="form-input"
                placeholder="+91 XXXXX XXXXX"
                value={bookingData.phone}
                onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                required
              />
            </div>

            <div className="form-section">
              <label className="form-label">
                <FaEnvelope className="label-icon" />
                Email Address
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={bookingData.email}
                onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                required
              />
            </div>

            {/* Total Summary */}
            <div className="booking-summary">
              <div className="summary-header">
                <h3>Booking Summary</h3>
                <div className="summary-icon">📋</div>
              </div>
              <div className="summary-row">
                <span><FaCalendarAlt size={16} /> Date:</span>
                <strong>{new Date(bookingData.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
              </div>
              <div className="summary-row">
                <span><FaClock size={16} /> Time:</span>
                <strong>{bookingData.timeSlot}</strong>
              </div>
              <div className="summary-row">
                <span><FaClock size={16} /> Duration:</span>
                <strong>{bookingData.duration} hour(s)</strong>
              </div>
              <div className="summary-row">
                <span><FaRupeeSign size={16} /> Rate:</span>
                <strong>₹{currentPrice}/hr</strong>
              </div>
              <div className="summary-row total">
                <span><FaRupeeSign size={18} /> Total Amount:</span>
                <strong>₹{totalPrice}</strong>
              </div>
            </div>

            <button type="submit" className="btn-book">
              <FaCheckCircle size={20} />
              Confirm Booking - Pay ₹{totalPrice}
            </button>
          </>
        )}
      </form>
        </>
      )}
    </div>
  );
}
