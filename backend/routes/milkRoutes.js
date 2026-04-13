const express = require('express');
const { addMilkEntry, getEntries } = require('../controllers/milkController');
const router = express.Router();

router.post('/', addMilkEntry);
router.get('/', getEntries);

module.exports = router;
