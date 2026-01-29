 import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaGlobe
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      {/* SOCIAL ICONS */}
      <div className="footer-social">
        <FaFacebookF />
        <FaInstagram />
        <FaTwitter />
        <FaYoutube />
      </div>

      {/* LINKS */}
      <div className="footer-links">
        <div>
          <a href="#">Audio Description</a>
          <a href="#">Investor Relations</a>
          <a href="#">Legal Notices</a>
        </div>

        <div>
          <a href="#">Help Center</a>
          <a href="#">Jobs</a>
          <a href="#">Cookie Preferences</a>
        </div>

        <div>
          <a href="#">Gift Cards</a>
          <a href="#">Terms of Use</a>
          <a href="#">Corporate Information</a>
        </div>

        <div>
          <a href="#">Media Center</a>
          <a href="#">Privacy</a>
          <a href="#">Contact Us</a>
        </div>
      </div>

      {/* LANGUAGE */}
      <button className="language-btn">
        <FaGlobe /> English
      </button>

      <p className="footer-copy">
        © 2026 Netfilex, Inc. (Engineering Project)
      </p>
    </footer>
  );
}

export default Footer;
