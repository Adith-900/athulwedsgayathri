import { useState, useEffect, useRef } from 'react';
import './DateCountdown.css';

const DateCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const weddingDate = new Date('2027-03-31T11:00:00+05:30').getTime();

    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, weddingDate - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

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

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="save-date-section" ref={sectionRef}>
      <div className="save-date-inner">
        <h2 className="save-date-title reveal">Save The Date</h2>

        <div className="save-date-boxes reveal delay-1">
          <div className="info-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="info-icon">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <div className="info-text">
              <h3>March 31, 2027</h3>
              <p>Wednesday</p>
            </div>
          </div>
          
          <div className="info-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="info-icon">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <div className="info-text">
              <h3>4 Seasons Auditorium</h3>
              <p>Kaithakunda, Ramanattukara</p>
            </div>
          </div>
        </div>

        <div className="countdown-box reveal delay-2">
          <p className="countdown-subtitle">COUNTING DOWN THE DAYS</p>
          <div className="countdown-timer">
            <div className="timer-unit">
              <span className="timer-value">{pad(timeLeft.days)}</span>
              <span className="timer-label">Days</span>
            </div>
            <div className="timer-unit">
              <span className="timer-value">{pad(timeLeft.hours)}</span>
              <span className="timer-label">Hours</span>
            </div>
            <div className="timer-unit">
              <span className="timer-value">{pad(timeLeft.minutes)}</span>
              <span className="timer-label">Min</span>
            </div>
            <div className="timer-unit">
              <span className="timer-value">{pad(timeLeft.seconds)}</span>
              <span className="timer-label">Sec</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DateCountdown;
