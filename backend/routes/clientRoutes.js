const express = require('express');
const { addClient, getClients, deleteClient } = require('../controllers/clientController');
const router = express.Router();

router.post('/', addClient);
router.get('/', getClients);
router.delete('/:id', deleteClient);

module.exports = router;
