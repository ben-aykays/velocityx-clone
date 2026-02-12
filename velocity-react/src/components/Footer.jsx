import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h4>VelocityX</h4>
                        <p>Your ultimate destination for fitness and health.</p>
                    </div>
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul aria-label="Footer Navigation">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/program">Programs</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Contact Us</h4>
                        <ul aria-label="Contact Information">
                            <li><i className="fas fa-map-marker-alt" aria-hidden="true"></i> 123 Fitness St, City</li>
                            <li><i className="fas fa-phone" aria-hidden="true"></i> +123 456 7890</li>
                            <li><i className="fas fa-envelope" aria-hidden="true"></i> info@velocityx.com</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Follow Us</h4>
                        <div className="flex">
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook fa-2x" aria-hidden="true"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fab fa-instagram fa-2x" aria-hidden="true"></i></a>
                            <a href="#" aria-label="Twitter"><i className="fab fa-twitter fa-2x" aria-hidden="true"></i></a>
                        </div>
                    </div>
                </div>
                <div className="copyright">
                    &copy; 2024 VelocityX. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
