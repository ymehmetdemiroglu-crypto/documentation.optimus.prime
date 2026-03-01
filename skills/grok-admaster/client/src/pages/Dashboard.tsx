import { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardApi } from '../api/client';
import { useRealtimeSubscription } from '../hooks/useRealtimeSubscription';
import type { DashboardData } from '../types';

export default function Dashboard() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    const loadDashboard = useCallback(async () => {
        try {
            const dashboardData = await dashboardApi.getDashboard();
            setData(dashboardData);
        } catch (error) {
            console.error('Failed to load dashboard:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    // Real-time: refresh when campaigns change
    useRealtimeSubscription('campaigns', () => {
        loadDashboard();
    });

    // Real-time: refresh when new AI actions appear
    useRealtimeSubscription('ai_actions', () => {
        loadDashboard();
    });

    if (loading || !data) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-cyber-cyan text-xl animate-pulse">Loading War Room...</div>
            </div>
        );
    }

    const { metrics, sales_data, ai_actions } = data;

    return (
        <div className="min-h-screen p-8 space-y-8">
            {/* Header */}
            <div className="border-b border-gray-800 pb-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyber-cyan to-cyber-blue bg-clip-text text-transparent">
                    War Room Dashboard
                </h1>
                <p className="text-gray-400 mt-2">Real-time Amazon advertising intelligence</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="ACOS"
                    value={`${metrics.acos}%`}
                    subtitle="Advertising Cost of Sales"
                    color="cyan"
                    trend={metrics.acos < 25 ? 'good' : 'warning'}
                />
                <MetricCard
                    title="ROAS"
                    value={metrics.roas.toFixed(2)}
                    subtitle="Return on Ad Spend"
                    color="lime"
                    trend="good"
                />
                <MetricCard
                    title="CTR"
                    value={`${metrics.ctr}%`}
                    subtitle="Click-Through Rate"
                    color="blue"
                    trend={metrics.ctr > 0.5 ? 'good' : 'warning'}
                />
                <MetricCard
                    title="CVR"
                    value={`${metrics.cvr}%`}
                    subtitle="Conversion Rate"
                    color="purple"
                    trend={metrics.cvr > 10 ? 'good' : 'warning'}
                />
            </div>

            {/* Sales Chart */}
            <div className="card-glow">
                <h2 className="text-2xl font-semibold text-cyber-cyan mb-6">Sales Velocity (30 Days)</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={sales_data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis
                            dataKey="date"
                            stroke="#666"
                            tick={{ fill: '#999' }}
                        />
                        <YAxis
                            stroke="#666"
                            tick={{ fill: '#999' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1a1a1a',
                                border: '1px solid #00f0ff',
                                borderRadius: '8px'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#00f0ff"
                            strokeWidth={2}
                            dot={{ fill: '#00f0ff', r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* AI Actions Feed */}
            <div className="card">
                <h2 className="text-2xl font-semibold text-cyber-lime mb-6">AI Action Feed</h2>
                <div className="space-y-4">
                    {ai_actions.map((action) => (
                        <div
                            key={action.id}
                            className="flex items-start gap-4 p-4 bg-cyber-darker rounded-lg border border-gray-800 hover:border-cyber-cyan/50 transition-all"
                        >
                            <div className={`w-2 h-2 rounded-full mt-2 ${action.status === 'success' ? 'bg-cyber-lime' :
                                    action.status === 'pending' ? 'bg-yellow-400' :
                                        'bg-cyber-red'
                                } animate-pulse`} />
                            <div className="flex-1">
                                <p className="text-gray-100 font-medium">{action.action}</p>
                                <p className="text-cyber-cyan text-sm mt-1">{action.impact}</p>
                                <p className="text-gray-500 text-xs mt-2">
                                    {new Date(action.timestamp).toLocaleString()}
                                </p>
                            </div>
                            <span className={`badge ${action.status === 'success' ? 'badge-success' :
                                    action.status === 'pending' ? 'badge-warning' :
                                        'badge-danger'
                                }`}>
                                {action.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Performance Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-xl font-semibold text-gray-100 mb-4">Total Performance</h3>
                    <div className="space-y-3">
                        <StatRow label="Total Sales" value={`$${metrics.total_sales.toLocaleString()}`} />
                        <StatRow label="Total Spend" value={`$${metrics.total_spend.toLocaleString()}`} />
                        <StatRow label="Impressions" value={metrics.impressions.toLocaleString()} />
                        <StatRow label="Clicks" value={metrics.clicks.toLocaleString()} />
                    </div>
                </div>

                <div className="card bg-gradient-to-br from-cyber-dark to-cyber-darker border-cyber-blue/30">
                    <h3 className="text-xl font-semibold text-cyber-blue mb-4">AI Insights</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li className="flex items-start gap-2">
                            <span className="text-cyber-cyan mt-1">▸</span>
                            <span>Your ACOS is {metrics.acos < 25 ? 'performing well' : 'above target'}. Consider adjusting bids.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-cyber-cyan mt-1">▸</span>
                            <span>ROAS of {metrics.roas.toFixed(2)}x indicates {metrics.roas > 3 ? 'strong' : 'moderate'} returns.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-cyber-cyan mt-1">▸</span>
                            <span>{ai_actions.filter(a => a.status === 'pending').length} actions pending optimization.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

function MetricCard({
    title,
    value,
    subtitle,
    color,
    trend
}: {
    title: string;
    value: string;
    subtitle: string;
    color: 'cyan' | 'lime' | 'blue' | 'purple';
    trend: 'good' | 'warning' | 'bad';
}) {
    const colorClasses = {
        cyan: 'text-cyber-cyan border-cyber-cyan/30 shadow-neon-cyan',
        lime: 'text-cyber-lime border-cyber-lime/30 shadow-neon-lime',
        blue: 'text-cyber-blue border-cyber-blue/30 shadow-neon-blue',
        purple: 'text-cyber-purple border-cyber-purple/30',
    };

    return (
        <div className={`card border ${colorClasses[color]} hover:scale-105 transition-transform`}>
            <div className="flex items-start justify-between mb-2">
                <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
                <span className={`text-xs ${trend === 'good' ? 'text-cyber-lime' :
                        trend === 'warning' ? 'text-yellow-400' :
                            'text-cyber-red'
                    }`}>
                    {trend === 'good' ? '↑' : trend === 'warning' ? '→' : '↓'}
                </span>
            </div>
            <div className={`text-3xl font-bold ${colorClasses[color].split(' ')[0]} mb-1`}>
                {value}
            </div>
            <p className="text-gray-500 text-xs">{subtitle}</p>
        </div>
    );
}

function StatRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between items-center py-2 border-b border-gray-800">
            <span className="text-gray-400">{label}</span>
            <span className="text-gray-100 font-semibold">{value}</span>
        </div>
    );
}
