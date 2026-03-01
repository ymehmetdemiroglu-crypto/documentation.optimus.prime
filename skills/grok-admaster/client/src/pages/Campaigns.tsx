import { useState, useEffect } from 'react';
import { campaignApi } from '../api/client';
import { useRealtimeSubscription } from '../hooks/useRealtimeSubscription';
import type { Campaign, StrategyType } from '../types';

export default function Campaigns() {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCampaigns();
    }, []);

    const loadCampaigns = async () => {
        try {
            const data = await campaignApi.getCampaigns();
            setCampaigns(data);
        } catch (error) {
            console.error('Failed to load campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    // Real-time: refresh when campaigns change
    useRealtimeSubscription('campaigns', () => {
        loadCampaigns();
    });

    const handleStrategyChange = async (campaignId: string, strategy: StrategyType) => {
        try {
            const updated = await campaignApi.updateStrategy(campaignId, strategy);
            setCampaigns(campaigns.map(c => c.id === campaignId ? updated : c));
        } catch (error) {
            console.error('Failed to update strategy:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-cyber-cyan text-xl animate-pulse">Loading Campaigns...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8 space-y-8">
            {/* Header */}
            <div className="border-b border-gray-800 pb-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyber-lime to-cyber-cyan bg-clip-text text-transparent">
                    Campaign Manager
                </h1>
                <p className="text-gray-400 mt-2">AI-powered campaign optimization</p>
            </div>

            {/* Campaigns Grid */}
            <div className="space-y-4">
                {campaigns.map((campaign) => (
                    <CampaignCard
                        key={campaign.id}
                        campaign={campaign}
                        onStrategyChange={handleStrategyChange}
                    />
                ))}
            </div>
        </div>
    );
}

function CampaignCard({
    campaign,
    onStrategyChange
}: {
    campaign: Campaign;
    onStrategyChange: (id: string, strategy: StrategyType) => void;
}) {
    const strategies: { value: StrategyType; label: string; color: string }[] = [
        { value: 'auto_pilot', label: 'Auto Pilot', color: 'bg-cyber-blue' },
        { value: 'aggressive', label: 'Aggressive', color: 'bg-cyber-red' },
        { value: 'profit_guard', label: 'Profit Guard', color: 'bg-cyber-lime' },
    ];

    const budgetUsed = (campaign.spend / campaign.budget) * 100;

    return (
        <div className="card-glow hover:scale-[1.02] transition-transform">
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Campaign Info */}
                <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-100">{campaign.name}</h3>
                            <div className="flex items-center gap-3 mt-2">
                                <span className={`badge ${campaign.status === 'active' ? 'badge-success' :
                                        campaign.status === 'paused' ? 'badge-warning' :
                                            'badge-danger'
                                    }`}>
                                    {campaign.status}
                                </span>
                                <span className="text-gray-500 text-sm">ID: {campaign.id.slice(0, 8)}...</span>
                            </div>
                        </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <Metric label="ACOS" value={`${campaign.acos}%`} color="cyan" />
                        <Metric label="Sales" value={`$${campaign.sales.toFixed(2)}`} color="lime" />
                        <Metric label="Spend" value={`$${campaign.spend.toFixed(2)}`} color="blue" />
                        <Metric label="Orders" value={campaign.orders.toString()} color="purple" />
                    </div>

                    {/* Budget Bar */}
                    <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-400">Budget Usage</span>
                            <span className="text-gray-300">{budgetUsed.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-cyber-darker rounded-full h-2 overflow-hidden">
                            <div
                                className={`h-full transition-all ${budgetUsed > 90 ? 'bg-cyber-red' :
                                        budgetUsed > 70 ? 'bg-yellow-400' :
                                            'bg-cyber-lime'
                                    }`}
                                style={{ width: `${Math.min(budgetUsed, 100)}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>${campaign.spend.toFixed(2)}</span>
                            <span>${campaign.budget.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Performance Stats */}
                    <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                            <span className="text-gray-400">Impressions</span>
                            <p className="text-gray-100 font-semibold">{campaign.impressions.toLocaleString()}</p>
                        </div>
                        <div>
                            <span className="text-gray-400">Clicks</span>
                            <p className="text-gray-100 font-semibold">{campaign.clicks.toLocaleString()}</p>
                        </div>
                        <div>
                            <span className="text-gray-400">CTR</span>
                            <p className="text-gray-100 font-semibold">
                                {((campaign.clicks / campaign.impressions) * 100).toFixed(2)}%
                            </p>
                        </div>
                    </div>
                </div>

                {/* Strategy Selector */}
                <div className="lg:w-64 border-t lg:border-t-0 lg:border-l border-gray-800 pt-6 lg:pt-0 lg:pl-6">
                    <h4 className="text-sm font-semibold text-gray-400 mb-4">AI STRATEGY</h4>
                    <div className="space-y-3">
                        {strategies.map((strategy) => (
                            <button
                                key={strategy.value}
                                onClick={() => onStrategyChange(campaign.id, strategy.value)}
                                className={`w-full p-3 rounded-lg border-2 transition-all ${campaign.strategy === strategy.value
                                        ? `${strategy.color} text-cyber-black border-transparent shadow-lg`
                                        : 'bg-cyber-darker text-gray-300 border-gray-700 hover:border-gray-600'
                                    }`}
                            >
                                <div className="font-semibold">{strategy.label}</div>
                                <div className="text-xs mt-1 opacity-80">
                                    {strategy.value === 'auto_pilot' && 'Balanced optimization'}
                                    {strategy.value === 'aggressive' && 'Maximum visibility'}
                                    {strategy.value === 'profit_guard' && 'Cost efficiency'}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Metric({
    label,
    value,
    color
}: {
    label: string;
    value: string;
    color: 'cyan' | 'lime' | 'blue' | 'purple';
}) {
    const colorClasses = {
        cyan: 'text-cyber-cyan',
        lime: 'text-cyber-lime',
        blue: 'text-cyber-blue',
        purple: 'text-cyber-purple',
    };

    return (
        <div>
            <div className="text-gray-400 text-xs mb-1">{label}</div>
            <div className={`text-lg font-bold ${colorClasses[color]}`}>{value}</div>
        </div>
    );
}
