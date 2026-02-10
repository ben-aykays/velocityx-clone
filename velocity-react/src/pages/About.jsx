import React from 'react';
import ImageCarousel from '../components/ImageCarousel';
import treadmillBg from '../assets/treadmill-bg.jpg';
import welcomeBg from '../assets/welcome-bg.jpg';
import headBg from '../assets/head-bg.jpg';

const About = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '100px' }}>
                <h1 className="text-center">About Velocity X</h1>
            </section>

            {/* About Content */}
            <section className="section">
                <div className="container">
                    <div className="grid-2">
                        <div>
                            <h2>Our Mission</h2>
                            <p>At VelocityX, we are committed to helping you reach your fitness goals. Our experience runs deep and our trainers know just how to get your adrenaline rushing.</p>
                            <p>Our gym features the best state-of-the-art strength and cardio equipment, and personal training classes that get you on track when you’re not.</p>
                            <p>We believe that when you come to VelocityX you’re not just joining another gym, you’re stepping into a world of like-minded people who are here to give you everything you need to get a solid workout.</p>
                        </div>
                        <div>
                            <ImageCarousel images={[treadmillBg, welcomeBg]} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features List */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container">
                    <h2 className="text-center">What We Offer</h2>
                    <div className="grid-4" style={{ marginTop: '50px' }}>
                        <div className="text-center">
                            <div style={{ background: 'var(--secondary-color)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', transition: 'transform 0.3s ease' }}>
                                <i className="fas fa-users fa-2x text-primary" aria-hidden="true"></i>
                            </div>
                            <h3>Group Classes</h3>
                            <p>Dynamic group sessions to keep you motivated.</p>
                        </div>
                        <div className="text-center">
                            <div style={{ background: 'var(--secondary-color)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', transition: 'transform 0.3s ease' }}>
                                <i className="fas fa-user-shield fa-2x text-primary" aria-hidden="true"></i>
                            </div>
                            <h3>Personal Training</h3>
                            <p>One-on-one coaching tailored to your goals.</p>
                        </div>
                        <div className="text-center">
                            <div style={{ background: 'var(--secondary-color)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', transition: 'transform 0.3s ease' }}>
                                <i className="fas fa-dumbbell fa-2x text-primary" aria-hidden="true"></i>
                            </div>
                            <h3>Cardio & Strength</h3>
                            <p>Wide range of equipment for all fitness levels.</p>
                        </div>
                        <div className="text-center">
                            <div style={{ background: 'var(--secondary-color)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', transition: 'transform 0.3s ease' }}>
                                <i className="fas fa-heart fa-2x text-primary" aria-hidden="true"></i>
                            </div>
                            <h3>Trainers who care</h3>
                            <p>Supportive environment to help you succeed.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
