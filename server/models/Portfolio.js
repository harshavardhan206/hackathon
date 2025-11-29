import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fundId: { type: mongoose.Schema.Types.ObjectId, ref: 'Fund', required: true },
    units: { type: Number, required: true },
    avgPrice: { type: Number, required: true },
    investedAmount: { type: Number, required: true },
    purchaseDate: { type: Date, default: Date.now }
});

export default mongoose.model('Portfolio', portfolioSchema);
