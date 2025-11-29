import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, CircleHelp } from 'lucide-react';

const Help = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "How do I start investing?",
            answer: "To start investing, create an account, complete your profile, and browse our 'Discover Funds' section. You can choose funds based on your risk appetite and goals."
        },
        {
            question: "What is the minimum investment amount?",
            answer: "The minimum investment amount varies by fund, but typically starts as low as ₹500. You can check the specific minimum amount in the fund details."
        },
        {
            question: "How are returns calculated?",
            answer: "Returns are calculated based on the Net Asset Value (NAV) of the fund. We provide an Investment Calculator in your dashboard to help you estimate potential returns."
        },
        {
            question: "Is my money safe?",
            answer: "Yes, we use bank-grade security to protect your data and transactions. However, mutual fund investments are subject to market risks. Please read all scheme-related documents carefully."
        },
        {
            question: "Can I withdraw my money anytime?",
            answer: "Most open-ended funds allow you to withdraw your money at any time. However, some funds (like ELSS) have a lock-in period. Check the fund details for exit load and lock-in information."
        },
        {
            question: "How do I contact support?",
            answer: "You can reach our support team via the 'Contact Us' page, or email us directly at support@smartinvestments.com."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        background: 'rgba(99, 102, 241, 0.1)',
                        width: 'fit-content',
                        margin: '0 auto 1rem',
                        padding: '1rem',
                        borderRadius: '50%'
                    }}>
                        <CircleHelp size={48} color="var(--primary)" />
                    </div>
                    <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How can we help?</h1>
                    <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>
                        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1rem 1rem 1rem 3rem',
                                borderRadius: '2rem',
                                border: '1px solid var(--border)',
                                background: 'rgba(0,0,0,0.2)',
                                color: 'var(--text)',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filteredFaqs.map((faq, index) => (
                        <div key={index} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text)',
                                    fontSize: '1.1rem',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    padding: '1rem 0'
                                }}
                            >
                                {faq.question}
                                {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            {openIndex === index && (
                                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', paddingBottom: '1rem', animation: 'fadeIn 0.3s ease' }}>
                                    {faq.answer}
                                </p>
                            )}
                        </div>
                    ))}
                    {filteredFaqs.length === 0 && (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No results found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Help;
