import { supabase } from '../lib/supabase';
import type { DashboardData, DashboardMetrics, SalesDataPoint, AIAction, Campaign, StrategyType, ChatResponse } from '../types';

export const dashboardApi = {
    getDashboard: async (): Promise<DashboardData> => {
        // Get all campaigns for aggregate metrics
        const { data: campaigns, error: campError } = await supabase
            .from('campaigns')
            .select('*');

        if (campError) throw campError;

        const allCampaigns = campaigns || [];

        // Compute aggregate metrics
        const totalSales = allCampaigns.reduce((sum, c) => sum + Number(c.sales), 0);
        const totalSpend = allCampaigns.reduce((sum, c) => sum + Number(c.spend), 0);
        const totalImpressions = allCampaigns.reduce((sum, c) => sum + c.impressions, 0);
        const totalClicks = allCampaigns.reduce((sum, c) => sum + c.clicks, 0);
        const totalOrders = allCampaigns.reduce((sum, c) => sum + c.orders, 0);

        const metrics: DashboardMetrics = {
            acos: totalSales > 0 ? Number(((totalSpend / totalSales) * 100).toFixed(2)) : 0,
            roas: totalSpend > 0 ? Number((totalSales / totalSpend).toFixed(2)) : 0,
            ctr: totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0,
            cvr: totalClicks > 0 ? Number(((totalOrders / totalClicks) * 100).toFixed(2)) : 0,
            total_sales: totalSales,
            total_spend: totalSpend,
            impressions: totalImpressions,
            clicks: totalClicks,
        };

        // Get 30 days of performance data for chart
        const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000).toISOString();
        const { data: perfData } = await supabase
            .from('performance_metrics')
            .select('recorded_at, ad_sales, organic_sales')
            .gte('recorded_at', thirtyDaysAgo)
            .order('recorded_at');

        // Aggregate performance data by date
        const salesByDate = new Map<string, { sales: number; count: number }>();
        for (const row of perfData || []) {
            const date = new Date(row.recorded_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const existing = salesByDate.get(date) || { sales: 0, count: 0 };
            existing.sales += Number(row.ad_sales) + Number(row.organic_sales);
            existing.count += 1;
            salesByDate.set(date, existing);
        }

        const sales_data: SalesDataPoint[] = Array.from(salesByDate.entries()).map(([date, { sales, count }]) => ({
            date,
            sales: Number(sales.toFixed(2)),
            orders: count,
        }));

        // Get recent AI actions
        const { data: actionsData } = await supabase
            .from('ai_actions')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(10);

        const ai_actions: AIAction[] = (actionsData || []).map(a => ({
            id: a.id,
            timestamp: a.created_at || new Date().toISOString(),
            action: a.action,
            impact: a.impact,
            status: a.status as AIAction['status'],
        }));

        return { metrics, sales_data, ai_actions };
    },
};

export const campaignApi = {
    getCampaigns: async (): Promise<Campaign[]> => {
        const { data, error } = await supabase
            .from('campaigns')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(mapCampaignRow);
    },

    getCampaign: async (id: string): Promise<Campaign> => {
        const { data, error } = await supabase
            .from('campaigns')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return mapCampaignRow(data);
    },

    updateStrategy: async (id: string, strategy: StrategyType): Promise<Campaign> => {
        const { data, error } = await supabase
            .from('campaigns')
            .update({ strategy, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return mapCampaignRow(data);
    },
};

export const chatApi = {
    sendMessage: async (message: string): Promise<ChatResponse> => {
        // Get seller_id for saving messages
        const { data: seller } = await supabase
            .from('sellers')
            .select('id')
            .single();

        if (seller) {
            // Save user message
            await supabase.from('chat_messages').insert({
                sender: 'user',
                content: message,
                seller_id: seller.id,
            });
        }

        // Try edge function (will fail gracefully if not deployed)
        try {
            const { data, error } = await supabase.functions.invoke('chat', {
                body: { message },
            });
            if (error) throw error;

            // Save assistant response
            if (seller) {
                await supabase.from('chat_messages').insert({
                    sender: 'grok',
                    content: (data as ChatResponse).response,
                    seller_id: seller.id,
                });
            }

            return data as ChatResponse;
        } catch {
            // Fallback placeholder response
            const fallback: ChatResponse = {
                response: "I'm Grok, your AI advertising assistant. The AI engine is being configured. Your message has been saved and I'll be fully operational soon! In the meantime, check out your campaign metrics in the War Room.",
                timestamp: new Date().toISOString(),
                suggestions: [
                    'View campaign performance',
                    'Check ACOS trends',
                    'Optimize budget allocation',
                ],
            };

            if (seller) {
                await supabase.from('chat_messages').insert({
                    sender: 'grok',
                    content: fallback.response,
                    seller_id: seller.id,
                });
            }

            return fallback;
        }
    },
};

function mapCampaignRow(row: any): Campaign {
    return {
        id: row.id,
        name: row.name,
        status: row.status,
        strategy: row.strategy,
        budget: Number(row.daily_budget),
        spend: Number(row.spend),
        sales: Number(row.sales),
        acos: Number(row.acos),
        impressions: row.impressions,
        clicks: row.clicks,
        orders: row.orders,
    };
}
