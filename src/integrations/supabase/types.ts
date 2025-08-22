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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_date: string
          booking_reference: string
          created_at: string
          experience_date: string | null
          experience_id: number
          guest_count: number
          id: number
          status: string
          stripe_session_id: string | null
          total_amount: number
          updated_at: string
          user_id: string
        }
        Insert: {
          booking_date?: string
          booking_reference: string
          created_at?: string
          experience_date?: string | null
          experience_id: number
          guest_count?: number
          id?: number
          status?: string
          stripe_session_id?: string | null
          total_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_date?: string
          booking_reference?: string
          created_at?: string
          experience_date?: string | null
          experience_id?: number
          guest_count?: number
          id?: number
          status?: string
          stripe_session_id?: string | null
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_experience_id_fkey"
            columns: ["experience_id"]
            isOneToOne: false
            referencedRelation: "experiences"
            referencedColumns: ["id"]
          },
        ]
      }
      destinations: {
        Row: {
          country: string
          created_at: string
          description: string | null
          id: number
          image_url: string | null
          legal_status: string | null
          name: string
          updated_at: string
        }
        Insert: {
          country: string
          created_at?: string
          description?: string | null
          id?: number
          image_url?: string | null
          legal_status?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          description?: string | null
          id?: number
          image_url?: string | null
          legal_status?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          address: string | null
          created_at: string | null
          dedupe_key: string | null
          ends_at: string | null
          event_type: string | null
          id: number
          lat: number | null
          lng: number | null
          price_amount: number | null
          price_type: string | null
          source_platform: string | null
          source_url: string | null
          starts_at: string
          timezone: string | null
          title: string
          updated_at: string | null
          venue_place_id: number | null
        }
        Insert: {
          address?: string | null
          created_at?: string | null
          dedupe_key?: string | null
          ends_at?: string | null
          event_type?: string | null
          id?: number
          lat?: number | null
          lng?: number | null
          price_amount?: number | null
          price_type?: string | null
          source_platform?: string | null
          source_url?: string | null
          starts_at: string
          timezone?: string | null
          title: string
          updated_at?: string | null
          venue_place_id?: number | null
        }
        Update: {
          address?: string | null
          created_at?: string | null
          dedupe_key?: string | null
          ends_at?: string | null
          event_type?: string | null
          id?: number
          lat?: number | null
          lng?: number | null
          price_amount?: number | null
          price_type?: string | null
          source_platform?: string | null
          source_url?: string | null
          starts_at?: string
          timezone?: string | null
          title?: string
          updated_at?: string | null
          venue_place_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "events_venue_place_id_fkey"
            columns: ["venue_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      experiences: {
        Row: {
          booking_url: string | null
          category: string | null
          city: string | null
          consumption_friendly: boolean | null
          created_at: string | null
          description: string | null
          destination_id: number | null
          duration_minutes: number | null
          id: number
          image_url: string | null
          lat: number | null
          lng: number | null
          max_group_size: number | null
          next_available: string | null
          price: number | null
          price_from: number | null
          price_type: string | null
          provider_place_id: number | null
          rating: number | null
          schedule: Json | null
          state: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          booking_url?: string | null
          category?: string | null
          city?: string | null
          consumption_friendly?: boolean | null
          created_at?: string | null
          description?: string | null
          destination_id?: number | null
          duration_minutes?: number | null
          id?: number
          image_url?: string | null
          lat?: number | null
          lng?: number | null
          max_group_size?: number | null
          next_available?: string | null
          price?: number | null
          price_from?: number | null
          price_type?: string | null
          provider_place_id?: number | null
          rating?: number | null
          schedule?: Json | null
          state?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          booking_url?: string | null
          category?: string | null
          city?: string | null
          consumption_friendly?: boolean | null
          created_at?: string | null
          description?: string | null
          destination_id?: number | null
          duration_minutes?: number | null
          id?: number
          image_url?: string | null
          lat?: number | null
          lng?: number | null
          max_group_size?: number | null
          next_available?: string | null
          price?: number | null
          price_from?: number | null
          price_type?: string | null
          provider_place_id?: number | null
          rating?: number | null
          schedule?: Json | null
          state?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "experiences_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experiences_provider_place_id_fkey"
            columns: ["provider_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      guides: {
        Row: {
          content_html: string | null
          created_at: string | null
          dek: string | null
          geo_city: string | null
          geo_state: string | null
          hero_image_url: string | null
          id: number
          map_focus: Json | null
          publish_date: string | null
          related_experience_ids: number[] | null
          related_place_ids: number[] | null
          slug: string
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          content_html?: string | null
          created_at?: string | null
          dek?: string | null
          geo_city?: string | null
          geo_state?: string | null
          hero_image_url?: string | null
          id?: number
          map_focus?: Json | null
          publish_date?: string | null
          related_experience_ids?: number[] | null
          related_place_ids?: number[] | null
          slug: string
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          content_html?: string | null
          created_at?: string | null
          dek?: string | null
          geo_city?: string | null
          geo_state?: string | null
          hero_image_url?: string | null
          id?: number
          map_focus?: Json | null
          publish_date?: string | null
          related_experience_ids?: number[] | null
          related_place_ids?: number[] | null
          slug?: string
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      places: {
        Row: {
          address: string | null
          city: string | null
          created_at: string | null
          features: Json | null
          hours: Json | null
          id: number
          lat: number | null
          lng: number | null
          name: string
          phone: string | null
          postal_code: string | null
          rating: number | null
          rating_count: number | null
          slug: string | null
          state: string | null
          subtype: string
          updated_at: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          features?: Json | null
          hours?: Json | null
          id?: number
          lat?: number | null
          lng?: number | null
          name: string
          phone?: string | null
          postal_code?: string | null
          rating?: number | null
          rating_count?: number | null
          slug?: string | null
          state?: string | null
          subtype: string
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          features?: Json | null
          hours?: Json | null
          id?: number
          lat?: number | null
          lng?: number | null
          name?: string
          phone?: string | null
          postal_code?: string | null
          rating?: number | null
          rating_count?: number | null
          slug?: string | null
          state?: string | null
          subtype?: string
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          country: string | null
          created_at: string
          email: string
          id: string
          name: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          email: string
          id: string
          name?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_booking_with_payment: {
        Args: {
          p_experience_date: string
          p_experience_id: number
          p_guest_count: number
          p_total_amount: number
        }
        Returns: {
          booking_id: number
          booking_reference: string
        }[]
      }
      cube: {
        Args: { "": number[] } | { "": number }
        Returns: unknown
      }
      cube_dim: {
        Args: { "": unknown }
        Returns: number
      }
      cube_in: {
        Args: { "": unknown }
        Returns: unknown
      }
      cube_is_point: {
        Args: { "": unknown }
        Returns: boolean
      }
      cube_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      cube_recv: {
        Args: { "": unknown }
        Returns: unknown
      }
      cube_send: {
        Args: { "": unknown }
        Returns: string
      }
      cube_size: {
        Args: { "": unknown }
        Returns: number
      }
      earth: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      events_nearby: {
        Args: {
          end_ts?: string
          limit_n?: number
          q_lat: number
          q_lng: number
          radius_miles?: number
          start_ts?: string
        }
        Returns: {
          address: string | null
          created_at: string | null
          dedupe_key: string | null
          ends_at: string | null
          event_type: string | null
          id: number
          lat: number | null
          lng: number | null
          price_amount: number | null
          price_type: string | null
          source_platform: string | null
          source_url: string | null
          starts_at: string
          timezone: string | null
          title: string
          updated_at: string | null
          venue_place_id: number | null
        }[]
      }
      experiences_nearby: {
        Args: {
          end_ts?: string
          limit_n?: number
          q_lat: number
          q_lng: number
          radius_miles?: number
          start_ts?: string
        }
        Returns: {
          booking_url: string | null
          category: string | null
          city: string | null
          consumption_friendly: boolean | null
          created_at: string | null
          description: string | null
          destination_id: number | null
          duration_minutes: number | null
          id: number
          image_url: string | null
          lat: number | null
          lng: number | null
          max_group_size: number | null
          next_available: string | null
          price: number | null
          price_from: number | null
          price_type: string | null
          provider_place_id: number | null
          rating: number | null
          schedule: Json | null
          state: string | null
          title: string
          updated_at: string | null
        }[]
      }
      gc_to_sec: {
        Args: { "": number }
        Returns: number
      }
      generate_booking_reference: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      latitude: {
        Args: { "": unknown }
        Returns: number
      }
      longitude: {
        Args: { "": unknown }
        Returns: number
      }
      places_nearby: {
        Args: {
          limit_n?: number
          q_lat: number
          q_lng: number
          radius_miles?: number
        }
        Returns: {
          address: string | null
          city: string | null
          created_at: string | null
          features: Json | null
          hours: Json | null
          id: number
          lat: number | null
          lng: number | null
          name: string
          phone: string | null
          postal_code: string | null
          rating: number | null
          rating_count: number | null
          slug: string | null
          state: string | null
          subtype: string
          updated_at: string | null
          website: string | null
        }[]
      }
      sec_to_gc: {
        Args: { "": number }
        Returns: number
      }
      update_booking_payment_status: {
        Args: {
          p_booking_id: number
          p_status: string
          p_stripe_session_id: string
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
