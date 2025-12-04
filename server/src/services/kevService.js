const axios = require('axios');

const KEV_URL = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';

let kevCache = null;
let lastFetchTime = 0;
const CACHE_DURATION = 1000 * 60 * 60 * 24; // 24 hours

const kevService = {
    async getKEVData() {
        const now = Date.now();
        if (kevCache && (now - lastFetchTime < CACHE_DURATION)) {
            return kevCache;
        }

        try {
            const response = await axios.get(KEV_URL);
            kevCache = response.data.vulnerabilities;
            lastFetchTime = now;
            return kevCache;
        } catch (error) {
            console.error('Error fetching KEV catalog:', error.message);
            return kevCache || []; // Return stale cache if available, else empty
        }
    },

    async isExploited(cveId) {
        const vulnerabilities = await this.getKEVData();
        return vulnerabilities.find(v => v.cveID === cveId);
    }
};

module.exports = kevService;
