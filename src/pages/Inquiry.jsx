import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { destinationsData } from '../data/travelData';

function Inquiry() {
  const [searchParams] = useSearchParams();
  const todayDate = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    destination: '',
    travelDate: '',
    travelers: 2,
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [formErrorBanner, setFormErrorBanner] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  // Pre-select destination if passed via URL query (?destination=...)
  useEffect(() => {
    const preselected = searchParams.get('destination');
    if (preselected) {
      const matched = destinationsData.find(
        (place) =>
          place.name.toLowerCase() === preselected.toLowerCase() ||
          `${place.name} (${place.location})`.toLowerCase() === preselected.toLowerCase()
      );
      if (matched) {
        setFormData((prev) => ({
          ...prev,
          destination: `${matched.name} (${matched.location})`
        }));
      }
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }

    if (formErrorBanner) {
      setFormErrorBanner('');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters long.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g., name@example.com).';
    }

    if (!formData.destination) {
      newErrors.destination = 'Please select your preferred destination.';
    }

    if (!formData.travelDate) {
      newErrors.travelDate = 'Please select your travel date.';
    } else if (formData.travelDate < todayDate) {
      newErrors.travelDate = 'Travel date cannot be in the past.';
    }

    const count = Number(formData.travelers);
    if (!count || count < 1 || count > 20) {
      newErrors.travelers = 'Please enter between 1 and 20 travelers.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a short message or trip preference.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters long.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    const errorKeys = Object.keys(validationErrors);

    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setFormErrorBanner(`Please fix the ${errorKeys.length} highlighted field(s) below before submitting.`);

      // Focus first invalid input for better UX
      const firstInvalidField = document.getElementById(errorKeys[0]);
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    setSubmittedData(formData);
    setErrors({});
    setFormErrorBanner('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewInquiry = () => {
    setSubmittedData(null);
    setErrors({});
    setFormErrorBanner('');
    setFormData({
      fullName: '',
      email: '',
      destination: '',
      travelDate: '',
      travelers: 2,
      message: ''
    });
  };

  return (
    <section className="section">
      <div className="section-header">
        <h2>Plan Your Dream <span>Trip</span></h2>
        <p>Fill out the travel inquiry form below and get a customized itinerary quote</p>
      </div>

      {submittedData ? (
        <div className="inquiry-success-card" role="status" aria-live="polite">
          <div className="success-icon">🎉</div>
          <h3>Travel Inquiry Submitted Successfully!</h3>
          <p>
            Thank you, <strong>{submittedData.fullName}</strong>! We have received your trip request
            and sent a confirmation summary to <strong>{submittedData.email}</strong>.
          </p>

          <div className="summary-box">
            <div><span>📍 Destination:</span> <strong>{submittedData.destination}</strong></div>
            <div><span>📅 Travel Date:</span> <strong>{submittedData.travelDate}</strong></div>
            <div><span>👥 Travelers:</span> <strong>{submittedData.travelers} Person(s)</strong></div>
            <div><span>💬 Notes:</span> <strong>{submittedData.message}</strong></div>
          </div>

          <button type="button" className="explore-btn" onClick={handleNewInquiry}>
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <div className="inquiry-container">
          <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
            {formErrorBanner && (
              <div className="form-error" role="alert" style={{ marginBottom: '1rem' }}>
                ⚠️ {formErrorBanner}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  className={errors.fullName ? 'input-error' : ''}
                />
                {errors.fullName && <span className="error-text" role="alert">⚠️ {errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="e.g., krushna@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="error-text" role="alert">⚠️ {errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="destination">Preferred Destination *</label>
                <select
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.destination)}
                  className={errors.destination ? 'input-error' : ''}
                >
                  <option value="">-- Choose a Destination --</option>
                  {destinationsData.map((place) => (
                    <option key={place.id} value={`${place.name} (${place.location})`}>
                      {place.name} — {place.price}
                    </option>
                  ))}
                  <option value="Custom Multi-City Tour">Custom Multi-City Tour</option>
                </select>
                {errors.destination && <span className="error-text" role="alert">⚠️ {errors.destination}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="travelDate">Travel Date *</label>
                <input
                  id="travelDate"
                  type="date"
                  name="travelDate"
                  min={todayDate}
                  value={formData.travelDate}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.travelDate)}
                  className={errors.travelDate ? 'input-error' : ''}
                />
                {errors.travelDate && <span className="error-text" role="alert">⚠️ {errors.travelDate}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="travelers">Number of Travelers *</label>
              <input
                id="travelers"
                type="number"
                name="travelers"
                min="1"
                max="20"
                value={formData.travelers}
                onChange={handleChange}
                aria-invalid={Boolean(errors.travelers)}
                className={errors.travelers ? 'input-error' : ''}
              />
              {errors.travelers && <span className="error-text" role="alert">⚠️ {errors.travelers}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message & Trip Preferences *</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us about hotel preference, budget, pickup city, or special requests..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                className={errors.message ? 'input-error' : ''}
              />
              {errors.message && <span className="error-text" role="alert">⚠️ {errors.message}</span>}
            </div>

            <button type="submit" className="submit-inquiry-btn">
              ✈️ Send Travel Inquiry
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Inquiry;