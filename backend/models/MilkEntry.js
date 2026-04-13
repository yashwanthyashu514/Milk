const mongoose = require('mongoose');

const milkEntrySchema = new mongoose.Schema({
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    clientId: { type: String, required: true },
    date: { type: String, required: true }, // Format YYYY-MM-DD
    session: { type: String, enum: ['AM', 'PM'], required: true },
    weight: { type: Number, required: true },
    snf: { type: Number, required: true },
    fat: { type: Number, required: true },
    rate: { type: Number, required: true },
    total: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('MilkEntry', milkEntrySchema);
