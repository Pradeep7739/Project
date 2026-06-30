import "./Footer.css"; // Import the external CSS file
import logo from "../Assets/logo.png";
import ic8 from "../Assets/ic8.png";
import ic9 from "../Assets/ic9.png";
import ic10 from "../Assets/ic10.png";
import ic11 from "../Assets/ic11.png";
import fimg from "../Assets/fimg.jpeg";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import Onlinecourse from "../Onlinecourse/Onlinecourse";

const Footer = () => {
  return (
  
    <footer className="footer">
      <div className="top-img"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${fimg})`,
        gap:'10rem'
      }}>
        <h1
        style={{
          fontWeight:'bold'
        }}>Looking for a Design Partner?</h1>
        <button style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.5rem 1rem",
          borderRadius: "50px",
          background:'linear-gradient(135deg, #EB5C18 0%, #F95055 45.72%, #CA2DB8 100%)',
          border: "1px solid #ef4444",
          color: "white",
          fontFamily: "inter, sans-serif",
          fontSize: "1.1rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 15px rgba(5, 94, 210, 0.2)",
          textDecoration: "none",
        }}>
          <a href=" "
        style={{
          textDecoration:'none',
          color:'white',
        }}>GET STARTED</a><div style={{
          height:'40px',
          width:'40px',
          borderRadius:'50%',
          background:'linear-gradient(135deg, #EB5C18 0%, #F95055 45.72%, #CA2DB8 100%)',
          alignContent:'center',
          justifyItems:'center',
          marginLeft:'10px',
        }}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5" color="white">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
        </svg>
        </div></button>
      </div>
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand-section">
            <img src={logo} alt="CodeXConquer Logo" className="footer-logo" />
            <h4 className="footer-brand">CodeXConquer</h4>
            <p className="footer-text">
              Innovation meets strategy, and technology empowers businesses. We
              are a trusted technology solutions provider, committed to
              delivering exceptional services.
            </p>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">SERVICES</h3>
            <ul className="footer-list">
              <li className="footer-list-item">
                <Link to={"/Digitalmarketing"}>
                  Digital Marketing
                </Link>
              </li>
              <li className="footer-list-item">
                <a href="https://codexconquer.com/web-development/">
                  Web Development
                </a>
              </li>
              <li className="footer-list-item">
                <Link to={"/Test"}>
                  App Development
                </Link>
              </li>
              <li className="footer-list-item">
                <Link to={"/Uiux"}>
                  UI/UX Design
                </Link>
              </li>
              <li className="footer-list-item">
                <Link to={"/Onlinecourse"}>
                  Online Courses
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">QUICK LINKS</h3>
            <ul className="footer-list">
              <li className="footer-list-item">
                <a href="https://codexconquer.com/">Home</a>
              </li>
              <li className="footer-list-item">
                <Link to={"/About"}>
                  About us
                </Link>
              </li>
              <li className="footer-list-item">
                <a href="https://codexconquer.com/contactus/">Contact Us</a>
              </li>
              <li className="footer-list-item">
                <a href="https://codexconquer.com/terms-conditions/">
                  Terms & Conditions
                </a>
              </li>
              <li className="footer-list-item">
                <Link to="/Privacy">Privacy Policy</Link>
              </li>
              <li className="footer-list-item">
                <a href="https://codexconquer.com/faqs/">FAQs</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">SUBSCRIBE</h3>
            <p className="footer-text">
              Stay updated with the latest news, insights, and updates from
              CodeXConquer.
            </p>
            <div className="footer-social">
              <h3 className="footer-tranding">TRENDING SERVICES</h3>
              <div className="footer-services">
                <div className="footer-service-item">
                  <div className="f-t-i1">
                    <a
                      href="https://codexconquer.com/web-development/"
                      className="footer-service-link">
                      <img
                        src={ic8}
                        alt="Trending icon 1"
                        className="footer-icon"
                      />
                    </a>
                  </div>
                </div>
                <div className="footer-service-item">
                  <div className="f-t-i2">
                    <a
                      href="https://codexconquer.com/web-development/"
                      className="footer-service-link">
                      <img
                        src={ic9}
                        alt="Trending icon 2"
                        className="footer-icon"
                      />
                    </a>
                  </div>
                </div>
                <div className="footer-service-item">
                  <div className="f-t-i3">
                    <a
                      href="https://codexconquer.com/web-development/"
                      className="footer-service-link">
                      <img
                        src={ic10}
                        alt="Trending icon 3"
                        className="footer-icon"
                      />
                    </a>
                  </div>
                </div>
                <div className="footer-service-item">
                  <div className="f-t-i4">
                    <a
                      href="https://codexconquer.com/web-development/"
                      className="footer-service-link">
                      <img
                        src={ic11}
                        alt="Trending icon 4"
                        className="footer-icon"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="media">
          <div className="media-list">
            <a
              href="https://www.facebook.com/share/1AZMKNj8KF/?mibextid=wwXIfr"
              className="media-list-item">
              <FaFacebookF className="social-icon" />
              Facebook
            </a>
            <a href="https://x.com/CodexConquer" className="media-list-item">
              <FaTwitter className="social-icon" />
              Twitter
            </a>
            <a
              href="https://www.linkedin.com/company/codexconquer/"
              className="media-list-item">
              <FaLinkedinIn className="social-icon" />
              Linkedin
            </a>
            <a
              href="https://www.instagram.com/codexconquer/"
              className="media-list-item">
              <FaInstagram className="social-icon" />
              Instagram
            </a>
            <a
              href="https://youtube.com/@codexquestmedia?si=ineexZe90bxod2pF"
              className="media-list-item">
              <FaYoutube className="social-icon" />
              YouTube
            </a>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © {new Date().getFullYear()} CodeXConquer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
    
  

  );
};

export default Footer;
