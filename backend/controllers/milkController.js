const MilkEntry = require('../models/MilkEntry');

// Add Milk Entry
exports.addMilkEntry = async (req, res) => {
    try {
        const { client, clientId, date, session, weight, snf, fat, rate, total } = req.body;
        
        const newEntry = new MilkEntry({
            client,
            clientId,
            date,
            session,
            weight,
            snf,
            fat,
            rate,
            total
        });

        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Entries by Client and Date range
exports.getEntries = async (req, res) => {
    try {
        const { clientId, fromDate, toDate } = req.query;
        let query = {};
        
        if (clientId) query.clientId = clientId;
        if (fromDate && toDate) {
            query.date = { $gte: fromDate, $lte: toDate };
        }

        const entries = await MilkEntry.find(query).sort({ date: 1, session: 1 }).populate('client');
        res.json(entries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
