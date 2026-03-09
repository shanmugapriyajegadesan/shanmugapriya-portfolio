import React, { useState } from 'react';
import './Contact.css';

const contactInfo = [
    {
        icon: 'fas fa-envelope',
        label: 'Email',
        value: 'shanmugapriyajegadesan@email.com',
        href: 'mailto:shanmugapriyajegadesan@email.com',
        color: '#3b82f6',
    },
    {
        icon: 'fas fa-phone',
        label: 'Phone',
        value: '+91 6382267711',
        href: 'tel:+916382267711',
        color: '#6366f1',
    },
    {
        icon: 'fab fa-linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/shanmugapriya-jegadesh/',
        href: 'https://linkedin.com/',
        color: '#0ea5e9',
    },
    {
        icon: 'fab fa-github',
        label: 'GitHub',
        value: 'github.com/shanmugapriyajegadesan',
        href: 'https://github.com/',
        color: '#8b5cf6',
    },
];

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => {
            setStatus('sent');
            setForm({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus(''), 4000);
        }, 1500);
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Get In Touch</span>
                    <h2 className="section-title">Contact <span>Me</span></h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">
                        Have a project in mind or want to collaborate? Feel free to reach out!
                    </p>
                </div>

                <div className="contact-grid">
                    {/* Left: Info */}
                    <div className="contact-info">
                        <h3 className="contact-info-title">Let's Connect</h3>
                        <p className="contact-info-text">
                            I'm actively looking for new opportunities and open to freelance projects or full-time roles. My inbox is always open — drop me a message!
                        </p>

                        <div className="contact-cards">
                            {contactInfo.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="contact-card"
                                    target={item.href.startsWith('http') ? '_blank' : '_self'}
                                    rel="noreferrer"
                                >
                                    <div className="contact-card-icon" style={{ background: `${item.color}22`, color: item.color }}>
                                        <i className={item.icon}></i>
                                    </div>
                                    <div className="contact-card-text">
                                        <span className="contact-card-label">{item.label}</span>
                                        <span className="contact-card-value">{item.value}</span>
                                    </div>
                                    <i className="fas fa-arrow-right contact-card-arrow"></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="contact-form-wrapper card">
                        <h3 className="form-title">Send a Message</h3>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <div className="input-wrapper">
                                        <i className="fas fa-user"></i>
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="M. Shanmugapriya"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Your Email</label>
                                    <div className="input-wrapper">
                                        <i className="fas fa-envelope"></i>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <div className="input-wrapper">
                                    <i className="fas fa-tag"></i>
                                    <input
                                        id="subject"
                                        type="text"
                                        name="subject"
                                        value={form.subject}
                                        onChange={handleChange}
                                        placeholder="Job Opportunity / Collaboration"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <div className="input-wrapper textarea-wrapper">
                                    <i className="fas fa-comment-alt"></i>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project..."
                                        rows={5}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'sending'}>
                                {status === 'sending' ? (
                                    <><i className="fas fa-spinner fa-spin"></i> Sending...</>
                                ) : status === 'sent' ? (
                                    <><i className="fas fa-check-circle"></i> Message Sent!</>
                                ) : (
                                    <><i className="fas fa-paper-plane"></i> Send Message</>
                                )}
                            </button>

                            {status === 'sent' && (
                                <p className="form-success">
                                    <i className="fas fa-check-circle"></i>
                                    Thank you! I'll get back to you soon.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
