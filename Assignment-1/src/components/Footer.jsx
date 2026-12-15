import { Heart, ExternalLink } from 'lucide-react';
import './Footer.css';

// Component 7: Footer
function Footer() {
  return (
    <footer className="footer">
      <h3 className="footer-name">PALLABI PRASAD</h3>
      <p className="footer-credit">
        Designed and developed with <Heart size={14} /> using React.
      </p>
      <p className="footer-copy">
        &copy; 2026 Pallabi Prasad. All Rights Reserved.
        <ExternalLink size={12} />
      </p>
    </footer>
  );
}

export default Footer;
