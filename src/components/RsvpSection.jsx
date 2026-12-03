import { useEffect, useRef, useState } from 'react';
import { Send, PhoneCall, Loader2, CheckCircle2 } from 'lucide-react';
import './RsvpSection.css';

const RsvpSection = () => {
  const sectionRef = useRef(null);
  const [attending, setAttending] = useState('yes');
  const [bringingGuests, setBringingGuests] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    
    const elements = e.target.elements;
    
    // Construct the payload for our backend API
    const payload = {
      name: elements.name.value,
      email: elements.email.value || "Not provided",
      phone: elements.phone.value,
      attending: attending === 'yes' ? 'Yes, Gladly' : 'Regretfully, No',
      bringing_guests: bringingGuests ? 'Yes' : 'No',
      message: elements.message.value || "No message"
    };

    try {
      const response = await fetch("/api/send-rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      
      if (result.success || result.data) {
        setSubmitSuccess(true);
      } else {
        setSubmitError(true);
      }
    } catch (error) {
      console.error(error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rsvp" id="rsvp" ref={sectionRef}>
      <div className="rsvp-inner">
        <h2 className="rsvp-heading reveal">RSVP</h2>
        
        <div className="rsvp-divider reveal delay-1">
          <span className="rd-line"></span>
          <span className="rd-diamond">◆</span>
          <span className="rd-line"></span>
        </div>

        <p className="rsvp-subtitle reveal delay-1">
          We would be honoured to have you celebrate with us
        </p>

        <div className="rsvp-card reveal delay-2">
          {submitSuccess ? (
            <div className="rsvp-success-message">
              <CheckCircle2 size={48} className="success-icon" />
              <h3>Thank You!</h3>
              <p>Your RSVP has been successfully received. We can't wait to see you!</p>
              <button className="rsvp-submit" onClick={() => {
                setSubmitSuccess(false);
                setAttending('yes');
                setBringingGuests(false);
              }}>Submit Another</button>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label>Your Full Name *</label>
                <input type="text" name="name" placeholder="e.g. John Doe" required />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label>Email Address (Optional)</label>
                  <input type="email" name="email" placeholder="e.g. john@example.com" />
                </div>
                <div className="form-field">
                  <label>Phone Number *</label>
                  <input type="tel" name="phone" placeholder="e.g. 9000000000" required />
                </div>
              </div>

              <div className="form-field">
                <label>Will you be attending?</label>
                <div className="radio-group">
                  <label className={`radio-box ${attending === 'yes' ? 'active' : ''}`}>
                    <input 
                      type="radio" 
                      name="attending" 
                      value="yes" 
                      checked={attending === 'yes'} 
                      onChange={() => setAttending('yes')} 
                    />
                    <span className="radio-circle"></span>
                    Yes, Gladly!
                  </label>
                  <label className={`radio-box ${attending === 'no' ? 'active' : ''}`}>
                    <input 
                      type="radio" 
                      name="attending" 
                      value="no" 
                      checked={attending === 'no'} 
                      onChange={() => setAttending('no')} 
                    />
                    <span className="radio-circle"></span>
                    Regretfully, No
                  </label>
                </div>
              </div>

              {attending === 'yes' && (
                <div className="form-field checkbox-field">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      name="guests" 
                      checked={bringingGuests} 
                      onChange={(e) => setBringingGuests(e.target.checked)} 
                    />
                    <span className="checkbox-box"></span>
                    I am bringing additional guests
                  </label>
                </div>
              )}

              <div className="form-field">
                <label>Message to the couple (Optional)</label>
                <textarea name="message" placeholder="Share a warm wish, tip for the road, or a question..." rows="4"></textarea>
              </div>

              {submitError && (
                <div className="rsvp-error">
                  Something went wrong. Please try again or contact us directly.
                </div>
              )}

              <button type="submit" className="rsvp-submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <><Loader2 size={16} className="spinner" /> Sending RSVP...</>
                ) : (
                  <><Send size={16} /> Send RSVP</>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="rsvp-contact reveal delay-3">
          <p>Or reach us directly</p>
          <a href="tel:+918157918736" className="rsvp-phone">
            <PhoneCall size={14} /> +91 8157918736
          </a>
        </div>
      </div>
    </section>
  );
};

export default RsvpSection;
