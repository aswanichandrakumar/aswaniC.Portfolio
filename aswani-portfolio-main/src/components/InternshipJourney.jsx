import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin, Calendar, ChevronRight, ExternalLink, Code2, Brain, Globe } from 'lucide-react';
import TextType from './TextType';
import './InternshipJourney.css';

gsap.registerPlugin(ScrollTrigger);

const internships = [
    {
        id: 'codealpha',
        move: 'MOVE 01',
        stage: 'OPENING GAMBIT',
        company: 'CodeAlpha',
        role: 'Frontend Development Intern',
        duration: '2025 · 1 Month',
        location: 'Remote',
        icon: <Globe size={22} />,
        color: '#3F91DF',
        colorRgb: '63, 145, 223',
        highlights: [
            'Designed and developed user-friendly web interfaces with pixel-perfect attention to detail.',
            'Improved website responsiveness and overall user experience across all device sizes.',
            'Worked with HTML5, CSS3, and JavaScript to build polished, interactive frontend components.',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UX'],
        symbol: '♟',
    },
    {
        id: 'skillmaven',
        move: 'MOVE 02',
        stage: 'MIDGAME CONTROL',
        company: 'SkillMaven',
        role: 'Full Stack Development Intern',
        duration: 'Jun 2025 – Aug 2025',
        location: 'Remote',
        icon: <Code2 size={22} />,
        color: '#2EB67D',
        colorRgb: '46, 182, 125',
        highlights: [
            'Developed responsive web applications using modern frontend (React.js) and backend (Node.js) technologies.',
            'Worked on database integration, schema design, and RESTful API development and optimization.',
            'Collaborated cross-functionally to enhance application performance, reducing load times significantly.',
        ],
        tags: ['React.js', 'Node.js', 'Express.js', 'REST API', 'Database'],
        symbol: '♞',
    },
    {
        id: 'iconichub',
        move: 'MOVE 03',
        stage: 'ENDGAME MASTERY',
        company: 'IconicHub',
        role: 'AI & Technical Lead Intern',
        duration: 'Mar 2026 – May 2026',
        location: 'On-site',
        icon: <Brain size={22} />,
        color: '#cca43b',
        colorRgb: '204, 164, 59',
        highlights: [
            'Led AI-based project development and drove key technical initiatives from conception to delivery.',
            'Coordinated team activities, sprint planning, and contributed to scalable solution architecture design.',
            'Implemented cutting-edge AI-driven features and maintained comprehensive technical documentation.',
        ],
        tags: ['Artificial Intelligence', 'Machine Learning', 'Python', 'Team Leadership', 'Architecture'],
        symbol: '♛',
    },
];

const InternshipJourney = () => {
    const sectionRef = useRef(null);
    const canvasRef = useRef(null);
    const cardsRef = useRef([]);

    // Floating particle canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        let visible = false;

        const resize = () => {
            canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
            canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const particles = Array.from({ length: 35 }, () => ({
            x: Math.random() * (canvas.width || 1200),
            y: Math.random() * (canvas.height || 800),
            vy: -(Math.random() * 0.3 + 0.1),
            vx: (Math.random() - 0.5) * 0.15,
            r: Math.random() * 1.4 + 0.4,
            a: Math.random() * 0.3 + 0.07,
            td: Math.random() > 0.5 ? 1 : -1,
            ts: Math.random() * 0.018 + 0.004,
        }));

        const animate = () => {
            if (!visible) { animId = null; return; }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.y += p.vy; p.x += p.vx;
                p.a += p.ts * p.td;
                if (p.a > 0.45) { p.a = 0.45; p.td = -1; }
                else if (p.a < 0.06) { p.a = 0.06; p.td = 1; }
                if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(204, 164, 59, ${p.a})`;
                ctx.fill();
            });
            animId = requestAnimationFrame(animate);
        };

        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                visible = e.isIntersecting;
                if (visible && !animId) animId = requestAnimationFrame(animate);
                else if (!visible && animId) { cancelAnimationFrame(animId); animId = null; }
            });
        }, { threshold: 0.02 });
        obs.observe(canvas);

        return () => { window.removeEventListener('resize', resize); obs.disconnect(); if (animId) cancelAnimationFrame(animId); };
    }, []);

    // GSAP scroll animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header reveal
            gsap.fromTo('.ij-badge-row', { y: 30, opacity: 0 }, {
                y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
            });
            gsap.fromTo('.ij-title', { y: 40, opacity: 0 }, {
                y: 0, opacity: 1, duration: 1, delay: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
            });

            // Stats counter
            gsap.utils.toArray('.ij-stat-number').forEach(el => {
                const target = parseInt(el.getAttribute('data-target'), 10);
                gsap.fromTo(el, { textContent: 0 }, {
                    textContent: target, duration: 2, ease: 'power2.out',
                    snap: { textContent: 1 },
                    scrollTrigger: { trigger: '.ij-stats-row', start: 'top 90%' }
                });
            });

            // Timeline progress line
            gsap.fromTo('.ij-timeline-line-fill', { scaleY: 0, transformOrigin: 'top center' }, {
                scaleY: 1, transformOrigin: 'top center', ease: 'none',
                scrollTrigger: {
                    trigger: '.ij-cards-stack',
                    start: 'top 70%',
                    end: 'bottom 70%',
                    scrub: true,
                }
            });

            // Dot activation per card
            gsap.utils.toArray('.ij-dot').forEach((dot, i) => {
                gsap.fromTo(dot,
                    { scale: 0.5, background: 'rgba(14,17,24,0.9)', borderColor: 'rgba(204,164,59,0.2)' },
                    {
                        scale: 1,
                        background: 'var(--accent-gold)',
                        borderColor: 'var(--accent-gold-light)',
                        boxShadow: '0 0 16px var(--accent-gold)',
                        scrollTrigger: {
                            trigger: `.ij-card-wrap-${i}`,
                            start: 'top 60%',
                            toggleActions: 'play none none reverse',
                        }
                    }
                );
            });

            // Card reveals with media query
            const mm = gsap.matchMedia();
            mm.add('(min-width: 768px)', () => {
                gsap.utils.toArray('.ij-card').forEach((card, i) => {
                    const fromLeft = i % 2 === 0;
                    gsap.fromTo(card,
                        { opacity: 0, x: fromLeft ? -80 : 80, rotateY: fromLeft ? -12 : 12, scale: 0.97 },
                        {
                            opacity: 1, x: 0, rotateY: 0, scale: 1,
                            duration: 1.1, ease: 'power3.out',
                            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
                        }
                    );
                });
            });
            mm.add('(max-width: 767px)', () => {
                gsap.utils.toArray('.ij-card').forEach(card => {
                    gsap.fromTo(card,
                        { opacity: 0, y: 35 },
                        {
                            opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
                            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
                        }
                    );
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="internships" ref={sectionRef} className="section ij-section">
            {/* Canvas particles */}
            <canvas ref={canvasRef} className="ij-canvas" />

            {/* Ambient glows */}
            <div className="ij-glow ij-glow-tl" />
            <div className="ij-glow ij-glow-br" />

            <div className="container">
                {/* Section header */}
                <div className="ij-header">
                    <div className="ij-badge-row">
                        <div className="ij-trim-line" />
                        <div className="ij-badge-inner">
                            <Briefcase size={14} className="ij-badge-icon" />
                            <span className="ij-badge-text font-mono">CAREER MOVES</span>
                        </div>
                        <div className="ij-trim-line" />
                    </div>

                    <h2 className="ij-title section-title" style={{ minHeight: '80px', display: 'block' }}>
                        <TextType
                            text={['INTERNSHIP| JOURNEY', 'CAREER| TIMELINE', 'PROFESSIONAL| MOVES']}
                            as="span"
                            typingSpeed={60}
                            deletingSpeed={35}
                            pauseDuration={2500}
                            loop={true}
                            showCursor={true}
                            cursorCharacter="|"
                            textColors={['#f3f4f6', 'var(--accent-gold)']}
                        />
                    </h2>
                    <p className="section-subtitle">
                        From first lines of code to leading AI teams — every role a calculated move.
                    </p>

                    {/* Stats strip */}
                    <div className="ij-stats-row">
                        {[
                            { target: 3, suffix: '', label: 'Internships' },
                            { target: 8, suffix: '+', label: 'Months Experience' },
                            { target: 3, suffix: '', label: 'Companies' },
                            { target: 100, suffix: '%', label: 'Dedication' },
                        ].map((s, i) => (
                            <div key={i} className="ij-stat gold-border">
                                <div className="ij-stat-num-row">
                                    <span className="ij-stat-number font-heading" data-target={s.target}>0</span>
                                    <span className="ij-stat-suffix font-heading">{s.suffix}</span>
                                </div>
                                <span className="ij-stat-label font-mono">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline cards */}
                <div className="ij-cards-stack">
                    {/* Vertical timeline spine */}
                    <div className="ij-timeline-track">
                        <div className="ij-timeline-line-bg" />
                        <div className="ij-timeline-line-fill" />
                    </div>

                    {internships.map((item, idx) => {
                        const isLeft = idx % 2 === 0;
                        return (
                            <div key={item.id} className={`ij-card-wrap ij-card-wrap-${idx} ${isLeft ? 'ij-left' : 'ij-right'}`}>
                                {/* Central dot */}
                                <div className="ij-dot-anchor">
                                    <div className="ij-dot" style={{ '--dot-color': item.color }}>
                                        <span className="ij-dot-symbol">{item.symbol}</span>
                                    </div>
                                </div>

                                {/* Card */}
                                <div
                                    className="ij-card gold-border"
                                    style={{ '--card-color': item.color, '--card-rgb': item.colorRgb }}
                                >
                                    {/* Top color bar */}
                                    <div className="ij-card-bar" />

                                    <div className="ij-card-inner">
                                        {/* Move badge + stage */}
                                        <div className="ij-card-top font-mono">
                                            <span className="ij-move-label">{item.move}</span>
                                            <span className="ij-stage-label">{item.stage}</span>
                                        </div>

                                        {/* Company + role */}
                                        <div className="ij-card-head">
                                            <div className="ij-company-icon-wrap" style={{ color: item.color, background: `rgba(${item.colorRgb}, 0.08)` }}>
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h3 className="ij-company-name">{item.company}</h3>
                                                <p className="ij-role-title">{item.role}</p>
                                            </div>
                                        </div>

                                        {/* Meta row */}
                                        <div className="ij-meta-row font-mono">
                                            <span className="ij-meta-item">
                                                <Calendar size={12} />
                                                {item.duration}
                                            </span>
                                            <span className="ij-meta-sep">•</span>
                                            <span className="ij-meta-item">
                                                <MapPin size={12} />
                                                {item.location}
                                            </span>
                                        </div>

                                        {/* Divider */}
                                        <div className="ij-divider" style={{ background: `rgba(${item.colorRgb}, 0.25)` }} />

                                        {/* Bullet highlights */}
                                        <ul className="ij-highlights">
                                            {item.highlights.map((h, hi) => (
                                                <li key={hi} className="ij-highlight-item">
                                                    <ChevronRight size={14} className="ij-bullet-icon" style={{ color: item.color }} />
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Tags */}
                                        <div className="ij-tags-row">
                                            {item.tags.map((tag, ti) => (
                                                <span key={ti} className="ij-tag font-mono" style={{ borderColor: `rgba(${item.colorRgb}, 0.35)`, color: item.color }}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA banner */}
                <div className="ij-cta-banner gold-border">
                    <div className="ij-cta-glow" />
                    <div className="ij-cta-chess-symbol">♛</div>
                    <div className="ij-cta-content">
                        <p className="ij-cta-quote font-heading">
                            "Every internship was a calculated move — each one building toward the endgame."
                        </p>
                        <span className="ij-cta-author font-mono">— ASWANI C</span>
                    </div>
                    <a
                        href="https://drive.google.com/file/d/1IRkGjV19Pslg4Cef1A7VR2x_eN4ZvCgb/view?usp=sharing"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline ij-cta-btn font-mono"
                    >
                        View Full Resume <ExternalLink size={14} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InternshipJourney;
