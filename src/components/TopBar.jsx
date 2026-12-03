import AudioToggle from './AudioToggle';
import './TopBar.css';

const TopBar = ({ isPlaying, toggleAudio }) => {
  return (
    <header className="top-bar">
      <div className="top-bar-inner">
        <span className="top-bar-initials">A & G</span>
        <div className="top-bar-actions">
          <AudioToggle isPlaying={isPlaying} toggleAudio={toggleAudio} />
          <a href="#rsvp" className="top-bar-rsvp">RSVP NOW</a>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
