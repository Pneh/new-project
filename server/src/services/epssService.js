const axios = require('axios');

const EPSS_API_URL = 'https://api.first.org/data/v1/epss';

const epssService = {
    async getScores(cveIds) {
        try {
            // cveIds is an array of strings
            const response = await axios.get(EPSS_API_URL, {
                params: {
                    cve: cveIds.join(',')
                }
            });

            // Response format: { status: "OK", data: [ { cve: "CVE-...", epss: "...", percentile: "..." } ] }
            return response.data.data || [];
        } catch (error) {
            console.error('Error fetching EPSS scores:', error.message);
            return [];
        }
    }
};

module.exports = epssService;
