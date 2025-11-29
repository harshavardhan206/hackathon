import express from 'express';
import Fund from '../models/Fund.js';

const router = express.Router();

// Get all funds
router.get('/', async (req, res) => {
    try {
        const funds = await Fund.find();
        res.json(funds);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get single fund
router.get('/:id', async (req, res) => {
    try {
        const fund = await Fund.findById(req.params.id);
        if (!fund) return res.status(404).json({ message: 'Fund not found' });
        res.json(fund);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create fund (admin only)
router.post('/', async (req, res) => {
    try {
        const fund = new Fund(req.body);
        await fund.save();
        res.status(201).json(fund);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update fund (admin only)
router.put('/:id', async (req, res) => {
    try {
        const fund = await Fund.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!fund) return res.status(404).json({ message: 'Fund not found' });
        res.json(fund);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete fund (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const fund = await Fund.findByIdAndDelete(req.params.id);
        if (!fund) return res.status(404).json({ message: 'Fund not found' });
        res.json({ message: 'Fund deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
