import express from 'express';
import Review from '../models/Review.js';
import Fund from '../models/Fund.js';

const router = express.Router();

// Get reviews for a fund
router.get('/:fundId', async (req, res) => {
    try {
        const reviews = await Review.find({ fundId: req.params.fundId }).populate('userId', 'username');
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Add review
router.post('/', async (req, res) => {
    try {
        const { userId, fundId, rating, comment } = req.body;

        const review = new Review({ userId, fundId, rating, comment });
        await review.save();

        // Update fund average rating
        const reviews = await Review.find({ fundId });
        const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        await Fund.findByIdAndUpdate(fundId, { rating: avgRating });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
