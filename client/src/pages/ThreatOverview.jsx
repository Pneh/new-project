import React, { useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Search, Calendar, AlertTriangle, Zap, Target, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="card">
        <div className="flex items-start justify-between mb-2">
            <div className="text-secondary text-sm font-medium">{title}</div>
            <Icon size={20} style={{ color }} />
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <div className="text-xs text-secondary">{subtext}</div>
    </div>
);

const ThreatOverview = () => {
    const [keyword, setKeyword] = useState('');
    const [period, setPeriod] = useState('90');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!keyword.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`http://localhost:5001/api/overview`, {
                params: { keyword, days: period }
            });
            setData(response.data);
        } catch (err) {
            setError('Failed to fetch threat overview. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#94a3b8'];

    return (
        <div className="container">
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-6">Threat Intelligence Dashboard</h2>

                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" size={18} />
                        <input
                            type="text"
                            className="input pl-10"
                            placeholder="Vendor or Product (e.g., Microsoft, Oracle, Linux)"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>
                    <div className="relative w-full md:w-48">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" size={18} />
                        <select
                            className="input pl-10 appearance-none cursor-pointer"
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                        >
                            <option value="30">Last 30 Days</option>
                            <option value="90">Last 3 Months</option>
                            <option value="180">Last 6 Months</option>
                            <option value="365">Last Year</option>
                        </select>
                    </div>
                    <button type="submit" className="btn" disabled={loading}>
                        {loading ? 'Generating...' : 'Generate Report'}
                    </button>
                </form>
                {error && <div className="mt-4 text-red-500">{error}</div>}
            </div>

            {data && (
                <div className="animate-fade-in space-y-8">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatCard
                            title="Total Vulnerabilities"
                            value={data.total}
                            subtext="In selected period"
                            icon={Target}
                            color="#3b82f6"
                        />
                        <StatCard
                            title="Avg CVSS Severity"
                            value={data.averages.cvss}
                            subtext="Base Score"
                            icon={AlertTriangle}
                            color="#f97316"
                        />
                        <StatCard
                            title="Exploited in Wild"
                            value={data.kevCount}
                            subtext="CISA KEV Catalog"
                            icon={Zap}
                            color="#ef4444"
                        />
                        <StatCard
                            title="Avg EPSS Probability"
                            value={`${(data.averages.epss * 100).toFixed(2)}%`}
                            subtext="Exploitation Likelihood"
                            icon={TrendingUp}
                            color="#22c55e"
                        />
                    </div>

                    {/* Charts Row 1 */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="card h-96">
                            <h3 className="text-lg font-bold mb-6">Severity Distribution</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={Object.entries(data.distribution).map(([name, value]) => ({ name, value }))}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {Object.entries(data.distribution).map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="card h-96">
                            <h3 className="text-lg font-bold mb-6">Vulnerability Trend</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data.trend}>
                                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Lists Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="card">
                            <h3 className="text-lg font-bold mb-4 text-red-400">Top 10 Critical (CVSS)</h3>
                            <div className="space-y-3">
                                {data.top10Cvss.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-slate-700/50">
                                        <div className="font-mono text-sm">{item.id}</div>
                                        <div className="font-bold text-red-400">{item.score}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card">
                            <h3 className="text-lg font-bold mb-4 text-green-400">Top 10 Likely to be Exploited (EPSS)</h3>
                            <div className="space-y-3">
                                {data.top10Epss.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-slate-700/50">
                                        <div className="font-mono text-sm">{item.id}</div>
                                        <div className="font-bold text-green-400">{(item.epss * 100).toFixed(2)}%</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThreatOverview;
