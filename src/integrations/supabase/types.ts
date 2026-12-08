export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      apexnet_admin_audit_log: {
        Row: {
          action: string
          admin_telegram_id: string
          created_at: string
          details: NonNullable<Json>
          id: string
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_telegram_id: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          admin_telegram_id?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      apexnet_admin_log: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          detail: string
          id: string
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          detail?: string
          id?: string
          target_id?: string | null
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          detail?: string
          id?: string
          target_id?: string | null
        }
        Relationships: []
      }
      apexnet_admin_meta: {
        Row: {
          bootstrapped_at: string | null
          id: boolean
        }
        ComputedFields: never
        Insert: {
          bootstrapped_at?: string | null
          id?: boolean
        }
        Update: {
          bootstrapped_at?: string | null
          id?: boolean
        }
        Relationships: []
      }
      apexnet_admins: {
        Row: {
          added_by: string
          allowed_sections: NonNullable<Json>
          created_at: string
          last_active_at: string | null
          level: string
          name: string
          panel_open: boolean
          status: string
          telegram_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string
          allowed_sections?: NonNullable<Json>
          created_at?: string
          last_active_at?: string | null
          level?: string
          name?: string
          panel_open?: boolean
          status?: string
          telegram_id: string
          username?: string | null
        }
        Update: {
          added_by?: string
          allowed_sections?: NonNullable<Json>
          created_at?: string
          last_active_at?: string | null
          level?: string
          name?: string
          panel_open?: boolean
          status?: string
          telegram_id?: string
          username?: string | null
        }
        Relationships: []
      }
      apexnet_forced_channels: {
        Row: {
          bot_is_admin: boolean
          chat_id: number
          created_at: string
          enabled: boolean
          id: string
          invite_link: string | null
          is_private: boolean
          title: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          bot_is_admin?: boolean
          chat_id: number
          created_at?: string
          enabled?: boolean
          id?: string
          invite_link?: string | null
          is_private?: boolean
          title?: string
          username?: string | null
        }
        Update: {
          bot_is_admin?: boolean
          chat_id?: number
          created_at?: string
          enabled?: boolean
          id?: string
          invite_link?: string | null
          is_private?: boolean
          title?: string
          username?: string | null
        }
        Relationships: []
      }
      apexnet_forced_settings: {
        Row: {
          enabled: boolean
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: boolean
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      apexnet_forced_stats: {
        Row: {
          day: string
          passed: number
          rejected: number
        }
        ComputedFields: never
        Insert: {
          day: string
          passed?: number
          rejected?: number
        }
        Update: {
          day?: string
          passed?: number
          rejected?: number
        }
        Relationships: []
      }
      apexnet_forced_verified: {
        Row: {
          telegram_id: number
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          telegram_id: number
          verified_at?: string
        }
        Update: {
          telegram_id?: number
          verified_at?: string
        }
        Relationships: []
      }
      apexnet_job_locks: {
        Row: {
          locked_until: string
          name: string
          owner: string
        }
        ComputedFields: never
        Insert: {
          locked_until: string
          name: string
          owner: string
        }
        Update: {
          locked_until?: string
          name?: string
          owner?: string
        }
        Relationships: []
      }
      apexnet_payment_cards: {
        Row: {
          bank: string
          card_number: string
          created_at: string
          enabled: boolean
          id: string
          last_assigned_at: string | null
          owner_name: string
          sort_order: number
          total_received_toman: number
        }
        ComputedFields: never
        Insert: {
          bank?: string
          card_number: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_assigned_at?: string | null
          owner_name?: string
          sort_order?: number
          total_received_toman?: number
        }
        Update: {
          bank?: string
          card_number?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_assigned_at?: string | null
          owner_name?: string
          sort_order?: number
          total_received_toman?: number
        }
        Relationships: []
      }
      apexnet_payment_settings: {
        Row: {
          card_enabled: boolean
          id: boolean
          max_amount_toman: number
          min_amount_toman: number
          pay_window_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_enabled?: boolean
          id?: boolean
          max_amount_toman?: number
          min_amount_toman?: number
          pay_window_minutes?: number
          updated_at?: string
        }
        Update: {
          card_enabled?: boolean
          id?: boolean
          max_amount_toman?: number
          min_amount_toman?: number
          pay_window_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      apexnet_payments: {
        Row: {
          admin_alerts: NonNullable<Json>
          amount_toman: number
          card_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          idempotency_key: string
          method: string | null
          overdue_notified_at: string | null
          provider: string
          provider_reference: string | null
          public_id: string
          receipt_file_id: string | null
          reject_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          stale_alerted_at: string | null
          status: Database["public"]["Enums"]["apexnet_payment_status"]
          tracking_code: string | null
          updated_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          admin_alerts?: NonNullable<Json>
          amount_toman: number
          card_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          idempotency_key?: string
          method?: string | null
          overdue_notified_at?: string | null
          provider?: string
          provider_reference?: string | null
          public_id: string
          receipt_file_id?: string | null
          reject_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          stale_alerted_at?: string | null
          status?: Database["public"]["Enums"]["apexnet_payment_status"]
          tracking_code?: string | null
          updated_at?: string
          user_id: number
        }
        Update: {
          admin_alerts?: NonNullable<Json>
          amount_toman?: number
          card_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          idempotency_key?: string
          method?: string | null
          overdue_notified_at?: string | null
          provider?: string
          provider_reference?: string | null
          public_id?: string
          receipt_file_id?: string | null
          reject_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          stale_alerted_at?: string | null
          status?: Database["public"]["Enums"]["apexnet_payment_status"]
          tracking_code?: string | null
          updated_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_payments_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "apexnet_payment_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apexnet_payments_public_id_fkey"
            columns: ["public_id"]
            isOneToOne: true
            referencedRelation: "apexnet_public_ids"
            referencedColumns: ["public_id"]
          },
          {
            foreignKeyName: "apexnet_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_public_ids: {
        Row: {
          created_at: string
          kind: string
          public_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          kind: string
          public_id: string
        }
        Update: {
          created_at?: string
          kind?: string
          public_id?: string
        }
        Relationships: []
      }
      apexnet_purchase_drafts: {
        Row: {
          discount_amount_toman: number | null
          discount_code: string | null
          discount_code_id: string | null
          duration_days: number | null
          expires_at: string
          idempotency_key: string
          quoted_price_toman: number | null
          server_id: string | null
          service_id: string | null
          step: string
          updated_at: string
          user_id: number
          volume_gb: number | null
          volume_gb_exact: number | null
        }
        ComputedFields: never
        Insert: {
          discount_amount_toman?: number | null
          discount_code?: string | null
          discount_code_id?: string | null
          duration_days?: number | null
          expires_at?: string
          idempotency_key: string
          quoted_price_toman?: number | null
          server_id?: string | null
          service_id?: string | null
          step?: string
          updated_at?: string
          user_id: number
          volume_gb?: number | null
          volume_gb_exact?: number | null
        }
        Update: {
          discount_amount_toman?: number | null
          discount_code?: string | null
          discount_code_id?: string | null
          duration_days?: number | null
          expires_at?: string
          idempotency_key?: string
          quoted_price_toman?: number | null
          server_id?: string | null
          service_id?: string | null
          step?: string
          updated_at?: string
          user_id?: number
          volume_gb?: number | null
          volume_gb_exact?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_purchase_drafts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_referral_settings: {
        Row: {
          enabled: boolean
          id: boolean
          reward_toman: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: boolean
          reward_toman?: number
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          id?: boolean
          reward_toman?: number
          updated_at?: string
        }
        Relationships: []
      }
      apexnet_referrals: {
        Row: {
          created_at: string
          id: string
          referred_user_id: number
          referrer_user_id: number
          reward_amount_toman: number | null
          reward_service_id: string | null
          reward_status: string
          reward_toman: number
          rewarded_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referred_user_id: number
          referrer_user_id: number
          reward_amount_toman?: number | null
          reward_service_id?: string | null
          reward_status?: string
          reward_toman?: number
          rewarded_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referred_user_id?: number
          referrer_user_id?: number
          reward_amount_toman?: number | null
          reward_service_id?: string | null
          reward_status?: string
          reward_toman?: number
          rewarded_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_referrals_referred_user_id_fkey"
            columns: ["referred_user_id"]
            isOneToOne: true
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apexnet_referrals_referrer_user_id_fkey"
            columns: ["referrer_user_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_servers: {
        Row: {
          alert_state: string | null
          alert_state_changed_at: string | null
          created_at: string
          down_notified: boolean
          down_since: string | null
          enabled: boolean
          encrypted_password: string
          fail_count: number
          flag: string
          health_status: string
          id: string
          inbound_id: string
          last_health_check: string | null
          location: string
          name: string
          panel_url: string
          price_per_gb_day_toman: number
          sub_domain: string | null
          sub_health_status: string
          sub_path: string
          sub_port: number | null
          sub_use_tls: boolean
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          alert_state?: string | null
          alert_state_changed_at?: string | null
          created_at?: string
          down_notified?: boolean
          down_since?: string | null
          enabled?: boolean
          encrypted_password: string
          fail_count?: number
          flag?: string
          health_status?: string
          id?: string
          inbound_id: string
          last_health_check?: string | null
          location?: string
          name: string
          panel_url: string
          price_per_gb_day_toman?: number
          sub_domain?: string | null
          sub_health_status?: string
          sub_path?: string
          sub_port?: number | null
          sub_use_tls?: boolean
          updated_at?: string
          username: string
        }
        Update: {
          alert_state?: string | null
          alert_state_changed_at?: string | null
          created_at?: string
          down_notified?: boolean
          down_since?: string | null
          enabled?: boolean
          encrypted_password?: string
          fail_count?: number
          flag?: string
          health_status?: string
          id?: string
          inbound_id?: string
          last_health_check?: string | null
          location?: string
          name?: string
          panel_url?: string
          price_per_gb_day_toman?: number
          sub_domain?: string | null
          sub_health_status?: string
          sub_path?: string
          sub_port?: number | null
          sub_use_tls?: boolean
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      apexnet_service_tag_registry: {
        Row: {
          created_at: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          tag: string
        }
        Update: {
          created_at?: string
          tag?: string
        }
        Relationships: []
      }
      apexnet_services: {
        Row: {
          alert_snoozed_until: string | null
          alerts_muted: boolean
          client_email: string
          client_uuid: string
          config_link: string | null
          created_at: string
          display_name: string | null
          duration_days: number
          expires_at: string
          fail_count: number
          id: string
          is_trial: boolean
          last_alert_at: string | null
          last_checked_at: string | null
          provisioning_error: string | null
          public_id: string
          server_id: string
          service_code: string
          service_tag: string
          status: Database["public"]["Enums"]["apexnet_service_status"]
          sub_id: string | null
          sub_link: string | null
          subscription_link: string | null
          subscription_qr: string | null
          telegram_user_id: string | null
          updated_at: string
          used_bytes: number
          user_id: number
          volume_gb: number
          volume_gb_exact: number | null
          warned_100: boolean
          warned_85: boolean
          warned_exp: boolean
          warned_exp5: boolean
          warned_expired: boolean
        }
        ComputedFields: never
        Insert: {
          alert_snoozed_until?: string | null
          alerts_muted?: boolean
          client_email: string
          client_uuid: string
          config_link?: string | null
          created_at?: string
          display_name?: string | null
          duration_days?: number
          expires_at?: string
          fail_count?: number
          id?: string
          is_trial?: boolean
          last_alert_at?: string | null
          last_checked_at?: string | null
          provisioning_error?: string | null
          public_id: string
          server_id: string
          service_code: string
          service_tag: string
          status?: Database["public"]["Enums"]["apexnet_service_status"]
          sub_id?: string | null
          sub_link?: string | null
          subscription_link?: string | null
          subscription_qr?: string | null
          telegram_user_id?: string | null
          updated_at?: string
          used_bytes?: number
          user_id: number
          volume_gb?: number
          volume_gb_exact?: number | null
          warned_100?: boolean
          warned_85?: boolean
          warned_exp?: boolean
          warned_exp5?: boolean
          warned_expired?: boolean
        }
        Update: {
          alert_snoozed_until?: string | null
          alerts_muted?: boolean
          client_email?: string
          client_uuid?: string
          config_link?: string | null
          created_at?: string
          display_name?: string | null
          duration_days?: number
          expires_at?: string
          fail_count?: number
          id?: string
          is_trial?: boolean
          last_alert_at?: string | null
          last_checked_at?: string | null
          provisioning_error?: string | null
          public_id?: string
          server_id?: string
          service_code?: string
          service_tag?: string
          status?: Database["public"]["Enums"]["apexnet_service_status"]
          sub_id?: string | null
          sub_link?: string | null
          subscription_link?: string | null
          subscription_qr?: string | null
          telegram_user_id?: string | null
          updated_at?: string
          used_bytes?: number
          user_id?: number
          volume_gb?: number
          volume_gb_exact?: number | null
          warned_100?: boolean
          warned_85?: boolean
          warned_exp?: boolean
          warned_exp5?: boolean
          warned_expired?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_services_public_id_fkey"
            columns: ["public_id"]
            isOneToOne: true
            referencedRelation: "apexnet_public_ids"
            referencedColumns: ["public_id"]
          },
          {
            foreignKeyName: "apexnet_services_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "apexnet_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apexnet_services_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_support_settings: {
        Row: {
          enabled: boolean
          id: boolean
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: boolean
          updated_at?: string
          username?: string | null
        }
        Update: {
          enabled?: boolean
          id?: boolean
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      apexnet_support_tickets: {
        Row: {
          assigned_admin: string | null
          created_at: string
          description: string
          id: string
          priority: string
          public_id: string
          service_id: string | null
          status: Database["public"]["Enums"]["apexnet_ticket_status"]
          subject: string
          updated_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          assigned_admin?: string | null
          created_at?: string
          description?: string
          id?: string
          priority?: string
          public_id: string
          service_id?: string | null
          status?: Database["public"]["Enums"]["apexnet_ticket_status"]
          subject?: string
          updated_at?: string
          user_id: number
        }
        Update: {
          assigned_admin?: string | null
          created_at?: string
          description?: string
          id?: string
          priority?: string
          public_id?: string
          service_id?: string | null
          status?: Database["public"]["Enums"]["apexnet_ticket_status"]
          subject?: string
          updated_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_support_tickets_public_id_fkey"
            columns: ["public_id"]
            isOneToOne: true
            referencedRelation: "apexnet_public_ids"
            referencedColumns: ["public_id"]
          },
          {
            foreignKeyName: "apexnet_support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_trial_settings: {
        Row: {
          duration_days: number
          enabled: boolean
          id: boolean
          server_id: string | null
          total_claimed: number
          total_converted_to_purchase: number
          updated_at: string
          volume_gb: number
        }
        ComputedFields: never
        Insert: {
          duration_days?: number
          enabled?: boolean
          id?: boolean
          server_id?: string | null
          total_claimed?: number
          total_converted_to_purchase?: number
          updated_at?: string
          volume_gb?: number
        }
        Update: {
          duration_days?: number
          enabled?: boolean
          id?: boolean
          server_id?: string | null
          total_claimed?: number
          total_converted_to_purchase?: number
          updated_at?: string
          volume_gb?: number
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_trial_settings_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "apexnet_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_users: {
        Row: {
          alert_blocked_at: string | null
          alerts_auto_disabled: boolean
          alerts_enabled: boolean
          balance_toman: number
          chat_state: string | null
          chat_state_expires_at: string | null
          created_at: string
          data_alerts_enabled: boolean
          expiry_notifications: boolean
          first_name: string
          has_used_trial: boolean
          id: number
          language: Database["public"]["Enums"]["apexnet_language"]
          last_name: string | null
          payment_notifications: boolean
          referral_code: string
          referred_by_id: number | null
          service_notifications: boolean
          status: Database["public"]["Enums"]["apexnet_account_status"]
          telegram_id: string
          terms_accepted: boolean
          terms_accepted_at: string | null
          time_alerts_enabled: boolean
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          alert_blocked_at?: string | null
          alerts_auto_disabled?: boolean
          alerts_enabled?: boolean
          balance_toman?: number
          chat_state?: string | null
          chat_state_expires_at?: string | null
          created_at?: string
          data_alerts_enabled?: boolean
          expiry_notifications?: boolean
          first_name?: string
          has_used_trial?: boolean
          id?: number
          language?: Database["public"]["Enums"]["apexnet_language"]
          last_name?: string | null
          payment_notifications?: boolean
          referral_code: string
          referred_by_id?: number | null
          service_notifications?: boolean
          status?: Database["public"]["Enums"]["apexnet_account_status"]
          telegram_id: string
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          time_alerts_enabled?: boolean
          updated_at?: string
          username?: string | null
        }
        Update: {
          alert_blocked_at?: string | null
          alerts_auto_disabled?: boolean
          alerts_enabled?: boolean
          balance_toman?: number
          chat_state?: string | null
          chat_state_expires_at?: string | null
          created_at?: string
          data_alerts_enabled?: boolean
          expiry_notifications?: boolean
          first_name?: string
          has_used_trial?: boolean
          id?: number
          language?: Database["public"]["Enums"]["apexnet_language"]
          last_name?: string | null
          payment_notifications?: boolean
          referral_code?: string
          referred_by_id?: number | null
          service_notifications?: boolean
          status?: Database["public"]["Enums"]["apexnet_account_status"]
          telegram_id?: string
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          time_alerts_enabled?: boolean
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_users_referred_by_id_fkey"
            columns: ["referred_by_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      apexnet_wallet_transactions: {
        Row: {
          amount_toman: number
          balance_after_toman: number
          created_at: string
          description: string
          id: string
          idempotency_key: string
          reference_id: string | null
          type: Database["public"]["Enums"]["apexnet_transaction_type"]
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_toman: number
          balance_after_toman: number
          created_at?: string
          description?: string
          id?: string
          idempotency_key: string
          reference_id?: string | null
          type: Database["public"]["Enums"]["apexnet_transaction_type"]
          user_id: number
        }
        Update: {
          amount_toman?: number
          balance_after_toman?: number
          created_at?: string
          description?: string
          id?: string
          idempotency_key?: string
          reference_id?: string | null
          type?: Database["public"]["Enums"]["apexnet_transaction_type"]
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "apexnet_wallet_transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "apexnet_users"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_code_usages: {
        Row: {
          amount_after_toman: number
          amount_before_toman: number
          amount_discounted_toman: number
          code: string
          created_at: string
          discount_code_id: string | null
          id: string
          order_type: string
          payment_key: string | null
          service_id: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_after_toman: number
          amount_before_toman: number
          amount_discounted_toman: number
          code: string
          created_at?: string
          discount_code_id?: string | null
          id?: string
          order_type: string
          payment_key?: string | null
          service_id?: string | null
          user_id: number
        }
        Update: {
          amount_after_toman?: number
          amount_before_toman?: number
          amount_discounted_toman?: number
          code?: string
          created_at?: string
          discount_code_id?: string | null
          id?: string
          order_type?: string
          payment_key?: string | null
          service_id?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "discount_code_usages_discount_code_id_fkey"
            columns: ["discount_code_id"]
            isOneToOne: false
            referencedRelation: "discount_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_codes: {
        Row: {
          applies_to: string
          code: string
          created_at: string
          discount_type: string
          discount_value: number
          enabled: boolean
          expires_at: string | null
          id: string
          max_discount_toman: number | null
          min_order_toman: number | null
          starts_at: string | null
          updated_at: string
          usage_limit: number | null
          usage_limit_per_user: number
          used_count: number
        }
        ComputedFields: never
        Insert: {
          applies_to?: string
          code: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          enabled?: boolean
          expires_at?: string | null
          id?: string
          max_discount_toman?: number | null
          min_order_toman?: number | null
          starts_at?: string | null
          updated_at?: string
          usage_limit?: number | null
          usage_limit_per_user?: number
          used_count?: number
        }
        Update: {
          applies_to?: string
          code?: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          enabled?: boolean
          expires_at?: string | null
          id?: string
          max_discount_toman?: number | null
          min_order_toman?: number | null
          starts_at?: string | null
          updated_at?: string
          usage_limit?: number | null
          usage_limit_per_user?: number
          used_count?: number
        }
        Relationships: []
      }
      purchase_thank_you_message: {
        Row: {
          id: number
          image_file_id: string | null
          is_enabled: boolean
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          image_file_id?: string | null
          is_enabled?: boolean
          text?: string
          updated_at?: string
        }
        Update: {
          id?: number
          image_file_id?: string | null
          is_enabled?: boolean
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      scheduler_events: {
        Row: {
          created_at: string
          id: string
          kind: string
          text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          text: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          text?: string
        }
        Relationships: []
      }
      scheduler_settings: {
        Row: {
          alert_exp5: boolean
          alert_expired: boolean
          alert_health: boolean
          alert_payments: boolean
          alert_usage100: boolean
          alert_usage85: boolean
          enabled: boolean
          expiry_days: number
          health_fail_count: number
          id: number
          interval_expiry_s: number
          interval_fast_s: number
          interval_payments_s: number
          last_cleanup_at: string | null
          last_run_expiry: string | null
          last_run_fast: string | null
          last_run_payments: string | null
          last_tick_at: string | null
          maintenance_runs: NonNullable<Json>
          payment_overdue_min: number
          payment_repeat_hours: number
          updated_at: string
          usage_percent: number
        }
        ComputedFields: never
        Insert: {
          alert_exp5?: boolean
          alert_expired?: boolean
          alert_health?: boolean
          alert_payments?: boolean
          alert_usage100?: boolean
          alert_usage85?: boolean
          enabled?: boolean
          expiry_days?: number
          health_fail_count?: number
          id?: number
          interval_expiry_s?: number
          interval_fast_s?: number
          interval_payments_s?: number
          last_cleanup_at?: string | null
          last_run_expiry?: string | null
          last_run_fast?: string | null
          last_run_payments?: string | null
          last_tick_at?: string | null
          maintenance_runs?: NonNullable<Json>
          payment_overdue_min?: number
          payment_repeat_hours?: number
          updated_at?: string
          usage_percent?: number
        }
        Update: {
          alert_exp5?: boolean
          alert_expired?: boolean
          alert_health?: boolean
          alert_payments?: boolean
          alert_usage100?: boolean
          alert_usage85?: boolean
          enabled?: boolean
          expiry_days?: number
          health_fail_count?: number
          id?: number
          interval_expiry_s?: number
          interval_fast_s?: number
          interval_payments_s?: number
          last_cleanup_at?: string | null
          last_run_expiry?: string | null
          last_run_fast?: string | null
          last_run_payments?: string | null
          last_tick_at?: string | null
          maintenance_runs?: NonNullable<Json>
          payment_overdue_min?: number
          payment_repeat_hours?: number
          updated_at?: string
          usage_percent?: number
        }
        Relationships: []
      }
      scheduler_stats: {
        Row: {
          failed_runs: number
          hour_bucket: string
          messages_sent: number
          ok_runs: number
        }
        ComputedFields: never
        Insert: {
          failed_runs?: number
          hour_bucket: string
          messages_sent?: number
          ok_runs?: number
        }
        Update: {
          failed_runs?: number
          hour_bucket?: string
          messages_sent?: number
          ok_runs?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apexnet_acquire_job_lock: {
        Args: { p_name: string; p_owner: string; p_seconds?: number }
        Returns: boolean
      }
      apexnet_add_limited_admin: {
        Args: { p_actor: string; p_sections: string[]; p_target: string }
        Returns: Json
      }
      apexnet_admin_adjust_wallet: {
        Args: {
          p_amount: number
          p_description: string
          p_idempotency_key: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_alert_cleanup: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      apexnet_apply_draft_discount: {
        Args: {
          p_amount: number
          p_draft: Omit<
            Database["public"]["Tables"]["apexnet_purchase_drafts"]["Row"],
            Database["public"]["Tables"]["apexnet_purchase_drafts"]["ComputedFields"]
          >
          p_order_type: string
        }
        Returns: Json
      }
      apexnet_approve_card_payment: {
        Args: { p_admin: string; p_payment_id: string }
        Returns: Json
      }
      apexnet_bootstrap_admins: {
        Args: { p_ids: string[] }
        Returns: undefined
      }
      apexnet_check_discount: {
        Args: {
          p_amount: number
          p_code: string
          p_lock?: boolean
          p_order_type: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_claim_referral_reward: {
        Args: { p_referral_id: string; p_referrer_user_id: number }
        Returns: Json
      }
      apexnet_complete_purchase: {
        Args: { p_config_link: string; p_service_id: string; p_user_id: number }
        Returns: Json
      }
      apexnet_complete_renewal: {
        Args: {
          p_duration_days: number
          p_next_expires: string
          p_service_id: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_complete_trial: {
        Args: { p_config_link: string; p_service_id: string; p_user_id: number }
        Returns: Json
      }
      apexnet_create_card_payment: {
        Args: { p_amount: number; p_user_id: number }
        Returns: Json
      }
      apexnet_forced_stat_inc: {
        Args: { p_day: string; p_passed: boolean }
        Returns: undefined
      }
      apexnet_manage_admin: {
        Args: {
          p_action: string
          p_actor: string
          p_level?: string
          p_section?: string
          p_target: string
        }
        Returns: Json
      }
      apexnet_mark_expired_services: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      apexnet_prepare_referral_reward: {
        Args: { p_service_id: string; p_user_id: number }
        Returns: Json
      }
      apexnet_refund_purchase: {
        Args: {
          p_amount: number
          p_reason: string
          p_service_id: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_refund_renewal: {
        Args: {
          p_amount: number
          p_idempotency_key: string
          p_reason: string
          p_service_id: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_refund_trial: {
        Args: { p_reason: string; p_service_id: string; p_user_id: number }
        Returns: Json
      }
      apexnet_release_discount: {
        Args: { p_payment_key: string }
        Returns: undefined
      }
      apexnet_release_job_lock: {
        Args: { p_name: string; p_owner: string }
        Returns: undefined
      }
      apexnet_require_owner: { Args: { p_actor: string }; Returns: undefined }
      apexnet_reserve_purchase: {
        Args: {
          p_client_uuid: string
          p_idempotency_key: string
          p_service_id: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_reserve_renewal: {
        Args: {
          p_idempotency_key: string
          p_panel_expiry_ms: number
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_reserve_trial: {
        Args: {
          p_client_uuid: string
          p_idempotency_key: string
          p_service_id: string
          p_user_id: number
        }
        Returns: Json
      }
      apexnet_reward_referral_on_join: {
        Args: { p_referral_id: string }
        Returns: Json
      }
      apexnet_touch_admin: { Args: { p_id: string }; Returns: undefined }
      apexnet_wallet_move: {
        Args: {
          p_delta: number
          p_desc: string
          p_key: string
          p_ref: string
          p_type: Database["public"]["Enums"]["apexnet_transaction_type"]
          p_user: number
        }
        Returns: number
      }
      generate_public_id: { Args: { p_kind: string }; Returns: string }
      scheduler_stats_add: {
        Args: { p_failed: number; p_ok: number; p_sent: number }
        Returns: undefined
      }
      scheduler_sync_usage: { Args: { p_rows: Json }; Returns: number }
    }
    Enums: {
      apexnet_account_status: "active" | "blocked"
      apexnet_language: "fa" | "en"
      apexnet_payment_status:
        | "pending"
        | "paid"
        | "failed"
        | "expired"
        | "refunded"
        | "pending_receipt"
        | "approved"
        | "rejected"
      apexnet_service_status:
        | "pending"
        | "provisioning"
        | "active"
        | "failed"
        | "cancelled"
        | "expired"
      apexnet_ticket_status:
        | "open"
        | "in_progress"
        | "waiting_user"
        | "resolved"
        | "closed"
      apexnet_transaction_type:
        | "deposit"
        | "service_purchase"
        | "service_renewal"
        | "refund"
        | "adjustment"
        | "referral_reward"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      apexnet_account_status: ["active", "blocked"],
      apexnet_language: ["fa", "en"],
      apexnet_payment_status: [
        "pending",
        "paid",
        "failed",
        "expired",
        "refunded",
        "pending_receipt",
        "approved",
        "rejected",
      ],
      apexnet_service_status: [
        "pending",
        "provisioning",
        "active",
        "failed",
        "cancelled",
        "expired",
      ],
      apexnet_ticket_status: [
        "open",
        "in_progress",
        "waiting_user",
        "resolved",
        "closed",
      ],
      apexnet_transaction_type: [
        "deposit",
        "service_purchase",
        "service_renewal",
        "refund",
        "adjustment",
        "referral_reward",
      ],
    },
  },
} as const
