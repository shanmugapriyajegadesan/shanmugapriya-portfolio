import React from 'react';
import './Skills.css';

const skillCategories = [
    {
        icon: 'fas fa-laptop-code',
        title: 'Frontend',
        color: '#3b82f6',
        skills: [
            { name: 'HTML5', level: 95 },
            { name: 'CSS3', level: 90 },
            { name: 'JavaScript', level: 85 },
            { name: 'React.js', level: 80 },
        ],
    },
    {
        icon: 'fas fa-server',
        title: 'Backend',
        color: '#6366f1',
        skills: [
            { name: 'Python', level: 75 },
            { name: 'Django', level: 72 },
            { name: 'REST APIs', level: 80 },
        ],
    },
    {
        icon: 'fas fa-database',
        title: 'Databases',
        color: '#8b5cf6',
        skills: [
            { name: 'MySQL', level: 80 },
            // { name: 'MongoDB', level: 70 },
        ],
    },
    {
        icon: 'fas fa-tools',
        title: 'Tools & More',
        color: '#0ea5e9',
        skills: [
            { name: 'Git & GitHub', level: 85 },
            { name: 'VS Code', level: 95 },
            { name: 'Responsive Design', level: 88 },
        ],
    },
];

const techIcons = [
    { icon: 'fab fa-html5', label: 'HTML5', color: '#e34f26' },
    { icon: 'fab fa-css3-alt', label: 'CSS', color: '#264de4' },
    { icon: 'fab fa-js-square', label: 'JavaScript', color: '#f7df1e' },
    { icon: 'fab fa-react', label: 'React', color: '#61dafb' },
    { icon: 'fab fa-python', label: 'Python', color: '#68a063' },
    { icon: 'fab fa-github', label: 'GitHub', color: '#ffffff' },
    { icon: 'fas fa-database', label: 'MySQL', color: '#00758f' },
    { icon: 'fab fa-git-alt', label: 'Git', color: '#f05032' },
];

const Skills = () => {
    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Expertise</span>
                    <h2 className="section-title">My <span>Skills</span></h2>
                    <div className="section-line"></div>
                </div>

                {/* Tech icon strip */}
                <div className="tech-icons-row">
                    {techIcons.map((tech) => (
                        <div key={tech.label} className="tech-icon-item">
                            <i className={tech.icon} style={{ color: tech.color }}></i>
                            <span>{tech.label}</span>
                        </div>
                    ))}
                </div>

                {/* Skill categories with progress bars */}
                <div className="skills-grid">
                    {skillCategories.map((cat) => (
                        <div key={cat.title} className="skill-card card">
                            <div className="skill-card-header">
                                <div className="skill-cat-icon" style={{ background: `${cat.color}22`, color: cat.color }}>
                                    <i className={cat.icon}></i>
                                </div>
                                <h3 className="skill-cat-title">{cat.title}</h3>
                            </div>
                            <div className="skill-list">
                                {cat.skills.map((skill) => (
                                    <div key={skill.name} className="skill-item">
                                        <div className="skill-meta">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percent" style={{ color: cat.color }}>{skill.level}%</span>
                                        </div>
                                        <div className="progress-bar-bg">
                                            <div
                                                className="progress-bar-fill"
                                                style={{
                                                    width: `${skill.level}%`,
                                                    background: `linear-gradient(90deg, ${cat.color}, ${cat.color}99)`,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
