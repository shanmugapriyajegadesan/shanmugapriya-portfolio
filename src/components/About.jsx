import React from 'react';
import './About.css';

const highlights = [
    { icon: 'fas fa-code', label: 'Frontend Dev', desc: 'React, HTML, CSS, JS' },
    { icon: 'fas fa-server', label: 'Backend Dev', desc: 'Python,Django' },
    { icon: 'fas fa-database', label: 'Databases', desc: 'MySQL' },
    { icon: 'fas fa-tools', label: 'DevTools', desc: 'Git, GitHub, VS Code' },
];

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Who I Am</span>
                    <h2 className="section-title">About <span>Me</span></h2>
                    <div className="section-line"></div>
                </div>

                <div className="about-grid">
                    {/* Left - Avatar & decoration */}
                    <div className="about-visual">
                        <div className="about-avatar-wrapper">
                            <div className="avatar-ring"></div>
                            <div className="avatar-box">
                                <div className="avatar-initials">SP</div>
                                <div className="avatar-glow"></div>
                            </div>
                            {/* Floating badges */}
                            <div className="float-badge badge-react">
                                <i className="fab fa-react"></i> React
                            </div>
                            <div className="float-badge badge-node">
                                <i className="fab fa-node-js"></i> Django
                            </div>
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div className="about-content">
                        <h3 className="about-greeting">
                            Full Stack Developer & Problem Solver
                        </h3>
                        <p className="about-text">
                            I'm <strong>M. Shanmugapriya</strong>, a passionate Full Stack Developer driven by a love for turning complex problems into elegant digital solutions. I enjoy every layer of web development — crafting intuitive user interfaces and building robust, scalable backends.
                        </p>
                        <p className="about-text">
                            With hands-on experience in modern web technologies, I'm committed to writing clean, maintainable code and continuously improving my craft. I thrive on challenges that push me to learn new things and deliver meaningful impact through technology.
                        </p>

                        {/* Highlights grid */}
                        <div className="about-highlights">
                            {highlights.map((item) => (
                                <div key={item.label} className="highlight-card">
                                    <div className="highlight-icon">
                                        <i className={item.icon}></i>
                                    </div>
                                    <div className="highlight-info">
                                        <span className="highlight-label">{item.label}</span>
                                        <span className="highlight-desc">{item.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="about-actions">
                            <a href="/shanmugapriya-fullstackdeveloper-resume.pdf" className="btn btn-primary" download>
                                <i className="fas fa-file-download"></i>
                                Download CV
                            </a>
                            <div className="about-social">
                                <a href="https://github.com/shanmugapriyajegadesan" target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub">
                                    <i className="fab fa-github"></i>
                                </a>
                                <a href="https://www.linkedin.com/in/shanmugapriya-jegadesh/" target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn">
                                    <i className="fab fa-linkedin"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
