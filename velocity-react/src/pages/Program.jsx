import React from 'react';
import { Link } from 'react-router-dom';
import yogaBg from '../assets/yoga-bg.jpg';
import mmaBg from '../assets/mma-bg.jpg';
import activePeopleBg from '../assets/active-people.jpg';
import headBg from '../assets/head-bg.jpg';

const Program = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Programs & Pricing</h1>
            </section>

            {/* Programs List */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Our Programs</h2>
                    <div className="grid-3" style={{ marginTop: '40px' }}>
                        {/* Yoga */}
                        <div className="card">
                            <img src={yogaBg} alt="Yoga Class" loading="lazy" style={{ objectFit: 'contain', objectPosition: 'center', backgroundColor: '#fff' }} />
                            <div className="card-content">
                                <h3>Yoga</h3>
                                <p><strong>Instructor:</strong> Farisa</p>
                                <p><strong>Audience:</strong> Ladies Only</p>
                                <p><strong>Duration:</strong> 8 Sessions</p>
                                <p><strong>Dates:</strong> Feb 2 - Feb 18</p>
                                <p className="text-primary" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '10px 0' }}>Rs. 8,000</p>
                                <Link to="/contact" className="btn" style={{ width: '100%', textAlign: 'center' }}>Register Now</Link>
                            </div>
                        </div>

                        {/* MMA */}
                        <div className="card">
                            <img src={mmaBg} alt="MMA Training" loading="lazy" style={{ objectFit: 'contain', objectPosition: 'center', backgroundColor: '#fff' }} />
                            <div className="card-content">
                                <h3>MMA</h3>
                                <p><strong>Instructor:</strong> Asad Khan</p>
                                <p><strong>Audience:</strong> Gents Only</p>
                                <p><strong>Duration:</strong> 12 Sessions</p>
                                <p><strong>Dates:</strong> Feb 5 - Mar 5</p>
                                <p className="text-primary" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '10px 0' }}>Rs. 10,000</p>
                                <Link to="/contact" className="btn" style={{ width: '100%', textAlign: 'center' }}>Register Now</Link>
                            </div>
                        </div>

                        {/* Zumba */}
                        <div className="card">
                            <img src={activePeopleBg} alt="Zumba Class" loading="lazy" style={{ objectFit: 'contain', objectPosition: 'center', backgroundColor: '#fff' }} />
                            <div className="card-content">
                                <h3>Zumba</h3>
                                <p><strong>Instructor:</strong> Sarah</p>
                                <p><strong>Audience:</strong> Mixed</p>
                                <p><strong>Duration:</strong> 10 Sessions</p>
                                <p><strong>Dates:</strong> Feb 10 - Mar 10</p>
                                <p className="text-primary" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '10px 0' }}>Rs. 9,000</p>
                                <Link to="/contact" className="btn" style={{ width: '100%', textAlign: 'center' }}>Register Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* Pricing Section */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Membership Pricing</h2>
                    <div className="grid-4" style={{ marginTop: '40px' }}>
                        <div className="card text-center" style={{ border: '1px solid var(--border-color)' }}>
                            <div className="card-content">
                                <h3>1 Month</h3>
                                <p style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 'bold', margin: '20px 0' }}>Rs. 5,000</p>
                                <ul style={{ textAlign: 'left', marginBottom: '20px', fontSize: '0.9rem' }}>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Basic Workout Plan</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Floor Trainer</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Locker Access</li>
                                </ul>
                                <Link to="/contact" className="btn-outline" style={{ width: '100%' }}>Join Now</Link>
                            </div>
                        </div>

                        <div className="card text-center" style={{ border: '1px solid var(--primary-color)', transform: 'scale(1.05)' }}>
                            <div className="card-content">
                                <div style={{ background: 'var(--primary-color)', color: '#fff', fontSize: '0.8rem', padding: '5px', marginBottom: '10px' }}>MOST POPULAR</div>
                                <h3>3 Months</h3>
                                <p style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 'bold', margin: '20px 0' }}>Rs. 12,000</p>
                                <ul style={{ textAlign: 'left', marginBottom: '20px', fontSize: '0.9rem' }}>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Basic Workout Plan</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Floor Trainer</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Locker Access</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> 1 PT Session</li>
                                </ul>
                                <Link to="/contact" className="btn" style={{ width: '100%' }}>Join Now</Link>
                            </div>
                        </div>

                        <div className="card text-center" style={{ border: '1px solid var(--border-color)' }}>
                            <div className="card-content">
                                <h3>6 Months</h3>
                                <p style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 'bold', margin: '20px 0' }}>Rs. 22,000</p>
                                <ul style={{ textAlign: 'left', marginBottom: '20px', fontSize: '0.9rem' }}>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> All Benefits</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> 3 PT Sessions</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Diet Plan</li>
                                </ul>
                                <Link to="/contact" className="btn-outline" style={{ width: '100%' }}>Join Now</Link>
                            </div>
                        </div>

                        <div className="card text-center" style={{ border: '1px solid var(--border-color)' }}>
                            <div className="card-content">
                                <h3>1 Year</h3>
                                <p style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 'bold', margin: '20px 0' }}>Rs. 40,000</p>
                                <ul style={{ textAlign: 'left', marginBottom: '20px', fontSize: '0.9rem' }}>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> All Benefits</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> 5 PT Sessions</li>
                                    <li><i className="fas fa-check text-primary" aria-hidden="true"></i> Advanced Diet Plan</li>
                                </ul>
                                <Link to="/contact" className="btn-outline" style={{ width: '100%' }}>Join Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Program;
