import React from 'react';

const TimeTable = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="section" style={{ background: 'var(--secondary-color)', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '100px', paddingBottom: '20px' }}>
                <h1 className="text-center" style={{ margin: 0, lineHeight: 1.2 }}>Class Timetable</h1>
            </section>

            {/* Timetable */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Weekly Schedule</h2>
                    <div className="table-responsive" tabIndex="0" role="region" aria-label="Class Timetable" style={{ marginTop: '40px' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">Package</th>
                                    <th scope="col">Timing</th>
                                    <th scope="col">Start</th>
                                    <th scope="col">End</th>
                                    <th scope="col">Mon</th>
                                    <th scope="col">Tue</th>
                                    <th scope="col">Wed</th>
                                    <th scope="col">Thu</th>
                                    <th scope="col">Fri</th>
                                    <th scope="col">Sat</th>
                                    <th scope="col">Sun</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Yoga with Farisa</td>
                                    <td>3:00 - 4:00 pm</td>
                                    <td>26-07-2024</td>
                                    <td>22-08-2024</td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td>MMA Basic</td>
                                    <td>5:00 - 6:00 pm</td>
                                    <td>01-08-2024</td>
                                    <td>31-08-2024</td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td>Zumba Fitness</td>
                                    <td>6:30 - 7:30 pm</td>
                                    <td>05-08-2024</td>
                                    <td>05-09-2024</td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td><i className="fas fa-check text-primary" aria-label="Yes"></i></td>
                                    <td></td>
                                    <td></td>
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
