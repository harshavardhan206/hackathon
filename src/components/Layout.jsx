import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, TrendingUp, Shield, Users, PieChart, Home, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Home', path: '/', icon: Home, public: true },
        { name: 'Investor', path: '/investor', icon: TrendingUp, role: 'investor' },
        { name: 'Advisor', path: '/advisor', icon: Users, role: 'advisor' },
        { name: 'Admin', path: '/admin', icon: Shield, role: 'admin' },
        { name: 'Analyst', path: '/analyst', icon: PieChart, role: 'analyst' },
    ];

    const visibleNavItems = navItems.filter(item => item.public || (user && user.role === item.role));

    return (
        <div className="layout">
            <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, margin: '1rem', borderRadius: '1rem' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '0.5rem', borderRadius: '0.5rem' }}>
                            <TrendingUp color="white" size={24} />
                        </div>
                        <span className="text-gradient">SMART INVESTMENTS</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav style={{ display: 'none', gap: '2rem', alignItems: 'center', '@media (min-width: 768px)': { display: 'flex' } }} className="desktop-nav">
                        <ul style={{ display: 'flex', gap: '1rem' }}>
                            {visibleNavItems.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.5rem 1rem',
                                            borderRadius: '0.5rem',
                                            background: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent',
                                            color: location.pathname === item.path ? 'var(--primary)' : 'var(--text-muted)',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <item.icon size={18} />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {user ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Hi, {user.username}</span>
                                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                    <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Logout
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                <LogIn size={16} style={{ marginRight: '0.5rem' }} /> Login
                            </Link>
                        )}
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        style={{ display: 'block', color: 'var(--text)' }}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isMenuOpen && (
                    <nav style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {visibleNavItems.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.75rem',
                                            borderRadius: '0.5rem',
                                            background: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent',
                                            color: location.pathname === item.path ? 'var(--primary)' : 'var(--text-muted)'
                                        }}
                                    >
                                        <item.icon size={20} />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            {user ? (
                                <li>
                                    <button
                                        onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.75rem',
                                            width: '100%',
                                            color: 'var(--text-muted)',
                                            textAlign: 'left'
                                        }}
                                    >
                                        <LogOut size={20} /> Logout
                                    </button>
                                </li>
                            ) : (
                                <li>
                                    <Link
                                        to="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.75rem',
                                            color: 'var(--primary)'
                                        }}
                                    >
                                        <LogIn size={20} /> Login
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </nav>
                )}
            </header>

            <main className="container" style={{ minHeight: '80vh', padding: '2rem 1.5rem' }}>
                {children}
            </main>

            <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 0', marginTop: 'auto', background: 'var(--surface)' }}>
                <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <p>&copy; 2024 SMART INVESTMENTS. All rights reserved.</p>
                </div>
            </footer>

            <style>{`
        @media (min-width: 768px) {
          .mobile-toggle { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
      `}</style>
        </div>
    );
};

export default Layout;
