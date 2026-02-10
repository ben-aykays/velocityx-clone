import React from 'react';
import headBg from '../assets/head-bg.jpg';

const Contact = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Get In Touch</h1>
            </section>

            {/* Contact Info & Map */}
            <section className="section">
                <div className="container">
                    <div className="grid-2">
                        <div>
                            <h2>Contact Information</h2>
                            <p style={{ marginBottom: '30px' }}>We are here to answer any questions you may have about our programs, pricing, or facilities.</p>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <h4 className="text-primary"><i className="fas fa-map-marker-alt" aria-hidden="true"></i> Address</h4>
                                <p>123 Fitness Boulevard, Sport City, 54000</p>
                            </div>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <h4 className="text-primary"><i className="fas fa-phone" aria-hidden="true"></i> Phone</h4>
                                <p>+123 456 7890</p>
                            </div>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <h4 className="text-primary"><i className="fas fa-envelope" aria-hidden="true"></i> Email</h4>
                                <p>info@velocityx.com</p>
                            </div>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <h4 className="text-primary"><i className="fas fa-clock" aria-hidden="true"></i> Opening Hours</h4>
                                <p>Mon - Fri: 6:00 AM - 10:00 PM</p>
                                <p>Sat: 8:00 AM - 8:00 PM</p>
                                <p>Sun: 10:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                        
                        <div>
                            {/* Google Maps Embed Placeholder */}
                            <div style={{ width: '100%', height: '400px', backgroundColor: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.9622533924736!2d67.0682!3d24.8672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUyJzAxLjkiTiA2N8KwMDQnMDUuNSJF!5e0!3m2!1sen!2s!4v1625680000000!5m2!1sen!2s" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen 
                                    loading="lazy" 
                                    title="Google Map showing Velocity X location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
