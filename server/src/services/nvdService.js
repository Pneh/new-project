const axios = require('axios');

const NVD_API_URL = 'https://services.nvd.nist.gov/rest/json/cves/2.0';

// Helper to sleep/delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const nvdService = {
    async getCVE(cveId) {
        try {
            // NVD rate limit: 5 requests in a rolling 30 seconds window without API key.
            // We'll just try to fetch.
            const response = await axios.get(NVD_API_URL, {
                params: { cveId },
                headers: process.env.NVD_API_KEY ? { 'apiKey': process.env.NVD_API_KEY } : {}
            });

            if (response.data.vulnerabilities && response.data.vulnerabilities.length > 0) {
                return response.data.vulnerabilities[0].cve;
            }
            return null;
        } catch (error) {
            console.error(`Error fetching NVD data for ${cveId}:`, error.message);
            return null;
        }
    },

    async searchCVEs(keyword, startDate, endDate) {
        try {
            // Format dates to ISO 8601: YYYY-MM-DDThh:mm:ss.s
            const formatDate = (date) => date.toISOString().split('.')[0];

            const params = {
                keywordSearch: keyword,
                pubStartDate: formatDate(startDate),
                pubEndDate: formatDate(endDate),
            };

            const response = await axios.get(NVD_API_URL, {
                params,
                headers: process.env.NVD_API_KEY ? { 'apiKey': process.env.NVD_API_KEY } : {}
            });

            return response.data.vulnerabilities || [];
        } catch (error) {
            console.error('Error searching NVD:', error.message);
            return [];
        }
    }
};

module.exports = nvdService;
