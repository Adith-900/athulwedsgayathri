import { useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      {/* Soft watercolor background blobs */}
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>
      
      {/* Edge-anchored watercolor illustration */}
      <div className="hero-corner-art lovebirds-art"></div>
      <div className="hero-side-vine"></div>

      <div className="hero-inner">
        <p className="hero-label reveal">WE ARE GETTING MARRIED</p>

        <h1 className="hero-names reveal delay-1">
          <span className="hero-name"> Athul P</span>
          <span className="hero-amp">&amp;</span>
          <span className="hero-name">Gayathri</span>
        </h1>

        <div className="hero-divider reveal delay-2">
          <span className="hero-line"></span>
          <Heart size={14} fill="var(--color-primary)" color="var(--color-primary)" className="hero-diamond" />
          <span className="hero-line"></span>
        </div>

        <p className="hero-verse reveal delay-3">
          <em>"I found the one whom my soul loves"</em>
          <br />
          {/* <span className="hero-verse-ref">Song of Solomon 3:4</span> */}
        </p>

      </div>
    </section>
  );
};

export default HeroSection;
