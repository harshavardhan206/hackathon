import React, { useState, useEffect } from 'react';
import { Star, TrendingUp, ShoppingCart, Eye, Calculator, History, Wallet, MessageCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const EnhancedInvestorDashboard = () => {
    const { user } = useAuth();
    const [funds, setFunds] = useState([]);
    const [portfolio, setPortfolio] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [watchlist, setWatchlist] = useState([]);
    const [selectedFund, setSelectedFund] = useState(null);
    const [activeTab, setActiveTab] = useState('discover');
    const [buyAmount, setBuyAmount] = useState('');
    const [calcAmount, setCalcAmount] = useState(1000);
    const [calcYears, setCalcYears] = useState(5);

    // Review State
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [reviewData, setReviewData] = useState({ fundId: null, fundName: '', rating: 5, comment: '' });

    const fetchFunds = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/funds');
            const data = await res.json();
            setFunds(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching funds:', error);
            setFunds([]);
        }
    };

    const fetchPortfolio = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/portfolio/${user.id || 'temp'}`);
            const data = await res.json();
            setPortfolio(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching portfolio:', error);
            setPortfolio([]);
        }
    };

    const fetchTransactions = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/transactions/${user.id || 'temp'}`);
            const data = await res.json();
            setTransactions(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching transactions:', error);
            setTransactions([]);
        }
    };

    useEffect(() => {
        fetchFunds();
        if (user) {
            fetchPortfolio();
            fetchTransactions();
        }
    }, [user]);

    const handleBuyFund = async (fundId, nav) => {
        if (!buyAmount || buyAmount <= 0) return;
        const units = parseFloat(buyAmount) / nav;

        try {
            await fetch('http://localhost:5000/api/portfolio/buy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id || 'temp',
                    fundId,
                    units,
                    price: nav
                })
            });
            await fetchPortfolio();
            await fetchTransactions();
            setBuyAmount('');
            setSelectedFund(null);
            alert('Fund purchased successfully!');
            setActiveTab('portfolio'); // Switch to portfolio to show the purchase
        } catch (error) {
            console.error('Error buying fund:', error);
        }
    };

    const handleSubmitReview = async () => {
        try {
            await fetch('http://localhost:5000/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id || 'temp',
                    username: user.username || 'Anonymous',
                    fundId: reviewData.fundId,
                    rating: reviewData.rating,
                    comment: reviewData.comment
                })
            });
            alert('Review submitted successfully!');
            setShowReviewModal(false);
            setReviewData({ fundId: null, fundName: '', rating: 5, comment: '' });
            fetchFunds(); // Refresh funds to show updated rating
        } catch (error) {
            console.error('Error submitting review:', error);
        }
    };

    const openReviewModal = (fund) => {
        setReviewData({ ...reviewData, fundId: fund._id, fundName: fund.name });
        setShowReviewModal(true);
    };

    const toggleWatchlist = (fundId) => {
        setWatchlist(prev =>
            prev.includes(fundId) ? prev.filter(id => id !== fundId) : [...prev, fundId]
        );
    };

    const calculateReturns = () => {
        const rate = 12 / 100; // Assuming 12% annual return
        const futureValue = calcAmount * Math.pow(1 + rate, calcYears);
        return futureValue.toFixed(2);
    };

    const totalInvested = Array.isArray(portfolio) ? portfolio.reduce((sum, p) => sum + (p.investedAmount || 0), 0) : 0;
    const totalCurrent = Array.isArray(portfolio) ? portfolio.reduce((sum, p) => sum + ((p.fundId?.nav || 0) * p.units), 0) : 0;
    const totalGain = totalCurrent - totalInvested;
    const gainPercent = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(2) : 0;

    return (
        <div className="investor-dashboard">
            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                {[
                    { id: 'discover', label: 'Discover Funds', icon: TrendingUp },
                    { id: 'portfolio', label: 'My Portfolio', icon: Wallet },
                    { id: 'transactions', label: 'Transactions', icon: History },
                    { id: 'calculator', label: 'Calculator', icon: Calculator }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '1rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                            color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Discover Funds Tab */}
            {activeTab === 'discover' && (
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Discover Mutual Funds</h2>
                    <div className="grid-responsive">
                        {funds.map(fund => (
                            <div key={fund._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.25rem' }}>{fund.name}</h3>
                                    <button onClick={() => toggleWatchlist(fund._id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                        <Eye size={20} color={watchlist.includes(fund._id) ? 'var(--primary)' : 'var(--text-muted)'} />
                                    </button>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                    <span>{fund.category}</span>
                                    <span>•</span>
                                    <span style={{ color: fund.risk === 'High' || fund.risk === 'Very High' ? '#ef4444' : '#10b981' }}>{fund.risk} Risk</span>
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>NAV</span>
                                        <span style={{ fontWeight: 'bold' }}>₹{fund.nav}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Returns (1Y)</span>
                                        <span style={{ color: '#10b981' }}>+{fund.returns}%</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Rating</span>
                                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                                            <Star size={14} fill="gold" color="gold" />
                                            <span>{fund.rating}</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={() => setSelectedFund(fund)}
                                >
                                    <ShoppingCart size={16} style={{ marginRight: '0.5rem' }} /> Invest Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Portfolio</h2>

                    <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
                        <div className="glass-panel">
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Invested</h4>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{totalInvested.toFixed(2)}</p>
                        </div>
                        <div className="glass-panel">
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Current Value</h4>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{totalCurrent.toFixed(2)}</p>
                        </div>
                        <div className="glass-panel">
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Gain/Loss</h4>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: totalGain >= 0 ? '#10b981' : '#ef4444' }}>
                                ₹{totalGain.toFixed(2)} ({gainPercent}%)
                            </p>
                        </div>
                    </div>

                    {portfolio.length > 0 ? (
                        <div className="glass-panel">
                            <h3 style={{ marginBottom: '1.5rem' }}>Holdings</h3>
                            {portfolio.map(holding => (
                                <div key={holding._id} style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <h4>{holding.fundId?.name}</h4>
                                        <span style={{ fontWeight: 'bold' }}>₹{((holding.fundId?.nav || 0) * holding.units).toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                                        <span>{holding.units.toFixed(2)} units @ ₹{holding.avgPrice.toFixed(2)}</span>
                                        <span style={{ color: ((holding.fundId?.nav || 0) - holding.avgPrice) >= 0 ? '#10b981' : '#ef4444' }}>
                                            {(((holding.fundId?.nav || 0) - holding.avgPrice) / holding.avgPrice * 100).toFixed(2)}%
                                        </span>
                                    </div>
                                    <button
                                        className="btn btn-outline"
                                        style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                                        onClick={() => openReviewModal(holding.fundId)}
                                    >
                                        <MessageCircle size={14} style={{ marginRight: '0.5rem' }} /> Write Review
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
                            <p style={{ color: 'var(--text-muted)' }}>No investments yet. Start investing to build your portfolio!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Transaction History</h2>
                    {transactions.length > 0 ? (
                        <div className="glass-panel">
                            {transactions.map(txn => (
                                <div key={txn._id} style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4>{txn.fundId?.name}</h4>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                            {new Date(txn.date).toLocaleDateString()} • {txn.units.toFixed(2)} units @ ₹{txn.price.toFixed(2)}
                                        </p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '1rem',
                                            fontSize: '0.75rem',
                                            background: txn.type === 'buy' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                            color: txn.type === 'buy' ? '#10b981' : '#ef4444'
                                        }}>
                                            {txn.type.toUpperCase()}
                                        </span>
                                        <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>₹{txn.amount.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
                            <p style={{ color: 'var(--text-muted)' }}>No transactions yet</p>
                        </div>
                    )}
                </div>
            )}

            {/* Calculator Tab */}
            {activeTab === 'calculator' && (
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Investment Calculator</h2>
                    <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Investment Amount (₹)</label>
                            <input
                                type="number"
                                value={calcAmount}
                                onChange={(e) => setCalcAmount(Number(e.target.value))}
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
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Investment Period (Years)</label>
                            <input
                                type="number"
                                value={calcYears}
                                onChange={(e) => setCalcYears(Number(e.target.value))}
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
                        <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '2rem', borderRadius: '1rem', textAlign: 'center' }}>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Estimated Future Value</p>
                            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)' }}>₹{calculateReturns()}</p>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                                Assuming 12% annual returns
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Buy Fund Modal */}
            {selectedFund && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Invest in {selectedFund.name}</h2>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Current NAV: ₹{selectedFund.nav}</p>
                            <p style={{ color: 'var(--text-muted)' }}>Minimum Investment: ₹{selectedFund.minInvestment}</p>
                        </div>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Investment Amount (₹)</label>
                            <input
                                type="number"
                                value={buyAmount}
                                onChange={(e) => setBuyAmount(e.target.value)}
                                placeholder={`Min ₹${selectedFund.minInvestment}`}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid var(--border)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'var(--text)'
                                }}
                            />
                            {buyAmount && (
                                <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                    You will get {(parseFloat(buyAmount) / selectedFund.nav).toFixed(4)} units
                                </p>
                            )}
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setSelectedFund(null)}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => handleBuyFund(selectedFund._id, selectedFund.nav)}
                                disabled={!buyAmount || buyAmount < selectedFund.minInvestment}
                            >
                                Confirm Purchase
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Review Modal */}
            {showReviewModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2rem', position: 'relative' }}>
                        <button
                            onClick={() => setShowReviewModal(false)}
                            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                        >
                            <X size={24} />
                        </button>
                        <h2 style={{ marginBottom: '1.5rem' }}>Review {reviewData.fundName}</h2>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rating</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        onClick={() => setReviewData({ ...reviewData, rating: star })}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                    >
                                        <Star
                                            size={24}
                                            fill={star <= reviewData.rating ? 'gold' : 'none'}
                                            color={star <= reviewData.rating ? 'gold' : 'var(--text-muted)'}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Comment</label>
                            <textarea
                                value={reviewData.comment}
                                onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                                rows={4}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid var(--border)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'var(--text)',
                                    resize: 'none'
                                }}
                                placeholder="Share your experience with this fund..."
                            />
                        </div>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={handleSubmitReview}
                            disabled={!reviewData.comment}
                        >
                            Submit Review
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EnhancedInvestorDashboard;
