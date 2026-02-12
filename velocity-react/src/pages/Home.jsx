import React from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.jpg';
import welcomeBg from '../assets/welcome-bg.jpg';
import yogaBg from '../assets/yoga-bg.jpg';
import cardioBg from '../assets/cardio-bg.jpg';
import strengthBg from '../assets/strength-bg.jpg';
import rambeelImg from '../assets/rambeel.jpg';
import shafiqImg from '../assets/shafiq.jpg';
import shoaibImg from '../assets/test-shoaib.jpg';

const Home = () => {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroBg}) no-repeat center 150px/cover`, minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
                <div className="container hero-content">
                    <h1>GET STARTED TODAY!</h1>
                    <div className="hero-buttons">
                        <Link to="/program" className="btn" style={{ fontSize: '1.2rem' }}>REGISTER NOW</Link>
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
                            <img src={welcomeBg} alt="VelocityX Gym Interior with modern equipment" loading="lazy" style={{ borderRadius: '5px' }} />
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
                            <img src={yogaBg} alt="Woman practicing Yoga pose" loading="lazy" />
                            <div className="card-content">
                                <h3>Yoga</h3>
                                <p>Find your balance and flexibility with our expert-led yoga sessions.</p>
                                <Link to="/program" className="btn">View Details</Link>
                            </div>
                        </div>
                        <div className="card">
                            <img src={cardioBg} alt="High intensity cardio workout" loading="lazy" />
                            <div className="card-content">
                                <h3>Cardio Blast</h3>
                                <p>High intensity interval training to boost your endurance and burn calories.</p>
                                <Link to="/program" className="btn">View Details</Link>
                            </div>
                        </div>
                        <div className="card">
                            <img src={strengthBg} alt="Man lifting heavy weights" loading="lazy" />
                            <div className="card-content">
                                <h3>Strength</h3>
                                <p>Build muscle and power with our comprehensive strength training programs.</p>
                                <Link to="/program" className="btn">View Details</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Expert Trainers */}
            <section className="section" style={{ backgroundColor: 'var(--secondary-color)' }}>
                <div className="container">
                    <h2 className="text-center">Expert Trainers</h2>
                    <div className="grid-3" style={{ marginTop: '50px' }}>
                        {/* Trainer 1 */}
                        <div className="card">
                            <img src={rambeelImg} alt="Rambeel - Crossfit Coach" loading="lazy" style={{ objectPosition: 'top' }} />
                            <div className="card-content">
                                <h3 className="text-primary">RAMBEEL</h3>
                                <p>Crossfit Coach</p>
                            </div>
                        </div>

                        {/* Trainer 2 */}
                        <div className="card">
                            <img src={shafiqImg} alt="Shafiq - Nutritionist & Trainer" loading="lazy" style={{ objectPosition: 'top' }} />
                            <div className="card-content">
                                <h3 className="text-primary">SHAFIQ</h3>
                                <p>Nutritionist & Trainer</p>
                            </div>
                        </div>

                        {/* Trainer 3 */}
                        <div className="card">
                            <img src={shoaibImg} alt="Shoaib - Boxing Coach" style={{ objectPosition: 'top' }} />
                            <div className="card-content">
                                <h3 className="text-primary">SHOAIB</h3>
                                <p>Boxing Coach</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container text-center">
                    <h2>Success Stories</h2>
                    <div className="grid-3" style={{ marginTop: '50px', display: 'flex', alignItems: 'stretch' }}>
                        <div className="card" style={{ backgroundColor: 'var(--secondary-color)', display: 'flex', flexDirection: 'column' }}>
                        <div className="card-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '40px 20px' }}>
                            <div style={{ color: 'var(--primary-color)', marginBottom: '20px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                            <p style={{ fontStyle: 'italic', marginBottom: '25px' }}>"State of art machinery and great environment. The best gym I've ever joined."</p>
                            <h4 className="text-primary" style={{ textTransform: 'uppercase', textAlign: 'center', margin: 0 }}>- Farhan Ahmedani</h4>
                        </div>
                    </div>
                    <div className="card" style={{ backgroundColor: 'var(--secondary-color)', display: 'flex', flexDirection: 'column' }}>
                        <div className="card-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '40px 20px' }}>
                            <div style={{ color: 'var(--primary-color)', marginBottom: '20px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                            <p style={{ fontStyle: 'italic', marginBottom: '25px' }}>"International quality gym in the heart of the city. Trainers are super helpful."</p>
                            <h4 className="text-primary" style={{ textTransform: 'uppercase', textAlign: 'center', margin: 0 }}>- Gul Tabba</h4>
                        </div>
                    </div>
                    <div className="card" style={{ backgroundColor: 'var(--secondary-color)', display: 'flex', flexDirection: 'column' }}>
                        <div className="card-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '40px 20px' }}>
                            <div style={{ color: 'var(--primary-color)', marginBottom: '20px' }}><i className="fas fa-quote-left fa-2x"></i></div>
                            <p style={{ fontStyle: 'italic', marginBottom: '25px' }}>"I highly recommend VelocityX for serious fitness enthusiasts. Great community!"</p>
                            <h4 className="text-primary" style={{ textTransform: 'uppercase', textAlign: 'center', margin: 0 }}>- Ashar Irshad</h4>
                        </div>
                    </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
