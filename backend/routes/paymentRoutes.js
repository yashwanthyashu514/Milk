const express = require('express');
const { addPayment, getMonthlySummary } = require('../controllers/paymentController');
const router = express.Router();

router.post('/', addPayment);
router.get('/summary', getMonthlySummary);

module.exports = router;
