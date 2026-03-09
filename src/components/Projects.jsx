import React from 'react';
import './Projects.css';

const projects = [
    {
        title: 'E-Commerce Web App',
        description: 'A full-stack e-commerce platform with product listings, shopping cart, user authentication, and order management. Built with modern UI/UX principles.',
        tech: ['React', 'Django','SQL'],
        github: 'https://github.com/',
        demo: 'https://groceryproject-react.netlify.app/',
        icon: 'fas fa-shopping-cart',
        color: '#3b82f6',
    },
    // {
    //     title: 'Restaurant Ordering System',
    //     description: 'A dynamic restaurant website with menu management, table booking, and online ordering features for a seamless dining experience.',
    //     tech: ['React', 'CSS3', 'MySQL', 'Node.js'],
    //     github: 'https://github.com/',
    //     demo: '#',
    //     icon: 'fas fa-utensils',
    //     color: '#6366f1',
    // },
    // {
    //     title: 'Student Management System',
    //     description: 'A comprehensive web application to manage student records, attendance, grades, and generate reports. Admin and student dashboards included.',
    //     tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    //     github: 'https://github.com/',
    //     demo: '#',
    //     icon: 'fas fa-graduation-cap',
    //     color: '#8b5cf6',
    // },
    {
        title: 'Portfolio Website',
        description: 'A personal portfolio built with React.js featuring smooth animations, responsive design, and a modern dark theme to showcase my work.',
        tech: ['React', 'CSS3', 'Vite'],
        github: 'https://github.com/',
        demo: 'https://portfolio-shanmugapriya.netlify.app/',
        icon: 'fas fa-briefcase',
        color: '#0ea5e9',
    },
    // {
    //     title: 'Task Management App',
    //     description: 'A productivity app with drag-and-drop task boards, priority tagging, deadlines, and real-time status tracking for personal or team use.',
    //     tech: ['React', 'JavaScript', 'MongoDB'],
    //     github: 'https://github.com/',
    //     demo: '#',
    //     icon: 'fas fa-tasks',
    //     color: '#22c55e',
    // },
    // {
    //     title: 'Weather Dashboard',
    //     description: 'A real-time weather dashboard using the OpenWeatherMap API. Features city search, weekly forecast, and a sleek animated UI.',
    //     tech: ['React', 'REST API', 'CSS3'],
    //     github: 'https://github.com/',
    //     demo: '#',
    //     icon: 'fas fa-cloud-sun',
    //     color: '#f59e0b',
    // },
];

const Projects = () => {
    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">My Work</span>
                    <h2 className="section-title">Featured <span>Projects</span></h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">
                        A collection of projects that reflect my skills and passion for full stack development.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.title} className="project-card card">
                            {/* Card header */}
                            <div className="project-card-top">
                                <div className="project-icon" style={{ background: `${project.color}22`, color: project.color }}>
                                    <i className={project.icon}></i>
                                </div>
                                <div className="project-links">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link-btn"
                                        title="View Code"
                                    >
                                        <i className="fab fa-github"></i>
                                    </a>
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link-btn"
                                        title="Live Demo"
                                    >
                                        <i className="fas fa-external-link-alt"></i>
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>

                            {/* Tech stack */}
                            <div className="project-tech">
                                {project.tech.map((t) => (
                                    <span key={t} className="project-tech-tag" style={{ borderColor: `${project.color}44`, color: project.color }}>
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {/* Hover bar */}
                            <div className="project-hover-bar" style={{ background: project.color }}></div>
                        </div>
                    ))}
                </div>

                <div className="projects-cta">
                    <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn btn-outline">
                        <i className="fab fa-github"></i>
                        View All on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
