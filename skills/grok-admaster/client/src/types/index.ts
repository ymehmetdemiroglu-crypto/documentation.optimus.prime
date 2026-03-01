export interface Seller {
    id: string;
    user_id: string;
    name: string;
    marketplace: 'US' | 'UK' | 'DE';
    currency: string;
}

export interface DashboardMetrics {
    acos: number;
    roas: number;
    ctr: number;
    cvr: number;
    total_sales: number;
    total_spend: number;
    impressions: number;
    clicks: number;
}

export interface SalesDataPoint {
    date: string;
    sales: number;
    orders: number;
}

export interface AIAction {
    id: string;
    timestamp: string;
    action: string;
    impact: string;
    status: 'success' | 'pending' | 'failed';
}

export interface DashboardData {
    metrics: DashboardMetrics;
    sales_data: SalesDataPoint[];
    ai_actions: AIAction[];
}

export type StrategyType = 'auto_pilot' | 'aggressive' | 'profit_guard';
export type CampaignStatus = 'active' | 'paused' | 'archived';

export interface Campaign {
    id: string;
    name: string;
    status: CampaignStatus;
    strategy: StrategyType;
    budget: number;       // maps to daily_budget in DB
    spend: number;
    sales: number;
    acos: number;
    impressions: number;
    clicks: number;
    orders: number;
}

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}

export interface ChatResponse {
    response: string;
    timestamp: string;
    suggestions?: string[];
}
