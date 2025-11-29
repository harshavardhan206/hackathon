import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, DollarSign, Trash2, Edit } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EnhancedAdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [funds, setFunds] = useState([]);
    const [showAddFund, setShowAddFund] = useState(false);
    const [newFund, setNewFund] = useState({
        name: '', category: 'Equity', risk: 'Medium', returns: 0, nav: 0, minInvestment: 500
    });

    const fetchUsers = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/users');
            const data = await res.json();
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error:', error);
            setUsers([]);
        }
    };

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
        fetchUsers();
        fetchFunds();
    }, []);

    const handleAddFund = async () => {
        try {
            await fetch('http://localhost:5000/api/funds', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newFund)
            });
            fetchFunds();
            setShowAddFund(false);
            setNewFund({ name: '', category: 'Equity', risk: 'Medium', returns: 0, nav: 0, minInvestment: 500 });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDeleteFund = async (id) => {
        if (!confirm('Are you sure you want to delete this fund?')) return;
        try {
            await fetch(`http://localhost:5000/api/funds/${id}`, { method: 'DELETE' });
            fetchFunds();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
            fetchUsers();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const usersByRole = users.reduce((acc, user) => {
        acc[user.role] = (acc[user.role] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.entries(usersByRole).map(([role, count]) => ({
        role: role.charAt(0).toUpperCase() + role.slice(1),
        count
    }));

    return (
        <div className="admin-dashboard">
            <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h2>

            {/* Stats */}
            <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Users size={32} color="var(--primary)" />
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Total Users</p>
                            <h3 style={{ fontSize: '2rem' }}>{users.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <TrendingUp size={32} color="var(--secondary)" />
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Total Funds</p>
                            <h3 style={{ fontSize: '2rem' }}>{funds.length}</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Distribution Chart */}
            <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Users by Role</h3>
                <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="role" stroke="var(--text-muted)" />
                            <YAxis stroke="var(--text-muted)" />
                            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
                            <Bar dataKey="count" fill="var(--primary)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Fund Management */}
            <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>Fund Management</h3>
                    <button className="btn btn-primary" onClick={() => setShowAddFund(true)}>Add New Fund</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>NAV</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Returns</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {funds.map(fund => (
                                <tr key={fund._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>{fund.name}</td>
                                    <td style={{ padding: '1rem' }}>{fund.category}</td>
                                    <td style={{ padding: '1rem' }}>₹{fund.nav}</td>
                                    <td style={{ padding: '1rem', color: '#10b981' }}>+{fund.returns}%</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button onClick={() => handleDeleteFund(fund._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* User Management */}
            <div className="glass-panel">
                <h3 style={{ marginBottom: '1.5rem' }}>User Management</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Username</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Role</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Joined</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>{user.username}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '1rem',
                                            fontSize: '0.75rem',
                                            background: 'rgba(99, 102, 241, 0.1)',
                                            color: 'var(--primary)'
                                        }}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button onClick={() => handleDeleteUser(user._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Fund Modal */}
            {showAddFund && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Add New Fund</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input
                                type="text"
                                placeholder="Fund Name"
                                value={newFund.name}
                                onChange={(e) => setNewFund({ ...newFund, name: e.target.value })}
                                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text)' }}
                            />
                            <select
                                value={newFund.category}
                                onChange={(e) => setNewFund({ ...newFund, category: e.target.value })}
                                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text)' }}
                            >
                                <option value="Equity">Equity</option>
                                <option value="Debt">Debt</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                            <select
                                value={newFund.risk}
                                onChange={(e) => setNewFund({ ...newFund, risk: e.target.value })}
                                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text)' }}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Very High">Very High</option>
                            </select>
                            <input
                                type="number"
                                placeholder="NAV"
                                value={newFund.nav}
                                onChange={(e) => setNewFund({ ...newFund, nav: Number(e.target.value) })}
                                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text)' }}
                            />
                            <input
                                type="number"
                                placeholder="Returns (%)"
                                value={newFund.returns}
                                onChange={(e) => setNewFund({ ...newFund, returns: Number(e.target.value) })}
                                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text)' }}
                            />
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowAddFund(false)}>Cancel</button>
                                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAddFund}>Add Fund</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EnhancedAdminDashboard;
