const Client = require('../models/Client');

// Get all clients
exports.getClients = async (req, res) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 });
        res.json(clients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add Client
exports.addClient = async (req, res) => {
    try {
        const { name, phone, whatsapp, address, bank } = req.body;

        // Auto-generate Client ID (TD001)
        const lastClient = await Client.findOne().sort({ createdAt: -1 });
        let newId = 'TD001';
        if (lastClient && lastClient.clientId) {
            const lastNum = parseInt(lastClient.clientId.replace('TD', ''));
            const nextNum = lastNum + 1;
            newId = `TD${nextNum.toString().padStart(3, '0')}`;
        }

        const newClient = new Client({
            clientId: newId,
            name,
            phone,
            whatsapp,
            address,
            bank
        });

        await newClient.save();
        res.status(201).json(newClient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete Client
exports.deleteClient = async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.json({ message: "Client deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
