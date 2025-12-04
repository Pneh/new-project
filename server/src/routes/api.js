const express = require('express');
const router = express.Router();
const aggregator = require('../utils/aggregator');

// GET /api/cves/details?ids=CVE-2024-3094,CVE-2023-23397
router.get('/cves/details', async (req, res) => {
    try {
        const { ids } = req.query;
        if (!ids) {
            return res.status(400).json({ error: 'Missing "ids" query parameter' });
        }
        const cveIds = ids.split(',').map(id => id.trim());
        const data = await aggregator.getCVEsDetails(cveIds);
        res.json(data);
    } catch (error) {
        console.error('Error fetching CVE details:', error);
        res.status(500).json({ error: 'Failed to fetch CVE details' });
    }
});

// GET /api/overview?keyword=Microsoft&days=90
router.get('/overview', async (req, res) => {
    try {
        const { keyword, days } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'Missing "keyword" query parameter' });
        }
        const daysNum = parseInt(days) || 90;
        const data = await aggregator.getThreatOverview(keyword, daysNum);
        res.json(data);
    } catch (error) {
        console.error('Error fetching threat overview:', error);
        res.status(500).json({ error: 'Failed to fetch threat overview' });
    }
});

module.exports = router;
