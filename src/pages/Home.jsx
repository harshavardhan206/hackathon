import React from 'react';
import { ArrowRight, Shield, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                    Master Your <span className="text-gradient">Financial Future</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                    The ultimate platform for understanding, analyzing, and selecting the right mutual funds for your investment goals.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/investor" className="btn btn-primary">
                        Start Investing <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                    <Link to="/advisor" className="btn btn-outline">
                        For Advisors
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ padding: '4rem 0' }}>
                <div className="grid-responsive">
                    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <div style={{ background: 'rgba(99, 102, 241, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
                            <TrendingUp size={32} color="var(--primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Analysis</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Advanced tools to analyze fund performance, risk metrics, and market trends in real-time.
                        </p>
                    </div>

                    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div style={{ background: 'rgba(236, 72, 153, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
                            <Users size={32} color="var(--secondary)" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Expert Guidance</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Connect with certified financial advisors to get personalized investment strategies.
                        </p>
                    </div>

                    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
                            <Shield size={32} color="#10b981" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure & Reliable</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Built on a secure infrastructure ensuring your data and investments are always protected.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
