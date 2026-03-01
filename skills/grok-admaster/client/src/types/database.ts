export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      ai_actions: {
        Row: {
          action: string
          campaign_id: string
          created_at: string | null
          id: string
          impact: string
          status: string
        }
        Insert: {
          action: string
          campaign_id: string
          created_at?: string | null
          id?: string
          impact: string
          status?: string
        }
        Update: {
          action?: string
          campaign_id?: string
          created_at?: string | null
          id?: string
          impact?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_actions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          acos: number
          clicks: number
          created_at: string | null
          daily_budget: number
          id: string
          impressions: number
          name: string
          orders: number
          sales: number
          seller_id: string
          spend: number
          status: string
          strategy: string
          updated_at: string | null
        }
        Insert: {
          acos?: number
          clicks?: number
          created_at?: string | null
          daily_budget?: number
          id?: string
          impressions?: number
          name: string
          orders?: number
          sales?: number
          seller_id: string
          spend?: number
          status?: string
          strategy?: string
          updated_at?: string | null
        }
        Update: {
          acos?: number
          clicks?: number
          created_at?: string | null
          daily_budget?: number
          id?: string
          impressions?: number
          name?: string
          orders?: number
          sales?: number
          seller_id?: string
          spend?: number
          status?: string
          strategy?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "sellers"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          action_suggestion: Json | null
          content: string
          created_at: string | null
          id: string
          seller_id: string
          sender: string
        }
        Insert: {
          action_suggestion?: Json | null
          content: string
          created_at?: string | null
          id?: string
          seller_id: string
          sender?: string
        }
        Update: {
          action_suggestion?: Json | null
          content?: string
          created_at?: string | null
          id?: string
          seller_id?: string
          sender?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "sellers"
            referencedColumns: ["id"]
          },
        ]
      }
      performance_metrics: {
        Row: {
          ad_sales: number
          campaign_id: string
          id: string
          impressions: number
          organic_sales: number
          recorded_at: string
          spend: number
        }
        Insert: {
          ad_sales?: number
          campaign_id: string
          id?: string
          impressions?: number
          organic_sales?: number
          recorded_at?: string
          spend?: number
        }
        Update: {
          ad_sales?: number
          campaign_id?: string
          id?: string
          impressions?: number
          organic_sales?: number
          recorded_at?: string
          spend?: number
        }
        Relationships: [
          {
            foreignKeyName: "performance_metrics_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          asin: string
          created_at: string | null
          id: string
          image_url: string | null
          inventory_level: number
          price: number
          seller_id: string
          title: string
        }
        Insert: {
          asin: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          inventory_level?: number
          price: number
          seller_id: string
          title: string
        }
        Update: {
          asin?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          inventory_level?: number
          price?: number
          seller_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "sellers"
            referencedColumns: ["id"]
          },
        ]
      }
      sellers: {
        Row: {
          created_at: string | null
          currency: string
          id: string
          marketplace: string
          name: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          currency?: string
          id?: string
          marketplace?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          currency?: string
          id?: string
          marketplace?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_my_seller_id: { Args: never; Returns: string }
      seed_demo_data: { Args: { p_seller_id: string }; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
