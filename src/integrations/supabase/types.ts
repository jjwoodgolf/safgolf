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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      app_private_config: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          metadata: Json | null
          name: string
          phone: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          metadata?: Json | null
          name: string
          phone?: string | null
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          metadata?: Json | null
          name?: string
          phone?: string | null
          subject?: string
        }
        Relationships: []
      }
      donation_receipts: {
        Row: {
          amount_cents: number
          attempts: number
          claimed_at: string | null
          created_at: string
          currency: string
          donation_id: string | null
          donor_email: string
          donor_name: string | null
          id: string
          kind: string
          last_error: string | null
          next_attempt_at: string | null
          paid_at: string
          provider_message_id: string | null
          receipt_number: string
          review_reason: string | null
          sent_at: string | null
          status: string
          stripe_event_id: string | null
          stripe_object_id: string
          submission_started_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          currency?: string
          donation_id?: string | null
          donor_email: string
          donor_name?: string | null
          id?: string
          kind: string
          last_error?: string | null
          next_attempt_at?: string | null
          paid_at: string
          provider_message_id?: string | null
          receipt_number?: string
          review_reason?: string | null
          sent_at?: string | null
          status?: string
          stripe_event_id?: string | null
          stripe_object_id: string
          submission_started_at?: string | null
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          currency?: string
          donation_id?: string | null
          donor_email?: string
          donor_name?: string | null
          id?: string
          kind?: string
          last_error?: string | null
          next_attempt_at?: string | null
          paid_at?: string
          provider_message_id?: string | null
          receipt_number?: string
          review_reason?: string | null
          sent_at?: string | null
          status?: string
          stripe_event_id?: string | null
          stripe_object_id?: string
          submission_started_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "donation_receipts_donation_id_fkey"
            columns: ["donation_id"]
            isOneToOne: false
            referencedRelation: "donations"
            referencedColumns: ["id"]
          },
        ]
      }
      donations: {
        Row: {
          amount_cents: number
          cover_fees: boolean
          created_at: string
          currency: string
          donor_email: string | null
          donor_name: string | null
          frequency: string
          id: string
          message: string | null
          metadata: NonNullable<Json>
          paid_at: string | null
          status: string
          stripe_customer_id: string | null
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          stripe_subscription_id: string | null
          tribute_name: string | null
          tribute_type: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          cover_fees?: boolean
          created_at?: string
          currency?: string
          donor_email?: string | null
          donor_name?: string | null
          frequency?: string
          id?: string
          message?: string | null
          metadata?: NonNullable<Json>
          paid_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          tribute_name?: string | null
          tribute_type?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number
          cover_fees?: boolean
          created_at?: string
          currency?: string
          donor_email?: string | null
          donor_name?: string | null
          frequency?: string
          id?: string
          message?: string | null
          metadata?: NonNullable<Json>
          paid_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          tribute_name?: string | null
          tribute_type?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: NonNullable<Json>
          source: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: NonNullable<Json>
          source?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: NonNullable<Json>
          source?: string | null
          status?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      program_applications: {
        Row: {
          applicant_email: string
          applicant_name: string
          applicant_phone: string | null
          applicant_user_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          payload: NonNullable<Json>
          program: Database["public"]["Enums"]["program_type"]
          reviewer_notes: string | null
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applicant_email: string
          applicant_name: string
          applicant_phone?: string | null
          applicant_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          payload?: NonNullable<Json>
          program: Database["public"]["Enums"]["program_type"]
          reviewer_notes?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
        }
        Update: {
          applicant_email?: string
          applicant_name?: string
          applicant_phone?: string | null
          applicant_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          payload?: NonNullable<Json>
          program?: Database["public"]["Enums"]["program_type"]
          reviewer_notes?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
        }
        Relationships: []
      }
      sponsor_inquiries: {
        Row: {
          company_name: string
          contact_name: string
          created_at: string
          email: string
          id: string
          interest_tier: string | null
          message: string | null
          metadata: NonNullable<Json>
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_name: string
          created_at?: string
          email: string
          id?: string
          interest_tier?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          phone?: string | null
        }
        Update: {
          company_name?: string
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          interest_tier?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          phone?: string | null
        }
        Relationships: []
      }
      stripe_events: {
        Row: {
          attempts: number
          created_at: string
          error: string | null
          id: string
          processed_at: string | null
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          error?: string | null
          id: string
          processed_at?: string | null
          status?: string
          type: string
        }
        Update: {
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          processed_at?: string | null
          status?: string
          type?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      volunteer_inquiries: {
        Row: {
          availability: string | null
          created_at: string
          email: string
          id: string
          interest_areas: string[] | null
          message: string | null
          metadata: NonNullable<Json>
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          created_at?: string
          email: string
          id?: string
          interest_areas?: string[] | null
          message?: string | null
          metadata?: NonNullable<Json>
          name: string
          phone?: string | null
        }
        Update: {
          availability?: string | null
          created_at?: string
          email?: string
          id?: string
          interest_areas?: string[] | null
          message?: string | null
          metadata?: NonNullable<Json>
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_contact_rate_limit: {
        Args: { client_ip: string }
        Returns: boolean
      }
      claim_donation_receipt: {
        Args: { _id: string; _key_window_seconds?: number }
        Returns: {
          amount_cents: number
          attempts: number
          claimed_at: string | null
          created_at: string
          currency: string
          donation_id: string | null
          donor_email: string
          donor_name: string | null
          id: string
          kind: string
          last_error: string | null
          next_attempt_at: string | null
          paid_at: string
          provider_message_id: string | null
          receipt_number: string
          review_reason: string | null
          sent_at: string | null
          status: string
          stripe_event_id: string | null
          stripe_object_id: string
          submission_started_at: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "donation_receipts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "staff" | "applicant"
      application_status:
        | "draft"
        | "submitted"
        | "in_review"
        | "approved"
        | "declined"
      program_type: "junior_golf" | "veteran" | "scholarship"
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
      app_role: ["admin", "staff", "applicant"],
      application_status: [
        "draft",
        "submitted",
        "in_review",
        "approved",
        "declined",
      ],
      program_type: ["junior_golf", "veteran", "scholarship"],
    },
  },
} as const
