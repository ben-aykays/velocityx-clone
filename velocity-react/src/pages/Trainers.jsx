import React from 'react';
import rambeelImg from '../assets/rambeel.jpg';
import shafiqImg from '../assets/shafiq.jpg';
import shoaibImg from '../assets/test-shoaib.jpg';
import saadImg from '../assets/saad-bg.jpg';
import wasifImg from '../assets/wasif-bg.jpg';
import zaraImg from '../assets/zara-bg.jpg';

const Trainers = () => {
    const trainersData = [
        {
            name: "Rambeel",
            title: "Crossfit Coach",
            description: "High-energy coach pushing you to your limits with functional fitness.",
            image: rambeelImg,
            socials: { instagram: "#", facebook: "#" }
        },
        {
            name: "Shafiq",
            title: "Nutritionist & Trainer",
            description: "Combining fitness with nutrition for a holistic health approach.",
            image: shafiqImg,
            socials: { instagram: "#", facebook: "#" }
        },
        {
            name: "Shoaib",
            title: "Boxing Coach",
            description: "Expert trainer with years of experience in boxing and conditioning.",
            image: shoaibImg,
            socials: { instagram: "#", facebook: "#" }
        },
        {
            name: "Saad",
            title: "MMA Instructor",
            description: "Black belt practitioner focused on technique and combat conditioning.",
            image: saadImg,
            socials: { instagram: "#", facebook: "#" }
        },
        {
            name: "Wasif",
            title: "Strength Coach",
            description: "Specializing in powerlifting and functional strength development.",
            image: wasifImg,
            socials: { instagram: "#", facebook: "#" }
        },
        {
            name: "Zara",
            title: "Yoga Instructor",
            description: "Certified yoga practitioner focusing on flexibility and mindfulness.",
            image: zaraImg,
            socials: { instagram: "#", facebook: "#" }
        }
    ];

    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: 'var(--secondary-color)', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '100px', paddingBottom: '20px' }}>
                <h1 className="text-center" style={{ margin: 0, lineHeight: 1.2 }}>Meet Our Team</h1>
            </section>

            {/* Trainers Grid */}
            <section className="section">
                <div className="container">
                    <div className="grid-3">
                        {trainersData.map((trainer, index) => (
                            <div key={index} className="card">
                                <img 
                                    src={trainer.image} 
                                    alt={trainer.name} 
                                    loading="lazy" 
                                    style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'top' }} 
                                />
                                <div className="card-content">
                                    <h3>{trainer.name}</h3>
                                    <p className="text-primary" style={{ fontWeight: 'bold', marginBottom: '10px' }}>{trainer.title}</p>
                                    <p>{trainer.description}</p>
                                    <div className="flex" style={{ marginTop: '15px', gap: '15px' }}>
                                        <a href={trainer.socials.instagram} aria-label={`${trainer.name} on Instagram`}>
                                            <i className="fab fa-instagram" aria-hidden="true"></i>
                                        </a>
                                        <a href={trainer.socials.facebook} aria-label={`${trainer.name} on Facebook`}>
                                            <i className="fab fa-facebook" aria-hidden="true"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Trainers;
