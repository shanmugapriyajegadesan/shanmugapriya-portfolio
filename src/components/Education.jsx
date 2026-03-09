import React from 'react';
import './Education.css';

const educationData = [
    {
        degree: 'Bachelor of Science',
        field: 'Information Technology',
        institution: 'The Standard Fireworks Rajaratnam college For Women',
        period: '2014-2017',
        grade: 'CGPA: 8.2 / 10',
        icon: 'fas fa-university',
        color: '#3b82f6',
        highlights: ['DTP', 'Web Technologies', 'Database Management', 'DMT'],
    },
    {
        degree: 'Higher Secondary Certificate (HSC)',
        field: 'Maths-Biology',
        institution: 'S.H.N.G Higher Secondary School',
        period: '2012 – 2014',
        grade: 'Percentage: 89.4%',
        icon: 'fas fa-school',
        color: '#6366f1',
        highlights: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
    },
    // {
    //     degree: 'Secondary School Certificate (SSLC)',
    //     field: 'General Studies',
    //     institution: 'Government High School',
    //     period: '2018 – 2019',
    //     grade: 'Percentage: 92%',
    //     icon: 'fas fa-graduation-cap',
    //     color: '#8b5cf6',
    //     highlights: ['Mathematics', 'Science', 'Social Studies', 'English'],
    // },
];

const Education = () => {
    return (
        <section id="education" className="section education-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Academic Background</span>
                    <h2 className="section-title">My <span>Education</span></h2>
                    <div className="section-line"></div>
                </div>

                <div className="timeline">
                    {educationData.map((edu, index) => (
                        <div key={edu.degree} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                            {/* Connector */}
                            <div className="timeline-dot" style={{ borderColor: edu.color, boxShadow: `0 0 15px ${edu.color}55` }}>
                                <i className={edu.icon} style={{ color: edu.color }}></i>
                            </div>

                            {/* Card */}
                            <div className="timeline-card card">
                                <div className="edu-card-header">
                                    <div>
                                        <span className="edu-period">{edu.period}</span>
                                        <h3 className="edu-degree">{edu.degree}</h3>
                                        <p className="edu-field">{edu.field}</p>
                                    </div>
                                    <span className="edu-grade" style={{ color: edu.color, borderColor: `${edu.color}44` }}>
                                        {edu.grade}
                                    </span>
                                </div>

                                <div className="edu-institution">
                                    <i className="fas fa-map-marker-alt"></i>
                                    {edu.institution}
                                </div>

                                <div className="edu-highlights">
                                    {edu.highlights.map((h) => (
                                        <span key={h} className="edu-tag" style={{ color: edu.color, borderColor: `${edu.color}44` }}>
                                            {h}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Timeline vertical line */}
                    <div className="timeline-line"></div>
                </div>
            </div>
        </section>
    );
};

export default Education;
