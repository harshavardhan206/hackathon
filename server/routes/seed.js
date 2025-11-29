import express from 'express';
import Fund from '../models/Fund.js';

const router = express.Router();

// Seed initial funds
router.post('/seed', async (req, res) => {
    try {
        const count = await Fund.countDocuments();
        if (count > 0) {
            return res.json({ message: 'Database already seeded' });
        }

        const sampleFunds = [
            {
                name: 'Blue Chip Growth Fund',
                category: 'Equity',
                risk: 'High',
                returns: 15.2,
                nav: 125.50,
                minInvestment: 500,
                expenseRatio: 1.2,
                aum: 5000000000,
                rating: 4.5,
                description: 'Invests in large-cap companies with strong growth potential'
            },
            {
                name: 'Stable Income Bond Fund',
                category: 'Debt',
                risk: 'Low',
                returns: 6.5,
                nav: 102.30,
                minInvestment: 1000,
                expenseRatio: 0.8,
                aum: 2000000000,
                rating: 4.0,
                description: 'Conservative debt fund focusing on stable returns'
            },
            {
                name: 'Global Tech ETF',
                category: 'Equity',
                risk: 'Very High',
                returns: 22.4,
                nav: 185.75,
                minInvestment: 500,
                expenseRatio: 1.5,
                aum: 8000000000,
                rating: 4.8,
                description: 'High-growth technology sector fund with global exposure'
            },
            {
                name: 'Balanced Hybrid Fund',
                category: 'Hybrid',
                risk: 'Medium',
                returns: 10.8,
                nav: 95.20,
                minInvestment: 500,
                expenseRatio: 1.0,
                aum: 3500000000,
                rating: 4.2,
                description: 'Balanced mix of equity and debt for moderate risk-return'
            },
            {
                name: 'Mid-Cap Opportunities',
                category: 'Equity',
                risk: 'High',
                returns: 18.5,
                nav: 142.60,
                minInvestment: 1000,
                expenseRatio: 1.3,
                aum: 4200000000,
                rating: 4.6,
                description: 'Focuses on mid-cap companies with high growth potential'
            },
            {
                name: 'Government Securities Fund',
                category: 'Debt',
                risk: 'Low',
                returns: 5.8,
                nav: 98.45,
                minInvestment: 500,
                expenseRatio: 0.5,
                aum: 6000000000,
                rating: 3.9,
                description: 'Ultra-safe fund investing in government bonds'
            }
        ];

        await Fund.insertMany(sampleFunds);
        res.json({ message: 'Database seeded successfully', count: sampleFunds.length });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding database', error: error.message });
    }
});

export default router;
