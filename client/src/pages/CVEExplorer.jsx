import React, { useState } from 'react';
import axios from 'axios';
import { Search, AlertTriangle, CheckCircle, AlertOctagon, Activity } from 'lucide-react';
import SeverityBadge from '../components/SeverityBadge';
import CVSSGauge from '../components/CVSSGauge';
import ProductCard from '../components/ProductCard';

const CVEExplorer = () => {
    const [input, setInput] = useState('');
    const [cves, setCves] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`http://localhost:5001/api/cves/details`, {
                params: { ids: input }
            });
            setCves(response.data);
        } catch (err) {
            setError('Failed to fetch CVE details. Please check the IDs and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="max-w-2xl mx-auto mb-12 text-center">
                <h2 className="text-3xl font-bold mb-4">CVE Explorer</h2>
                <p className="text-secondary mb-8">Analyze vulnerabilities with real-time data from NVD, EPSS, and CISA KEV.</p>

                <form onSubmit={handleSearch} className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary" size={20} />
                    <input
                        type="text"
                        className="input pl-12 pr-4 py-4 text-lg"
                        placeholder="Enter CVE IDs (e.g., CVE-2024-3094, CVE-2023-23397)"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="absolute right-2 top-2 bottom-2 btn"
                        disabled={loading}
                    >
                        {loading ? 'Analyzing...' : 'Analyze'}
                    </button>
                </form>
                {error && <div className="mt-4 text-red-500">{error}</div>}
            </div>

            <div className="grid gap-8">
                {cves.map((cve, index) => (
                    <div key={index} className="card animate-fade-in">
                        {cve.error ? (
                            <div className="text-red-400">Error: {cve.error} ({cve.cveId})</div>
                        ) : (
                            <>
                                <div className="flex flex-col md:flex-row gap-8">
                                    {/* Left Column: Header & Description */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-4">
                                            <h3 className="text-2xl font-bold text-blue-400">{cve.cveId}</h3>
                                            <SeverityBadge severity={cve.cvss.severity} score={cve.cvss.score} />
                                            {cve.kev.isExploited && (
                                                <span className="badge bg-red-500/20 text-red-500 border-red-500/40 flex items-center gap-1">
                                                    <AlertOctagon size={12} /> Exploited in Wild
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-secondary leading-relaxed mb-6">
                                            {cve.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {cve.weaknesses.map((w, i) => (
                                                <span key={i} className="px-3 py-1 rounded bg-slate-700 text-xs text-slate-300">
                                                    {w}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 rounded bg-slate-800/50 border border-slate-700">
                                                <div className="text-xs text-secondary mb-1">Published</div>
                                                <div className="font-mono">{new Date(cve.published).toLocaleDateString()}</div>
                                            </div>
                                            <div className="p-4 rounded bg-slate-800/50 border border-slate-700">
                                                <div className="text-xs text-secondary mb-1">Vector</div>
                                                <div className="font-mono text-xs break-all">{cve.cvss.vector || 'N/A'}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column: Metrics & Visuals */}
                                    <div className="w-full md:w-80 flex flex-col gap-6">
                                        <div className="flex justify-center">
                                            <CVSSGauge score={cve.cvss.score || 0} />
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="text-secondary">Exploitability</span>
                                                    <span>{cve.cvss.exploitabilityScore || 0}</span>
                                                </div>
                                                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-blue-500"
                                                        style={{ width: `${(cve.cvss.exploitabilityScore / 10) * 100}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="text-secondary">Impact</span>
                                                    <span>{cve.cvss.impactScore || 0}</span>
                                                </div>
                                                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-purple-500"
                                                        style={{ width: `${(cve.cvss.impactScore / 10) * 100}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="p-4 rounded bg-slate-800/50 border border-slate-700">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Activity size={16} className="text-green-400" />
                                                    <span className="font-bold">EPSS Score</span>
                                                </div>
                                                <div className="flex justify-between items-end">
                                                    <div className="text-2xl font-bold text-green-400">
                                                        {(parseFloat(cve.epss.score) * 100).toFixed(2)}%
                                                    </div>
                                                    <div className="text-xs text-secondary">
                                                        {cve.epss.percentile !== 'N/A' ? `Top ${Math.round(100 - parseFloat(cve.epss.percentile) * 100)}%` : ''}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <ProductCard configurations={cve.configurations} />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CVEExplorer;
