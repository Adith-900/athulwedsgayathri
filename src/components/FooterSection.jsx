import { Heart } from 'lucide-react';
import './FooterSection.css';

const FooterSection = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h2 className="footer-names">Athul & Gayathri</h2>
        <p className="footer-date">March 31, 2027</p>
        <div className="footer-divider">
          <span className="fd-line"></span>
          <Heart size={14} fill="currentColor" className="fd-heart" />
          <span className="fd-line"></span>
        </div>
        <p className="footer-note">
          We can't wait to celebrate with you!
        </p>
        <div className="footer-credits">
          &copy; {new Date().getFullYear()} Revoq Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
