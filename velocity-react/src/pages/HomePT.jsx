import React from 'react';
import headBg from '../assets/head-bg.jpg';
import HomePTForm from '../components/HomePTForm';

const HomePT = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center 20%/cover`, minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '120px', paddingBottom: '40px' }}>
                <h1 className="text-center" style={{ margin: 0, lineHeight: 1.2 }}>Home Personal Training</h1>
            </section>

            {/* Home PT Registration Form */}
            <HomePTForm />
        </main>
    );
};

export default HomePT;
