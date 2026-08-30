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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      about: {
        Row: {
          avatar_url: string | null
          experience_summary: string | null
          id: string
          intro: string | null
          journey: string | null
          location: string | null
          passion: string | null
          personal_story: string | null
          skills_summary: string | null
          stats: Json
          timeline: Json
          updated_at: string
          vision: string | null
        }
        Insert: {
          avatar_url?: string | null
          experience_summary?: string | null
          id?: string
          intro?: string | null
          journey?: string | null
          location?: string | null
          passion?: string | null
          personal_story?: string | null
          skills_summary?: string | null
          stats?: Json
          timeline?: Json
          updated_at?: string
          vision?: string | null
        }
        Update: {
          avatar_url?: string | null
          experience_summary?: string | null
          id?: string
          intro?: string | null
          journey?: string | null
          location?: string | null
          passion?: string | null
          personal_story?: string | null
          skills_summary?: string | null
          stats?: Json
          timeline?: Json
          updated_at?: string
          vision?: string | null
        }
        Relationships: []
      }
      ai_chat_logs: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: []
      }
      analytics: {
        Row: {
          created_at: string
          event: string
          id: string
          metadata: Json | null
          path: string | null
        }
        Insert: {
          created_at?: string
          event: string
          id?: string
          metadata?: Json | null
          path?: string | null
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          metadata?: Json | null
          path?: string | null
        }
        Relationships: []
      }
      certifications: {
        Row: {
          created_at: string
          credential_url: string | null
          description: string | null
          id: string
          image_url: string | null
          issued_date: string | null
          issuer: string | null
          name: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          credential_url?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          issued_date?: string | null
          issuer?: string | null
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          credential_url?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          issued_date?: string | null
          issuer?: string | null
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      education: {
        Row: {
          created_at: string
          degree: string
          description: string | null
          end_year: string | null
          grade: string | null
          id: string
          institution: string
          sort_order: number
          start_year: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          degree: string
          description?: string | null
          end_year?: string | null
          grade?: string | null
          id?: string
          institution: string
          sort_order?: number
          start_year?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          degree?: string
          description?: string | null
          end_year?: string | null
          grade?: string | null
          id?: string
          institution?: string
          sort_order?: number
          start_year?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      experience: {
        Row: {
          company: string
          created_at: string
          currently_working: boolean
          description: string | null
          end_date: string | null
          id: string
          logo_url: string | null
          position: string
          sort_order: number
          start_date: string | null
          technologies: Json | null
          updated_at: string
        }
        Insert: {
          company: string
          created_at?: string
          currently_working?: boolean
          description?: string | null
          end_date?: string | null
          id?: string
          logo_url?: string | null
          position: string
          sort_order?: number
          start_date?: string | null
          technologies?: Json | null
          updated_at?: string
        }
        Update: {
          company?: string
          created_at?: string
          currently_working?: boolean
          description?: string | null
          end_date?: string | null
          id?: string
          logo_url?: string | null
          position?: string
          sort_order?: number
          start_date?: string | null
          technologies?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      hero: {
        Row: {
          avatar_url: string | null
          background_url: string | null
          cta_primary_label: string | null
          cta_primary_url: string | null
          cta_secondary_label: string | null
          cta_secondary_url: string | null
          description: string | null
          email: string | null
          github_url: string | null
          hero_image_url: string | null
          id: string
          linkedin_url: string | null
          name: string
          resume_url: string | null
          subtitle: string | null
          tagline: string | null
          titles: Json
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          background_url?: string | null
          cta_primary_label?: string | null
          cta_primary_url?: string | null
          cta_secondary_label?: string | null
          cta_secondary_url?: string | null
          description?: string | null
          email?: string | null
          github_url?: string | null
          hero_image_url?: string | null
          id?: string
          linkedin_url?: string | null
          name?: string
          resume_url?: string | null
          subtitle?: string | null
          tagline?: string | null
          titles?: Json
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          background_url?: string | null
          cta_primary_label?: string | null
          cta_primary_url?: string | null
          cta_secondary_label?: string | null
          cta_secondary_url?: string | null
          description?: string | null
          email?: string | null
          github_url?: string | null
          hero_image_url?: string | null
          id?: string
          linkedin_url?: string | null
          name?: string
          resume_url?: string | null
          subtitle?: string | null
          tagline?: string | null
          titles?: Json
          updated_at?: string
        }
        Relationships: []
      }
      media_library: {
        Row: {
          category: string | null
          created_at: string
          id: string
          mime_type: string | null
          name: string
          path: string
          size_bytes: number | null
          url: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          mime_type?: string | null
          name: string
          path: string
          size_bytes?: number | null
          url: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          mime_type?: string | null
          name?: string
          path?: string
          size_bytes?: number | null
          url?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          read: boolean
          subject: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          read?: boolean
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          read?: boolean
          subject?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string | null
          completed_at: string | null
          cover_image: string | null
          created_at: string
          description: string | null
          featured: boolean
          features: Json | null
          gallery: Json | null
          github_url: string | null
          id: string
          live_url: string | null
          published: boolean
          slug: string | null
          sort_order: number
          status: string | null
          tech_stack: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          completed_at?: string | null
          cover_image?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          features?: Json | null
          gallery?: Json | null
          github_url?: string | null
          id?: string
          live_url?: string | null
          published?: boolean
          slug?: string | null
          sort_order?: number
          status?: string | null
          tech_stack?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          completed_at?: string | null
          cover_image?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          features?: Json | null
          gallery?: Json | null
          github_url?: string | null
          id?: string
          live_url?: string | null
          published?: boolean
          slug?: string | null
          sort_order?: number
          status?: string | null
          tech_stack?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      resume: {
        Row: {
          id: string
          pdf_url: string | null
          summary: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          pdf_url?: string | null
          summary?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          pdf_url?: string | null
          summary?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      seo: {
        Row: {
          description: string | null
          id: string
          keywords: string | null
          og_image: string | null
          page: string
          title: string | null
          updated_at: string
        }
        Insert: {
          description?: string | null
          id?: string
          keywords?: string | null
          og_image?: string | null
          page: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          description?: string | null
          id?: string
          keywords?: string | null
          og_image?: string | null
          page?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string
          description: string | null
          features: Json | null
          icon: string | null
          id: string
          sort_order: number
          title: string
          updated_at: string
          visible: boolean
        }
        Insert: {
          created_at?: string
          description?: string | null
          features?: Json | null
          icon?: string | null
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          description?: string | null
          features?: Json | null
          icon?: string | null
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      settings: {
        Row: {
          contact_address: string | null
          contact_email: string | null
          contact_phone: string | null
          copyright: string | null
          facebook_pixel_id: string | null
          favicon_url: string | null
          footer_links: Json
          footer_text: string | null
          github_url: string | null
          google_analytics_id: string | null
          google_tag_manager_id: string | null
          id: string
          linkedin_url: string | null
          loader_enabled: boolean
          loader_style: string
          loader_text: string | null
          logo_url: string | null
          notification_email: string | null
          primary_color: string | null
          show_header_logo_icon: boolean
          site_name: string | null
          twitter_url: string | null
          updated_at: string
        }
        Insert: {
          contact_address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          copyright?: string | null
          facebook_pixel_id?: string | null
          favicon_url?: string | null
          footer_links?: Json
          footer_text?: string | null
          github_url?: string | null
          google_analytics_id?: string | null
          google_tag_manager_id?: string | null
          id?: string
          linkedin_url?: string | null
          loader_enabled?: boolean
          loader_style?: string
          loader_text?: string | null
          logo_url?: string | null
          notification_email?: string | null
          primary_color?: string | null
          show_header_logo_icon?: boolean
          site_name?: string | null
          twitter_url?: string | null
          updated_at?: string
        }
        Update: {
          contact_address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          copyright?: string | null
          facebook_pixel_id?: string | null
          favicon_url?: string | null
          footer_links?: Json
          footer_text?: string | null
          github_url?: string | null
          google_analytics_id?: string | null
          google_tag_manager_id?: string | null
          id?: string
          linkedin_url?: string | null
          loader_enabled?: boolean
          loader_style?: string
          loader_text?: string | null
          logo_url?: string | null
          notification_email?: string | null
          primary_color?: string | null
          show_header_logo_icon?: boolean
          site_name?: string | null
          twitter_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          experience_years: number | null
          icon: string | null
          id: string
          name: string
          proficiency: number
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          experience_years?: number | null
          icon?: string | null
          id?: string
          name: string
          proficiency?: number
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          experience_years?: number | null
          icon?: string | null
          id?: string
          name?: string
          proficiency?: number
          sort_order?: number
          updated_at?: string
          visible?: boolean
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
