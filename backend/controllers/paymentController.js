const Payment = require('../models/Payment');
const MilkEntry = require('../models/MilkEntry');

exports.addPayment = async (req, res) => {
    try {
        const { client, clientId, date, amount, notes } = req.body;
        const payment = new Payment({ client, clientId, date, amount, notes });
        await payment.save();
        res.status(201).json(payment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getMonthlySummary = async (req, res) => {
    try {
        const { clientId, month, year } = req.query; // format month: 01-12
        if (!clientId) return res.status(400).json({ error: "Client ID required" });

        const startDate = `${year}-${month.padStart(2, '0')}-01`;
        const endDate = `${year}-${month.padStart(2, '0')}-31`; // simplified

        const milkEntries = await MilkEntry.find({
            clientId,
            date: { $gte: startDate, $lte: endDate }
        });

        const payments = await Payment.find({
            clientId,
            date: { $gte: startDate, $lte: endDate }
        });

        const totalWeight = milkEntries.reduce((acc, entry) => acc + entry.weight, 0);
        const totalAmount = milkEntries.reduce((acc, entry) => acc + entry.total, 0);
        const totalPaid = payments.reduce((acc, payment) => acc + payment.amount, 0);
        const balance = totalAmount - totalPaid;

        res.json({
            clientId,
            totalWeight,
            totalAmount,
            totalPaid,
            balance
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
