import mongoose from 'mongoose';

const fundSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true, enum: ['Equity', 'Debt', 'Hybrid'] },
    risk: { type: String, required: true, enum: ['Low', 'Medium', 'High', 'Very High'] },
    returns: { type: Number, required: true },
    nav: { type: Number, required: true },
    minInvestment: { type: Number, default: 500 },
    expenseRatio: { type: Number, default: 1.5 },
    aum: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Fund', fundSchema);
