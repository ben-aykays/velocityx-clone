import React from 'react';
import headBg from '../assets/head-bg.jpg';

const TimeTable = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${headBg}) center/cover`, height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
                <h1 className="text-center">Class Timetable</h1>
            </section>

            {/* Timetable */}
            <section className="section" style={{ backgroundColor: 'var(--accent-color)' }}>
                <div className="container">
                    <div className="table-responsive" tabIndex="0" role="region" aria-label="Class Timetable">
                        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', color: '#000', fontFamily: 'var(--font-main)' }}>
                            <thead>
                                <tr style={{ background: 'linear-gradient(to bottom, #333, #000)', color: '#fff' }}>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Group</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Package</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Start Date</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>End Date</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Monday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Tuesday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Wednesday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Thursday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Friday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Saturday</th>
                                    <th style={{ padding: '15px', border: '1px solid #444', textAlign: 'center' }}>Sunday</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontWeight: 'bold' }}>LADIES</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>Yoga</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>2 Feb 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>18 Feb 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>3:00 PM -<br/>4:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>3:00 PM -<br/>4:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>3:00 PM -<br/>4:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontWeight: 'bold' }}>GENTS</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>MMA</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>5 Feb 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>5 Mar 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>5:00 PM -<br/>6:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>5:00 PM -<br/>6:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>5:00 PM -<br/>6:00 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontWeight: 'bold' }}>MIX</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>Zumba</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>10 Feb 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}>10 Mar 2026</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>6:30 PM -<br/>7:30 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>6:30 PM -<br/>7:30 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>6:30 PM -<br/>7:30 PM</td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                    <td style={{ padding: '15px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default TimeTable;
