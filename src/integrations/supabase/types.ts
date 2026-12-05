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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      api_keys: {
        Row: {
          created_at: string
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      grades: {
        Row: {
          course: string
          fingerprint: string
          first_seen_at: string
          grade: string
          id: string
          item: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course: string
          fingerprint: string
          first_seen_at?: string
          grade: string
          id?: string
          item: string
          updated_at?: string
          user_id: string
        }
        Update: {
          course?: string
          fingerprint?: string
          first_seen_at?: string
          grade?: string
          id?: string
          item?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      guc_accounts: {
        Row: {
          created_at: string
          guc_username: string
          last_error: string | null
          last_synced_at: string | null
          password_cipher: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guc_username: string
          last_error?: string | null
          last_synced_at?: string | null
          password_cipher: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          guc_username?: string
          last_error?: string | null
          last_synced_at?: string | null
          password_cipher?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ritual_connections: {
        Row: {
          connected_at: string
          enabled: boolean
          id: string
          last_sent_at: string | null
          last_status: string | null
          secret_cipher: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string
          enabled?: boolean
          id?: string
          last_sent_at?: string | null
          last_status?: string | null
          secret_cipher?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          connected_at?: string
          enabled?: boolean
          id?: string
          last_sent_at?: string | null
          last_status?: string | null
          secret_cipher?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ritual_grade_deliveries: {
        Row: {
          connection_id: string
          course: string
          item: string
          lease_token: string | null
          leased_until: string | null
          sent_at: string | null
          sent_grade: string | null
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          course: string
          item: string
          lease_token?: string | null
          leased_until?: string | null
          sent_at?: string | null
          sent_grade?: string | null
        }
        Update: {
          connection_id?: string
          course?: string
          item?: string
          lease_token?: string | null
          leased_until?: string | null
          sent_at?: string | null
          sent_grade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ritual_grade_deliveries_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "ritual_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_grade_deliveries: {
        Row: {
          course: string
          item: string
          lease_token: string | null
          leased_until: string | null
          sent_at: string | null
          sent_grade: string | null
          webhook_id: string
        }
        ComputedFields: never
        Insert: {
          course: string
          item: string
          lease_token?: string | null
          leased_until?: string | null
          sent_at?: string | null
          sent_grade?: string | null
          webhook_id: string
        }
        Update: {
          course?: string
          item?: string
          lease_token?: string | null
          leased_until?: string | null
          sent_at?: string | null
          sent_grade?: string | null
          webhook_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_grade_deliveries_webhook_id_fkey"
            columns: ["webhook_id"]
            isOneToOne: false
            referencedRelation: "webhooks"
            referencedColumns: ["id"]
          },
        ]
      }
      webhooks: {
        Row: {
          created_at: string
          id: string
          last_called_at: string | null
          last_status: string | null
          signing_secret: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_called_at?: string | null
          last_status?: string | null
          signing_secret: string
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_called_at?: string | null
          last_status?: string | null
          signing_secret?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_grade_notification: {
        Args: {
          p_course: string
          p_grade: string
          p_item: string
          p_token: string
          p_webhook_id: string
        }
        Returns: boolean
      }
      claim_ritual_grade: {
        Args: {
          p_connection_id: string
          p_course: string
          p_grade: string
          p_item: string
          p_token: string
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
