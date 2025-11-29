import React, { useState, useEffect } from 'react';
import { PieChart, TrendingUp, FileText, Download, BarChart3 } from 'lucide-react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

const EnhancedAnalystDashboard = () => {
    const [funds, setFunds] = useState([]);

    const fetchFunds = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/funds');
            const data = await res.json();
            setFunds(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error:', error);
            setFunds([]);
        }
    };

    useEffect(() => {
        fetchFunds();
    }, []);

    const marketData = [
        { month: 'Jan', index: 590, volume: 800 },
        { month: 'Feb', index: 868, volume: 967 },
        { month: 'Mar', index: 1397, volume: 1098 },
        { month: 'Apr', index: 1480, volume: 1200 },
        { month: 'May', index: 1520, volume: 1108 },
        { month: 'Jun', index: 1400, volume: 680 }
    ];

    const categoryData = funds.reduce((acc, fund) => {
        const existing = acc.find(item => item.name === fund.category);
        if (existing) {
            existing.value += 1;
        } else {
            acc.push({ name: fund.category, value: 1 });
        }
        return acc;
    }, []);

    const topPerformers = [...funds].sort((a, b) => b.returns - a.returns).slice(0, 5);

    return (
        <div className="analyst-dashboard">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Analyst Dashboard</h2>
                <button className="btn btn-primary">
                    <Download size={18} style={{ marginRight: '0.5rem' }} /> Export Report
                </button>
            </div>

            {/* Key Metrics */}
            <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
                <div className="glass-panel">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Market Sentiment</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>Bullish</div>
                    <p style={{ color: 'var(--text-muted)' }}>+2.4% vs last week</p>
                </div>
                <div className="glass-panel">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Top Sector</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>Equity</div>
                    <p style={{ color: 'var(--text-muted)' }}>High growth potential</p>
                </div>
                <div className="glass-panel">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Avg Returns</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>
                        +{(funds.reduce((sum, f) => sum + f.returns, 0) / funds.length || 0).toFixed(1)}%
                    </div>
                    <p style={{ color: 'var(--text-muted)' }}>Across all funds</p>
                </div>
            </div>

            {/* Market Trends */}
            <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Market Trends Analysis</h3>
                <div style={{ height: '400px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={marketData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="month" stroke="var(--text-muted)" />
                            <YAxis stroke="var(--text-muted)" />
                            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
                            <Legend />
                            <Bar dataKey="volume" fill="#413ea0" name="Volume" />
                            <Line type="monotone" dataKey="index" stroke="#ff7300" name="Market Index" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Category Distribution & Top Performers */}
            <div className="grid-responsive" style={{ gridTemplateColumns: '1fr 2fr' }}>
                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1.5rem' }}>Fund Categories</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RePieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    label
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </RePieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1.5rem' }}>Top Performing Funds</h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Fund Name</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Returns</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Rating</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topPerformers.map(fund => (
                                    <tr key={fund._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem' }}>{fund.name}</td>
                                        <td style={{ padding: '1rem' }}>{fund.category}</td>
                                        <td style={{ padding: '1rem', color: '#10b981', fontWeight: 'bold' }}>+{fund.returns}%</td>
                                        <td style={{ padding: '1rem' }}>⭐ {fund.rating}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnhancedAnalystDashboard;
