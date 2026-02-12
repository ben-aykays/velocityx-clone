import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import xbarBg from '../assets/xbar-bg.png';
import xbarMenu from '../assets/xbar-menu.png';

const Xbar = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);

    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: 'var(--secondary-color)', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '100px', paddingBottom: '20px' }}>
                <h1 className="text-center" style={{ margin: 0, lineHeight: 1.2 }}>Velocity Xbar</h1>
            </section>

            {/* Intro */}
            <section className="section">
                <div className="container">
                    <div className="grid-2">
                        <div>
                            <h2>Fuel Your Workout</h2>
                            <p>The Xbar is your ultimate pit stop for pre-workout energy and post-workout recovery. We serve a variety of freshly made protein shakes, smoothies, and healthy snacks designed to complement your training.</p>
                            <p>Using only the finest ingredients, our nutrition experts have crafted a menu that tastes great and fuels your body.</p>
                            <Link to="/contact" className="btn" style={{ marginTop: '20px' }}>Get Directions</Link>
                        </div>
                        <div>
                            <img src={xbarBg} alt="Healthy smoothies at Xbar" loading="lazy" style={{ borderRadius: '5px' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section text-center">
                <div className="container">
                    <h2>Visit Us Today</h2>
                    <p>Located inside Velocity X Gym. Open to all members and guests.</p>
                    <Link to="/contact" className="btn">Get Directions</Link>
                </div>
            </section>
        </main>
    );
};

export default Xbar;
