const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    clientId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    whatsapp: { type: String, required: true },
    address: { type: String },
    bank: {
        accNo: { type: String },
        ifsc: { type: String }
    }
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);
