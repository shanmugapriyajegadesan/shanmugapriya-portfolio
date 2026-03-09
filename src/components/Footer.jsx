import React from 'react';
import './Footer.css';

const socialLinks = [
    { icon: 'fab fa-github', href: 'https://github.com/', label: 'GitHub' },
    { icon: 'fab fa-linkedin', href: 'https://linkedin.com/', label: 'LinkedIn' },
    { icon: 'fab fa-twitter', href: 'https://twitter.com/', label: 'Twitter' },
    { icon: 'fas fa-envelope', href: 'mailto:shanmugapriya@email.com', label: 'Email' },
];

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
];

const Footer = () => {
    const handleNav = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer-bg">
                <div className="footer-blob"></div>
            </div>

            <div className="container footer-content">
                {/* Top row */}
                <div className="footer-top">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="logo-bracket">&lt;</span>
                            <span className="logo-name">Shanmuga</span>
                            <span className="logo-bracket">/&gt;</span>
                        </div>
                        <p className="footer-tagline">
                            Full Stack Developer passionate about crafting beautiful, high-performance web applications.
                        </p>
                        <div className="footer-socials">
                            {socialLinks.map((s) => (
                                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="footer-social" aria-label={s.label}>
                                    <i className={s.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Nav links */}
                    <div className="footer-nav">
                        <h4 className="footer-nav-title">Quick Links</h4>
                        <ul>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={(e) => { e.preventDefault(); handleNav(link.href); }}>
                                        <i className="fas fa-chevron-right"></i>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact snippet */}
                    <div className="footer-contact">
                        <h4 className="footer-nav-title">Contact Info</h4>
                        <ul className="footer-contact-list">
                            <li>
                                <i className="fas fa-envelope"></i>
                                <a href="mailto:shanmugapriya@email.com">shanmugapriya@email.com</a>
                            </li>
                            <li>
                                <i className="fas fa-phone"></i>
                                <a href="tel:+919876543210">+91 98765 43210</a>
                            </li>
                            <li>
                                <i className="fas fa-map-marker-alt"></i>
                                <span>Tamil Nadu, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="footer-divider"></div>

                {/* Bottom row */}
                <div className="footer-bottom">
                    <p className="footer-copy">
                        © {new Date().getFullYear()} <span>M. Shanmugapriya</span>. All rights reserved.
                    </p>
                    <p className="footer-made">
                        Made with <i className="fas fa-heart" style={{ color: '#f43f5e' }}></i> using React
                    </p>
                    <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
                        <i className="fas fa-arrow-up"></i>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
