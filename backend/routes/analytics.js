const express = require('express');
const router = express.Router();
const Sale = require('../models/sale');
const AnalyticsReport = require('../models/analyticsReport');


router.get('/revenue', async (req, res) => {
const { startDate, endDate } = req.query;
if (!startDate || !endDate) return res.status(400).json({ error: 'Dates required' });
try {
const data = await Sale.getRevenue(startDate, endDate);
res.json({
totalRevenue: data.totalRevenue || 0,
avgOrderValue: data.avgOrderValue || 0,
growthRate: 0 // placeholder
});
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
});


router.get('/reports', async (req, res) => {
const reports = await AnalyticsReport.getAll();
res.json(reports);
});


module.exports = router;

