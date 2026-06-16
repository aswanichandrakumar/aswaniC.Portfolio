import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, Send, Download, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaDiscord, FaTelegramPlane, FaWhatsapp, FaRedditAlien, FaPinterestP, FaBehance, FaDribbble } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import TextType from './TextType';
import './Contact.css';

const SERVICE_ID  = 'service_2t8g1fx';
const TEMPLATE_ID = 'template_zugucg8';
const PUBLIC_KEY  = 'OquSoU2fKiMdtGIRU';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

    useEffect(() => {
        emailjs.init({ publicKey: PUBLIC_KEY });
    }, []);

    // Auto-reset status after 5 s
    useEffect(() => {
        if (status === 'success' || status === 'error') {
            const t = setTimeout(() => setStatus('idle'), 5000);
            return () => clearTimeout(t);
        }
    }, [status]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        const templateParams = {
            from_name:    formData.name,
            from_email:   formData.email,
            subject:      formData.subject,
            message:      formData.message,
            reply_to:     formData.email,
        };

        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error('EmailJS full error:', err);
            console.error('Status:', err?.status);
            console.error('Text:', err?.text);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="notation-badge">
                    <span className="badge-move">CHECKMATE</span>
                    <span className="badge-code">COLLABORATION</span>
                </div>
                <h2 className="section-title" style={{ minHeight: '80px', display: 'block' }}>
                    <TextType 
                        text={["THE| CHECKMATE", "INITIATE| COLLABORATION", "CONNECT| MATRIX"]} 
                        as="span"
                        typingSpeed={60}
                        deletingSpeed={35}
                        pauseDuration={2500}
                        loop={true}
                        showCursor={true}
                        cursorCharacter="|"
                        textColors={["#f3f4f6", "var(--accent-gold)"]}
                    />
                </h2>
                <p className="section-subtitle">Contact & collaboration initiatives</p>

                <div className="contact-container gold-border">
                    <div className="contact-info">
                        <h3>Initiate Contact</h3>
                        <p className="contact-desc text-muted">
                            The board is set, and the calculations are complete. Propose your next move (internships, collaborations, or general consultation).
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <div className="info-icon">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <h4 className="font-mono">ENCRYPTED MAIL</h4>
                                    <p>aswanichandrakumar@gmail.com</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <h4 className="font-mono">COMMS LINE</h4>
                                    <p>+91 9361124634</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://github.com/aswanichandrakumar" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FaGithub size={16} /></a>
                            <a href="https://linkedin.com/in/aswanic" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FaLinkedinIn size={16} /></a>
                            <a href="https://x.com/AswaniC21" target="_blank" rel="noreferrer" aria-label="Twitter/X" title="Twitter/X"><FaXTwitter size={16} /></a>
                            <a href="https://discord.com/channels/@me" target="_blank" rel="noreferrer" aria-label="Discord" title="Discord"><FaDiscord size={16} /></a>
                            <a href="https://t.me/anuzz2109" target="_blank" rel="noreferrer" aria-label="Telegram" title="Telegram"><FaTelegramPlane size={16} /></a>
                            <a href="https://wa.me/919361124634" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp size={16} /></a>
                            <a href="mailto:aswanichandrakumar@gmail.com" aria-label="Gmail" title="Gmail"><SiGmail size={16} /></a>
                            <a href="https://www.reddit.com/user/AswaniChandrakumar/" target="_blank" rel="noreferrer" aria-label="Reddit" title="Reddit"><FaRedditAlien size={16} /></a>
                            <a href="https://in.pinterest.com/aswanicourse/_profile/" target="_blank" rel="noreferrer" aria-label="Pinterest" title="Pinterest"><FaPinterestP size={16} /></a>
                            <a href="https://www.behance.net/aswanic2" target="_blank" rel="noreferrer" aria-label="Behance" title="Behance"><FaBehance size={16} /></a>
                            <a href="https://dribbble.com/aswani-c" target="_blank" rel="noreferrer" aria-label="Dribbble" title="Dribbble"><FaDribbble size={16} /></a>
                        </div>

                        <div className="mt-8">
                            <a href="https://drive.google.com/file/d/1IRkGjV19Pslg4Cef1A7VR2x_eN4ZvCgb/view?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-outline font-mono">
                                STRATEGIC BRIEF (PDF) <Download size={14} />
                            </a>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <h3 className="font-mono text-gradient" style={{ fontSize: '1.2rem', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>MAKE YOUR MOVE</h3>
                            <div className="form-group">
                                <label htmlFor="name" className="font-mono">SIGNATURE (YOUR NAME)</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email" className="font-mono">COMMS LINK (YOUR EMAIL)</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject" className="font-mono">GAMBIT DETAILS (SUBJECT)</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="e.g. Project Proposal / Internship"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="font-mono">STRATEGIC PROPOSAL (MESSAGE)</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Draft message contents..."
                                    rows="4"
                                    required
                                ></textarea>
                            </div>

                            {/* Status toasts */}
                            {status === 'success' && (
                                <div className="form-toast form-toast--success">
                                    <CheckCircle size={16} />
                                    <span>Message transmitted! Aswani will respond shortly.</span>
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="form-toast form-toast--error">
                                    <XCircle size={16} />
                                    <span>Transmission failed. Please try again or email directly.</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary submit-btn font-mono"
                                disabled={status === 'sending'}
                            >
                                {status === 'sending' ? (
                                    <>TRANSMITTING... <Loader2 size={14} className="spin-icon" /></>
                                ) : (
                                    <>TRANSMIT ACTION <Send size={14} /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
