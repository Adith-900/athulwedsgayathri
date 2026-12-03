import { useState, useRef } from 'react';
import CoverPage from './components/CoverPage';
import TopBar from './components/TopBar';
import HeroSection from './components/HeroSection';
import DateCountdown from './components/DateCountdown';
import EventDetails from './components/EventDetails';
import RsvpSection from './components/RsvpSection';
import FooterSection from './components/FooterSection';
import BackgroundParticles from './components/BackgroundParticles';
import './index.css';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.currentTime = 1;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(e => console.log("Autoplay blocked:", e));
      }
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {/* Audio element is rendered here but not preloaded to save bandwidth and speed up initial page load */}
      <audio ref={audioRef} preload="none" loop src="/musiclaundry-khwaab-ka-musafir-romantic-hindi-song-ai-music-original-lyrics-477286.mp3" />

      {!isOpened && <CoverPage onOpen={handleOpen} />}

      {isOpened && (
        <div className="main-app" style={{ animation: 'fadeInOnly 1.2s ease forwards' }}>
          <BackgroundParticles />
          <TopBar isPlaying={isPlaying} toggleAudio={toggleAudio} />
          <HeroSection />
          <DateCountdown />
          <EventDetails />
          <RsvpSection />
          <FooterSection />
        </div>
      )}
    </>
  );
}

export default App;
