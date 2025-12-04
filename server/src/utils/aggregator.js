const nvdService = require('../services/nvdService');
const epssService = require('../services/epssService');
const kevService = require('../services/kevService');

const aggregator = {
    async getCVEsDetails(cveIds) {
        // 1. Fetch NVD data (parallel)
        // Note: Be mindful of rate limits. For a small number of IDs, Promise.all is okay.
        // If many, we might need to throttle.
        const nvdPromises = cveIds.map(id => nvdService.getCVE(id));
        const nvdResults = await Promise.all(nvdPromises);

        // 2. Fetch EPSS data (batch)
        const epssResults = await epssService.getScores(cveIds);
        const epssMap = new Map(epssResults.map(e => [e.cve, e]));

        // 3. Fetch KEV data (cached)
        const kevData = await kevService.getKEVData();
        const kevMap = new Map(kevData.map(k => [k.cveID, k]));

        // 4. Merge
        return cveIds.map((id, index) => {
            const nvd = nvdResults[index];
            const epss = epssMap.get(id);
            const kev = kevMap.get(id);

            if (!nvd) return { cveId: id, error: 'Not found in NVD' };

            // Extract useful NVD fields
            const metrics = nvd.metrics || {};
            // CVSS V3.1 preferred, then V3.0, then V2
            const cvssMetric = metrics.cvssMetricV31?.[0] || metrics.cvssMetricV30?.[0] || metrics.cvssMetricV2?.[0];
            const cvssData = cvssMetric?.cvssData || {};

            return {
                cveId: id,
                description: nvd.descriptions?.find(d => d.lang === 'en')?.value || 'No description',
                published: nvd.published,
                lastModified: nvd.lastModified,
                cvss: {
                    score: cvssData.baseScore,
                    severity: cvssData.baseSeverity || cvssMetric?.baseSeverity,
                    vector: cvssData.vectorString,
                    exploitabilityScore: cvssMetric?.exploitabilityScore,
                    impactScore: cvssMetric?.impactScore
                },
                epss: {
                    score: epss?.epss || 'N/A',
                    percentile: epss?.percentile || 'N/A'
                },
                kev: {
                    isExploited: !!kev,
                    dateAdded: kev?.dateAdded,
                    vendorProject: kev?.vendorProject,
                    product: kev?.product,
                    requiredAction: kev?.requiredAction
                },
                weaknesses: nvd.weaknesses?.map(w => w.description[0].value) || [],
                configurations: nvd.configurations // Raw CPE data, can be processed further if needed
            };
        });
    },

    async getThreatOverview(keyword, days) {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - days);

        // 1. Search NVD
        const nvdVulnerabilities = await nvdService.searchCVEs(keyword, startDate, endDate);
        const cveIds = nvdVulnerabilities.map(v => v.cve.id);

        if (cveIds.length === 0) {
            return {
                total: 0,
                top10Cvss: [],
                top10Epss: [],
                averages: { cvss: 0, epss: 0 },
                distribution: {},
                trend: []
            };
        }

        // 2. Batch EPSS (chunking might be needed if > 100, but let's assume < 100 for now or API handles it)
        // FIRST API limit is likely higher than NVD.
        const epssResults = await epssService.getScores(cveIds);
        const epssMap = new Map(epssResults.map(e => [e.cve, e]));

        // 3. KEV
        const kevData = await kevService.getKEVData();
        const kevSet = new Set(kevData.map(k => k.cveID));

        // 4. Process & Aggregate
        let totalCvss = 0;
        let totalEpss = 0;
        let cvssCount = 0;
        let epssCount = 0;
        let kevCount = 0;
        const distribution = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0, NONE: 0 };
        const cweCounts = {};

        const enriched = nvdVulnerabilities.map(item => {
            const v = item.cve;
            const id = v.id;
            const epss = epssMap.get(id);
            const isKev = kevSet.has(id);
            if (isKev) kevCount++;

            const metrics = v.metrics || {};
            const cvssMetric = metrics.cvssMetricV31?.[0] || metrics.cvssMetricV30?.[0] || metrics.cvssMetricV2?.[0];
            const score = cvssMetric?.cvssData?.baseScore || 0;
            let severity = (cvssMetric?.cvssData?.baseSeverity || cvssMetric?.baseSeverity || 'NONE').toUpperCase();

            if (score > 0) {
                totalCvss += score;
                cvssCount++;
                distribution[severity] = (distribution[severity] || 0) + 1;
            }

            const epssScore = parseFloat(epss?.epss || 0);
            if (epssScore > 0) {
                totalEpss += epssScore;
                epssCount++;
            }

            // CWE
            v.weaknesses?.forEach(w => {
                const cwe = w.description[0].value;
                cweCounts[cwe] = (cweCounts[cwe] || 0) + 1;
            });

            return {
                id,
                score,
                epss: epssScore,
                published: v.published
            };
        });

        // Sorts
        const top10Cvss = [...enriched].sort((a, b) => b.score - a.score).slice(0, 10);
        const top10Epss = [...enriched].sort((a, b) => b.epss - a.epss).slice(0, 10);

        // Most common CWE
        const sortedCwes = Object.entries(cweCounts).sort((a, b) => b[1] - a[1]);
        const mostCommonCwe = sortedCwes.length > 0 ? sortedCwes[0][0] : 'N/A';

        // Trend (Monthly)
        const trendMap = {};
        enriched.forEach(e => {
            const month = e.published.substring(0, 7); // YYYY-MM
            if (!trendMap[month]) trendMap[month] = { count: 0, totalScore: 0 };
            trendMap[month].count++;
            trendMap[month].totalScore += e.score;
        });
        const trend = Object.entries(trendMap).map(([month, data]) => ({
            month,
            count: data.count,
            avgScore: data.count ? (data.totalScore / data.count).toFixed(2) : 0
        })).sort((a, b) => a.month.localeCompare(b.month));

        return {
            total: enriched.length,
            kevCount,
            top10Cvss,
            top10Epss,
            averages: {
                cvss: cvssCount ? (totalCvss / cvssCount).toFixed(2) : 0,
                epss: epssCount ? (totalEpss / epssCount).toFixed(4) : 0
            },
            distribution,
            mostCommonCwe,
            trend
        };
    }
};

module.exports = aggregator;
