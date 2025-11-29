import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="grid-responsive" style={{ maxWidth: '1000px', margin: '0 auto', gap: '2rem' }}>

                {/* Contact Info */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Get in Touch</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Have questions about your investments? Our team is here to help you 24/7.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                                <Mail size={24} color="#10b981" />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.25rem' }}>Email Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>support@smartinvestments.com</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                                <Phone size={24} color="var(--primary)" />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.25rem' }}>Call Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>+91 1800-123-4567</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                                <MapPin size={24} color="var(--secondary)" />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.25rem' }}>Visit Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>Financial District, Hyderabad, India</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Send a Message</h2>
                    {submitted ? (
                        <div style={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: '#10b981',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            textAlign: 'center'
                        }}>
                            Message sent successfully! We'll get back to you soon.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid var(--border)',
                                        background: 'rgba(0,0,0,0.2)',
                                        color: 'var(--text)'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid var(--border)',
                                        background: 'rgba(0,0,0,0.2)',
                                        color: 'var(--text)'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Subject</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid var(--border)',
                                        background: 'rgba(0,0,0,0.2)',
                                        color: 'var(--text)'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Message</label>
                                <textarea
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid var(--border)',
                                        background: 'rgba(0,0,0,0.2)',
                                        color: 'var(--text)',
                                        resize: 'none'
                                    }}
                                />
                            </div>
                            <button className="btn btn-primary" type="submit" style={{ marginTop: '1rem' }}>
                                <Send size={18} style={{ marginRight: '0.5rem' }} /> Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;
