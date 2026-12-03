import { useEffect, useRef } from 'react';
import { Church, Wine, MapPin, Heart } from 'lucide-react';
import './EventDetails.css';

const EventDetails = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="events" ref={sectionRef}>
      {/* Edge-anchored watercolor illustration */}
      <div className="events-corner-art floral-art"></div>
      
      <div className="events-inner">
        <h2 className="events-heading reveal">Wedding Details</h2>
        <div className="events-divider reveal delay-1">
          <span className="ed-line"></span>
          <span className="ed-diamond">◆</span>
          <span className="ed-line"></span>
        </div>

        {/* Invitation message */}
        <p className="events-invite reveal delay-1">
          We solicit your gracious presence with family on the auspicious occasion of the marriage of our son
        </p>

        {/* Parents */}
        <div className="parents-section reveal delay-2">
          <div className="parents-card">
            <h3 className="parents-label">Groom's Family</h3>
            <p className="parents-name">Mrs. Sobha Ramesan<br/>&amp; Mr. Ramesan P</p>
            <p className="parents-address">Ambadi House, Kaithakunda<br/>Ramanattukara, Malappuram</p>
          </div>
          <div className="parents-divider">
            <span className="pd-dot"></span>
          </div>
          <div className="parents-card">
            <h3 className="parents-label">Bride's Family</h3>
            <p className="parents-name">Mrs. Beena<br/>&amp; Mr. Dinesan</p>
            <p className="parents-address">Karukanthottingal House<br/>Vettathoor, Edavannappara</p>
          </div>
        </div>

        {/* Ceremony & Reception cards */}
        <div className="event-cards reveal delay-3">
          <div className="event-card">
            <div className="card-icon-wrapper">
              <Heart size={32} strokeWidth={1} color="var(--color-primary)" />
            </div>
            <h3 className="card-title">The Ceremony</h3>
            <p className="card-time">11:00 AM -12:00 PM</p>
            <p className="card-venue">4 Seasons Auditorium<br/>Kaithakunda</p>
            <a
              href="https://maps.app.goo.gl/WW64rCXSMnZYeVTT8"
              target="_blank"
              rel="noopener noreferrer"
              className="card-map-btn"
            >
              <MapPin size={14} /> View Map
            </a>
          </div>

          {/* <div className="event-card">
            <div className="card-icon-wrapper">
              <Wine size={32} strokeWidth={1} color="var(--color-primary)" />
            </div>
            <h3 className="card-title">The Reception</h3>
            <p className="card-time">05:00 PM Onwards</p>
            <p className="card-venue">St. Thomas Church Parish Hall<br/>Thottumukkam</p>
            <a
              href="https://maps.google.com/?q=St+Thomas+Church+Parish+Hall+Thottumukkam"
              target="_blank"
              rel="noopener noreferrer"
              className="card-map-btn"
            >
              <MapPin size={14} /> View Map
            </a>
          </div> */}
        </div>

        <div className="compliments-box reveal delay-4">
          <img src="/lovebirds-icon.png" alt="Lovebirds" className="compliments-icon" loading="lazy" />
          <p className="compliments">
            We warmly invite you to join us at the wedding venue and bless the couple on their special day.<br/>
            With best compliments from<br/><br/>
            <strong>Theertha P</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
