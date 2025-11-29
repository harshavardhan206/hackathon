import express from 'express';
import Portfolio from '../models/Portfolio.js';
import Transaction from '../models/Transaction.js';
import Fund from '../models/Fund.js';

const router = express.Router();

// Get user portfolio
router.get('/:userId', async (req, res) => {
    try {
        const portfolio = await Portfolio.find({ userId: req.params.userId }).populate('fundId');
        res.json(portfolio);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Buy fund
router.post('/buy', async (req, res) => {
    try {
        const { userId, fundId, units, price } = req.body;
        const amount = units * price;

        // Check if user already owns this fund
        let portfolio = await Portfolio.findOne({ userId, fundId });

        if (portfolio) {
            // Update existing position
            const totalUnits = portfolio.units + units;
            const totalAmount = portfolio.investedAmount + amount;
            portfolio.units = totalUnits;
            portfolio.avgPrice = totalAmount / totalUnits;
            portfolio.investedAmount = totalAmount;
            await portfolio.save();
        } else {
            // Create new position
            portfolio = new Portfolio({
                userId,
                fundId,
                units,
                avgPrice: price,
                investedAmount: amount
            });
            await portfolio.save();
        }

        // Record transaction
        const transaction = new Transaction({
            userId,
            fundId,
            type: 'buy',
            units,
            price,
            amount
        });
        await transaction.save();

        res.status(201).json({ portfolio, transaction });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Sell fund
router.post('/sell', async (req, res) => {
    try {
        const { userId, fundId, units, price } = req.body;
        const amount = units * price;

        const portfolio = await Portfolio.findOne({ userId, fundId });
        if (!portfolio) {
            return res.status(404).json({ message: 'Fund not found in portfolio' });
        }

        if (portfolio.units < units) {
            return res.status(400).json({ message: 'Insufficient units' });
        }

        // Update portfolio
        portfolio.units -= units;
        portfolio.investedAmount -= (portfolio.avgPrice * units);

        if (portfolio.units === 0) {
            await Portfolio.findByIdAndDelete(portfolio._id);
        } else {
            await portfolio.save();
        }

        // Record transaction
        const transaction = new Transaction({
            userId,
            fundId,
            type: 'sell',
            units,
            price,
            amount
        });
        await transaction.save();

        res.json({ portfolio, transaction });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
