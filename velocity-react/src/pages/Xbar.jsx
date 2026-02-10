import React from 'react';
import { Link } from 'react-router-dom';
import headBg from '../assets/head-bg.jpg';
import xbarMenu from '../assets/xbar-menu.png';

const Xbar = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Velocity Xbar</h1>
            </section>

            {/* Menu Section */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container">
                    <div className="text-center">
                        <img src={xbarMenu} alt="Velocity Xbar Menu" style={{ maxWidth: '100%', height: 'auto', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }} />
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
