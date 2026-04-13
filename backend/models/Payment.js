const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    clientId: { type: String, required: true },
    date: { type: String, required: true }, // Format YYYY-MM-DD
    amount: { type: Number, required: true },
    notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
