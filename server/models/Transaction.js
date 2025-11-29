import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fundId: { type: mongoose.Schema.Types.ObjectId, ref: 'Fund', required: true },
    type: { type: String, required: true, enum: ['buy', 'sell'] },
    units: { type: Number, required: true },
    price: { type: Number, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

export default mongoose.model('Transaction', transactionSchema);
