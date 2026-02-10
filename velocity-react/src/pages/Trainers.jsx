import React from 'react';
import trainerBg from '../assets/trainer-bg.jpg';
import saadBg from '../assets/saad-bg.jpg';
import personalBg from '../assets/personal-bg.jpg';
import wasifBg from '../assets/wasif-bg.jpg';
import headBg from '../assets/head-bg.jpg';

const Trainers = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Meet Our Team</h1>
            </section>

            {/* Trainers Grid */}
            <section className="section" style={{ paddingBottom: '0' }}>
                <div className="container" style={{ maxWidth: '100%', padding: '0 40px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
                        {/* Trainer 1 */}
                        <div className="card" style={{ borderRadius: '0', boxShadow: 'none', background: 'transparent' }}>
                            <img src={trainerBg} alt="Duane Castellino" loading="lazy" style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'top' }} />
                            <div className="card-content text-center" style={{ padding: '20px 10px' }}>
                                <h3 style={{ textTransform: 'uppercase', fontSize: '1.2rem', marginBottom: '5px' }}>DUANE CASTELLINO</h3>
                                <p className="text-primary" style={{ fontWeight: 'bold', fontSize: '0.9rem', margin: '0' }}>HEAD TRAINER</p>
                            </div>
                        </div>

                        {/* Trainer 2 */}
                        <div className="card" style={{ borderRadius: '0', boxShadow: 'none', background: 'transparent' }}>
                            <img src={saadBg} alt="Muhammad Saad" loading="lazy" style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'top' }} />
                            <div className="card-content text-center" style={{ padding: '20px 10px' }}>
                                <h3 style={{ textTransform: 'uppercase', fontSize: '1.2rem', marginBottom: '5px' }}>MUHAMMAD SAAD</h3>
                                <p className="text-primary" style={{ fontWeight: 'bold', fontSize: '0.9rem', margin: '0' }}>PERSONAL TRAINER</p>
                            </div>
                        </div>

                        {/* Trainer 3 */}
                        <div className="card" style={{ borderRadius: '0', boxShadow: 'none', background: 'transparent' }}>
                            <img src={personalBg} alt="Rab Nawaz" loading="lazy" style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'top' }} />
                            <div className="card-content text-center" style={{ padding: '20px 10px' }}>
                                <h3 style={{ textTransform: 'uppercase', fontSize: '1.2rem', marginBottom: '5px' }}>RAB NAWAZ</h3>
                                <p className="text-primary" style={{ fontWeight: 'bold', fontSize: '0.9rem', margin: '0' }}>FITNESS COACH</p>
                            </div>
                        </div>

                        {/* Trainer 4 */}
                        <div className="card" style={{ borderRadius: '0', boxShadow: 'none', background: 'transparent' }}>
                            <img src={wasifBg} alt="Muhammad Wasif" loading="lazy" style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'top' }} />
                            <div className="card-content text-center" style={{ padding: '20px 10px' }}>
                                <h3 style={{ textTransform: 'uppercase', fontSize: '1.2rem', marginBottom: '5px' }}>MUHAMMAD WASIF</h3>
                                <p className="text-primary" style={{ fontWeight: 'bold', fontSize: '0.9rem', margin: '0' }}>FITNESS TRAINER</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Trainers;
