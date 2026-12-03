import { useEffect, useState } from 'react';
import './BackgroundParticles.css';

const BackgroundParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate 30 floating particles
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      size: Math.random() * 8 + 3, // 3px to 11px
      left: Math.random() * 100, // 0 to 100vw
      duration: Math.random() * 20 + 20, // 20s to 40s for very slow subtle movement
      delay: Math.random() * 20,
      opacity: Math.random() * 0.3 + 0.1, // very subtle
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}vw`,
            '--max-opacity': p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `-${p.delay}s`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default BackgroundParticles;
