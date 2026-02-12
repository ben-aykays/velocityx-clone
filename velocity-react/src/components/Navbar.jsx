import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    useEffect(() => {
        if (isMenuOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
    }, [isMenuOpen]);

    // Close menu when route changes
    useEffect(() => {
        // eslint-disable-next-line
        setIsMenuOpen(false);
    }, [location]);

    return (
        <header>
            <div className="container">
                <nav aria-label="Main Navigation">
                    <div className="logo">
                        <Link to="/" onClick={closeMenu}>VELOCITY<span>X</span></Link>
                    </div>
                    <div 
                        className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
                        id="hamburger" 
                        aria-label="Toggle Navigation" 
                        role="button" 
                        tabIndex="0"
                        onClick={toggleMenu}
                    >
                        {/* Menu Icon */}
                        <svg className="icon-menu" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                        </svg>
                        {/* Close Icon */}
                        <svg className="icon-close" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                        </svg>
                    </div>
                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="nav-links">
                        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
                        <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Link></li>
                        <li><Link to="/program" className={location.pathname === '/program' ? 'active' : ''}>Program</Link></li>
                        <li><Link to="/trainers" className={location.pathname === '/trainers' ? 'active' : ''}>Trainers</Link></li>
                        <li><Link to="/timetable" className={location.pathname === '/timetable' ? 'active' : ''} onClick={closeMenu}>Timetable</Link></li>
                        <li><Link to="/xbar" className={location.pathname === '/xbar' ? 'active' : ''}>Xbar</Link></li>
                        <li><Link to="/contact" className={location.pathname === '/contact' && !location.hash ? 'active' : ''}>Contact Us</Link></li>
                        <li>
                            <Link 
                                to="/contact#home-pt" 
                                className={`btn-outline ${location.hash === '#home-pt' ? 'active' : ''}`} 
                                style={{ padding: '8px 20px', minWidth: 'auto', fontSize: '0.9rem' }}
                            >
                                Home PT
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
