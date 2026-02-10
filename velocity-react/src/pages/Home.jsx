import React from 'react';
import { Link } from 'react-router-dom';
import aboutBg from '../assets/about-bg.jpg';
import yogaBg from '../assets/yoga-bg.jpg';
import strengthBg from '../assets/strength-bg.jpg';
import cardioBg from '../assets/cardio-bg.jpg';

const Home = () => {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1>GET STARTED TODAY!</h1>
                    {/* <p>Join the elite fitness community. State-of-the-art equipment, expert trainers, and a vibe that drives results.</p> */}
                    <div className="hero-buttons">
                        <Link to="/program" className="btn btn-green">REGISTER NOW</Link>
                    </div>
                </div>
            </section>

            {/* About Snippet */}
            <section className="section">
                <div className="container">
                    <div className="grid-2">
                        <div>
                            <h2>Welcome to VelocityX</h2>
                            <p>At VelocityX, we are committed to helping you reach your fitness goals. Our experience runs deep and our trainers know just how to get your adrenaline rushing.</p>
                            <p>Our gym features the best state-of-the-art strength and cardio equipment, and personal training classes that get you on track when you’re not.</p>
                            <Link to="/about" className="btn" style={{ marginTop: '20px' }}>Read More</Link>
                        </div>
                        <div>
                            <img src={aboutBg} alt="VelocityX Gym Interior with modern equipment" loading="lazy" style={{ borderRadius: '5px' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container text-center">
                    <h2>Why Choose Us</h2>
                    <div className="grid-4" style={{ marginTop: '50px' }}>
                        <div className="feature-item">
                            <i className="fas fa-dumbbell fa-3x text-primary" aria-hidden="true"></i>
                            <h3 style={{ marginTop: '20px' }}>Modern Equipment</h3>
                            <p>Top-tier machinery for every muscle group.</p>
                        </div>
                        <div className="feature-item">
                            <i className="fas fa-users fa-3x text-primary" aria-hidden="true"></i>
                            <h3 style={{ marginTop: '20px' }}>Group Classes</h3>
                            <p>Energetic classes from Yoga to MMA.</p>
                        </div>
                        <div className="feature-item">
                            <i className="fas fa-user-friends fa-3x text-primary" aria-hidden="true"></i>
                            <h3 style={{ marginTop: '20px' }}>Expert Trainers</h3>
                            <p>Certified professionals to guide you.</p>
                        </div>
                        <div className="feature-item">
                            <i className="fas fa-heartbeat fa-3x text-primary" aria-hidden="true"></i>
                            <h3 style={{ marginTop: '20px' }}>Personal Training</h3>
                            <p>Customized plans for faster results.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Classes */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Featured Programs</h2>
                    <div className="grid-3" style={{ marginTop: '50px' }}>
                        <div className="card">
                            <img src={yogaBg} alt="Woman practicing Yoga pose" loading="lazy" style={{ objectPosition: 'center 20%' }} />
                            <div className="card-content">
                                <h3>Yoga</h3>
                                <p>Find your balance and flexibility with our expert-led yoga sessions.</p>
                                <Link to="/program" className="btn" style={{ width: '100%' }}>View Details</Link>
                            </div>
                        </div>
                        <div className="card">
                            <img src={cardioBg} alt="High intensity cardio workout" loading="lazy" style={{ objectPosition: 'center 20%' }} />
                            <div className="card-content">
                                <h3>Cardio Blast</h3>
                                <p>High intensity interval training to boost your endurance and burn calories.</p>
                                <Link to="/program" className="btn" style={{ width: '100%' }}>View Details</Link>
                            </div>
                        </div>
                        <div className="card">
                            <img src={strengthBg} alt="Man lifting heavy weights" loading="lazy" style={{ objectPosition: 'center 20%' }} />
                            <div className="card-content">
                                <h3>Strength</h3>
                                <p>Build muscle and power with our comprehensive strength training programs.</p>
                                <Link to="/program" className="btn" style={{ width: '100%' }}>View Details</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container text-center">
                    <h2>Success Stories</h2>
                    <div className="grid-3" style={{ marginTop: '50px' }}>
                        <div className="card" style={{ backgroundColor: 'var(--secondary-color)' }}>
                            <div className="card-content">
                                <div style={{ color: 'var(--primary-color)', marginBottom: '15px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                                <p style={{ fontStyle: 'italic' }}>"State of art machinery and great environment. The best gym I've ever joined."</p>
                                <h4 className="text-primary" style={{ marginTop: '15px' }}>- Farhan Ahmedani</h4>
                            </div>
                        </div>
                        <div className="card" style={{ backgroundColor: 'var(--secondary-color)' }}>
                            <div className="card-content">
                                <div style={{ color: 'var(--primary-color)', marginBottom: '15px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                                <p style={{ fontStyle: 'italic' }}>"International quality gym in the heart of the city. Trainers are super helpful."</p>
                                <h4 className="text-primary" style={{ marginTop: '15px' }}>- Gul Tabba</h4>
                            </div>
                        </div>
                        <div className="card" style={{ backgroundColor: 'var(--secondary-color)' }}>
                            <div className="card-content">
                                <div style={{ color: 'var(--primary-color)', marginBottom: '15px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                                <p style={{ fontStyle: 'italic' }}>"I highly recommend VelocityX for serious fitness enthusiasts. Great community!"</p>
                                <h4 className="text-primary" style={{ marginTop: '15px' }}>- Ashar Irshad</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
