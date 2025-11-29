import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, DollarSign, Calendar, UserPlus } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b'];

const EnhancedAdvisorDashboard = () => {
    const [users, setUsers] = useState([]);
    const [funds, setFunds] = useState([]);

    const fetchData = async () => {
        try {
            const [usersRes, fundsRes] = await Promise.all([
                fetch('http://localhost:5000/api/users'),
                fetch('http://localhost:5000/api/funds')
            ]);

            const usersData = await usersRes.json();
            const fundsData = await fundsRes.json();

            setUsers(Array.isArray(usersData) ? usersData : []);
            setFunds(Array.isArray(fundsData) ? fundsData : []);
        } catch (error) {
            console.error('Error:', error);
            setUsers([]);
            setFunds([]);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const clients = users.filter(u => u.role === 'investor');
    const riskProfiles = [
        { name: 'Conservative', value: Math.floor(clients.length * 0.4) },
        { name: 'Moderate', value: Math.floor(clients.length * 0.35) },
        { name: 'Aggressive', value: Math.floor(clients.length * 0.25) }
    ];

    const performanceData = [
        { month: 'Jan', aum: 4000 },
        { month: 'Feb', aum: 4500 },
        { month: 'Mar', aum: 4200 },
        { month: 'Apr', aum: 5000 },
        { month: 'May', aum: 5500 },
        { month: 'Jun', aum: 6000 }
    ];

    return (
        <div className="advisor-dashboard">
            <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Advisor Dashboard</h2>

            {/* Stats */}
            <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Users size={32} color="var(--primary)" />
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Total Clients</p>
                            <h3 style={{ fontSize: '2rem' }}>{clients.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <DollarSign size={32} color="#10b981" />
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Total AUM</p>
                            <h3 style={{ fontSize: '2rem' }}>₹45.2M</h3>
                        </div>
                    </div>
                </div>
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Calendar size={32} color="var(--secondary)" />
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Appointments</p>
                            <h3 style={{ fontSize: '2rem' }}>8 Today</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid-responsive" style={{ gridTemplateColumns: '2fr 1fr', marginBottom: '2rem' }}>
                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1.5rem' }}>AUM Growth</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="month" stroke="var(--text-muted)" />
                                <YAxis stroke="var(--text-muted)" />
                                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
                                <Bar dataKey="aum" fill="var(--primary)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1.5rem' }}>Client Risk Profile</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={riskProfiles}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {riskProfiles.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                        {riskProfiles.map((entry, index) => (
                            <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[index % COLORS.length] }} />
                                {entry.name}: {entry.value}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Client List */}
            <div className="glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>Client List</h3>
                    <button className="btn btn-primary">
                        <UserPlus size={16} style={{ marginRight: '0.5rem' }} /> Add Client
                    </button>
                </div>
                {clients.length > 0 ? (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Joined</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clients.map(client => (
                                    <tr key={client._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem' }}>{client.username}</td>
                                        <td style={{ padding: '1rem' }}>{new Date(client.createdAt).toLocaleDateString()}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '1rem',
                                                fontSize: '0.75rem',
                                                background: 'rgba(16, 185, 129, 0.1)',
                                                color: '#10b981'
                                            }}>
                                                Active
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No clients yet</p>
                )}
            </div>
        </div>
    );
};

export default EnhancedAdvisorDashboard;
