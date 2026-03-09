import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
    const titleRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            },
            { threshold: 0.1 }
        );
        if (titleRef.current) observer.observe(titleRef.current);
        return () => observer.disconnect();
    }, []);

    const scrollToContact = (e) => {
        e.preventDefault();
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="hero">
            {/* Animated background blobs */}
            <div className="hero-bg">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
                <div className="grid-overlay"></div>
            </div>

            <div className="container hero-content" ref={titleRef}>
                {/* Greeting */}
                <div className="hero-greeting">
                    <span className="greeting-dot"></span>
                    <span>Available for work</span>
                </div>

                {/* Main heading */}
                <h1 className="hero-title">
                    Hi, I'm <span className="hero-name">M. Shanmugapriya</span>
                </h1>

                <div className="hero-role">
                    <span className="role-prefix">&lt;</span>
                    <span className="role-text">Full Stack Developer</span>
                    <span className="role-prefix">/&gt;</span>
                </div>

                <p className="hero-tagline">
                    Crafting seamless digital experiences — from pixel-perfect UIs<br className="hide-mobile" />
                    to scalable, high-performance backend systems.
                </p>

                {/* CTA Buttons */}
                <div className="hero-actions">
                    <a
                        href="/shanmugapriya-fullstackdeveloper-resume.pdf"
                        className="btn btn-primary"
                        target="_blank"
                        rel="noreferrer"
                        download
                    >
                        <i className="fas fa-download"></i>
                        Download Resume
                    </a>
                    <a href="#contact" className="btn btn-outline" onClick={scrollToContact}>
                        <i className="fas fa-envelope"></i>
                        Contact Me
                    </a>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-number">1+</span>
                        <span className="stat-label">Years Learning</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">5+</span>
                        <span className="stat-label">Projects Built</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">5+</span>
                        <span className="stat-label">Tech Stack</span>
                    </div>
                </div>

                {/* Tech stack pills */}
                <div className="hero-tech">
                    {['React','Python', 'Django','MySQL', 'Git'].map(tech => (
                        <span key={tech} className="tech-pill">{tech}</span>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="scroll-indicator">
                <div className="scroll-mouse">
                    <div className="scroll-wheel"></div>
                </div>
                <span>Scroll down</span>
            </div>
        </section>
    );
};

export default Hero;
