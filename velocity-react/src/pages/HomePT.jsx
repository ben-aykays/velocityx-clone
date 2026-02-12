import React, { useState } from 'react';
import headBg from '../assets/head-bg.jpg';

const HomePT = () => {
    const [formData, setFormData] = useState({
        name: '',
        trainer: '',
        days: '3',
        startDate: '',
        people: '1',
        type: 'Home',
        message: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validation
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.trainer) newErrors.trainer = 'Please select a trainer';
        if (!formData.startDate) newErrors.startDate = 'Start date is required';
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            alert('Please fill in all required fields.');
            return;
        }

        alert('Thank you for registering! We will contact you shortly.');
        setFormData({
            name: '',
            trainer: '',
            days: '3',
            startDate: '',
            people: '1',
            type: 'Home',
            message: ''
        });
    };

    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Home Personal Training</h1>
            </section>

            {/* Home PT Registration Form */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container">
                    <h2 className="text-center">Registration Form</h2>
                    <p className="text-center" style={{ maxWidth: '700px', margin: '0 auto 40px' }}>Bring the VelocityX experience to your home. Fill out the form below to register for our specialized home training sessions.</p>
                    
                    <form id="ptForm" onSubmit={handleSubmit} style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'var(--secondary-color)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                        <div className="grid-2">
                            <div className="form-group">
                                <label htmlFor="name">Member Name *</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    style={{ borderColor: errors.name ? 'red' : '#333' }}
                                    placeholder="John Doe" 
                                    aria-required="true" 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="trainer">Trainer Preference *</label>
                                <select 
                                    id="trainer" 
                                    name="trainer" 
                                    value={formData.trainer}
                                    onChange={handleChange}
                                    style={{ borderColor: errors.trainer ? 'red' : '#333' }}
                                    aria-required="true"
                                >
                                    <option value="">Select a Trainer</option>
                                    <option value="Duane Castellino">Duane Castellino</option>
                                    <option value="Muhammad Saad">Muhammad Saad</option>
                                    <option value="Sarah Johnson">Sarah Johnson</option>
                                    <option value="Any">Any Available Trainer</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="grid-2">
                            <div className="form-group">
                                <label htmlFor="days">Number of Days *</label>
                                <select 
                                    id="days" 
                                    name="days" 
                                    value={formData.days}
                                    onChange={handleChange}
                                    aria-required="true"
                                >
                                    <option value="3">3 Days / Week</option>
                                    <option value="4">4 Days / Week</option>
                                    <option value="5">5 Days / Week</option>
                                    <option value="6">6 Days / Week</option>
                                </select>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="startDate">Start Date *</label>
                                <input 
                                    type="date" 
                                    id="startDate" 
                                    name="startDate" 
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    style={{ borderColor: errors.startDate ? 'red' : '#333' }}
                                    aria-required="true" 
                                />
                            </div>
                        </div>
                        
                        <div className="grid-2">
                            <div className="form-group">
                                <label htmlFor="people">Number of People *</label>
                                <input 
                                    type="number" 
                                    id="people" 
                                    name="people" 
                                    min="1" 
                                    value={formData.people}
                                    onChange={handleChange}
                                    aria-required="true" 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="type">Training Type *</label>
                                <select 
                                    id="type" 
                                    name="type" 
                                    value={formData.type}
                                    onChange={handleChange}
                                >
                                    <option value="Home">Home Training</option>
                                    <option value="Park">Park/Outdoor</option>
                                    <option value="Office">Office/Corporate</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="message">Additional Notes</label>
                            <textarea 
                                id="message" 
                                name="message" 
                                rows="4" 
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Any specific goals or medical conditions..."
                            ></textarea>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <button type="submit" className="btn" style={{ marginTop: '10px', color: '#fff' }}>Submit Registration</button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default HomePT;
