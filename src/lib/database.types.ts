export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  _realtime: {
    Tables: {
      extensions: {
        Row: {
          id: string
          inserted_at: string
          settings: Json | null
          tenant_external_id: string | null
          type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          inserted_at: string
          settings?: Json | null
          tenant_external_id?: string | null
          type?: string | null
          updated_at: string
        }
        Update: {
          id?: string
          inserted_at?: string
          settings?: Json | null
          tenant_external_id?: string | null
          type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'extensions_tenant_external_id_fkey'
            columns: ['tenant_external_id']
            referencedRelation: 'tenants'
            referencedColumns: ['external_id']
          },
        ]
      }
      feature_flags: {
        Row: {
          bucket_key: string | null
          enabled: boolean
          id: string
          inserted_at: string
          name: string
          rollout_percentage: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bucket_key?: string | null
          enabled?: boolean
          id: string
          inserted_at: string
          name: string
          rollout_percentage?: number
          updated_at: string
        }
        Update: {
          bucket_key?: string | null
          enabled?: boolean
          id?: string
          inserted_at?: string
          name?: string
          rollout_percentage?: number
          updated_at?: string
        }
        Relationships: []
      }
      schema_migrations: {
        Row: {
          inserted_at: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          inserted_at?: string | null
          version: number
        }
        Update: {
          inserted_at?: string | null
          version?: number
        }
        Relationships: []
      }
      tenants: {
        Row: {
          broadcast_adapter: string | null
          client_presence_window_ms: number | null
          external_id: string | null
          feature_flags: NonNullable<Json>
          gcm_migrated_at: string | null
          id: string
          inserted_at: string
          jwt_jwks: Json | null
          jwt_secret: string | null
          max_bytes_per_second: number
          max_channels_per_client: number
          max_client_presence_events_per_window: number | null
          max_concurrent_users: number
          max_events_per_second: number
          max_joins_per_second: number
          max_payload_size_in_kb: number | null
          max_presence_events_per_second: number | null
          migrations_ran: number | null
          name: string | null
          notify_private_alpha: boolean | null
          postgres_cdc_default: string | null
          presence_enabled: boolean
          private_only: boolean
          suspend: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          broadcast_adapter?: string | null
          client_presence_window_ms?: number | null
          external_id?: string | null
          feature_flags?: NonNullable<Json>
          gcm_migrated_at?: string | null
          id: string
          inserted_at: string
          jwt_jwks?: Json | null
          jwt_secret?: string | null
          max_bytes_per_second?: number
          max_channels_per_client?: number
          max_client_presence_events_per_window?: number | null
          max_concurrent_users?: number
          max_events_per_second?: number
          max_joins_per_second?: number
          max_payload_size_in_kb?: number | null
          max_presence_events_per_second?: number | null
          migrations_ran?: number | null
          name?: string | null
          notify_private_alpha?: boolean | null
          postgres_cdc_default?: string | null
          presence_enabled?: boolean
          private_only?: boolean
          suspend?: boolean | null
          updated_at: string
        }
        Update: {
          broadcast_adapter?: string | null
          client_presence_window_ms?: number | null
          external_id?: string | null
          feature_flags?: NonNullable<Json>
          gcm_migrated_at?: string | null
          id?: string
          inserted_at?: string
          jwt_jwks?: Json | null
          jwt_secret?: string | null
          max_bytes_per_second?: number
          max_channels_per_client?: number
          max_client_presence_events_per_window?: number | null
          max_concurrent_users?: number
          max_events_per_second?: number
          max_joins_per_second?: number
          max_payload_size_in_kb?: number | null
          max_presence_events_per_second?: number | null
          migrations_ran?: number | null
          name?: string | null
          notify_private_alpha?: boolean | null
          postgres_cdc_default?: string | null
          presence_enabled?: boolean
          private_only?: boolean
          suspend?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  auth: {
    Tables: {
      audit_log_entries: {
        Row: {
          created_at: string | null
          id: string
          instance_id: string | null
          ip_address: string
          payload: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id: string
          instance_id?: string | null
          ip_address?: string
          payload?: Json | null
        }
        Update: {
          created_at?: string | null
          id?: string
          instance_id?: string | null
          ip_address?: string
          payload?: Json | null
        }
        Relationships: []
      }
      custom_oauth_providers: {
        Row: {
          acceptable_client_ids: string[]
          attribute_mapping: NonNullable<Json>
          authorization_params: NonNullable<Json>
          authorization_url: string | null
          cached_discovery: Json | null
          client_id: string
          client_secret: string
          created_at: string
          custom_claims_allowlist: string[]
          discovery_cached_at: string | null
          discovery_url: string | null
          email_optional: boolean
          enabled: boolean
          id: string
          identifier: string
          issuer: string | null
          jwks_uri: string | null
          name: string
          pkce_enabled: boolean
          provider_type: string
          scopes: string[]
          skip_nonce_check: boolean
          token_url: string | null
          updated_at: string
          userinfo_url: string | null
        }
        ComputedFields: never
        Insert: {
          acceptable_client_ids?: string[]
          attribute_mapping?: NonNullable<Json>
          authorization_params?: NonNullable<Json>
          authorization_url?: string | null
          cached_discovery?: Json | null
          client_id: string
          client_secret: string
          created_at?: string
          custom_claims_allowlist?: string[]
          discovery_cached_at?: string | null
          discovery_url?: string | null
          email_optional?: boolean
          enabled?: boolean
          id?: string
          identifier: string
          issuer?: string | null
          jwks_uri?: string | null
          name: string
          pkce_enabled?: boolean
          provider_type: string
          scopes?: string[]
          skip_nonce_check?: boolean
          token_url?: string | null
          updated_at?: string
          userinfo_url?: string | null
        }
        Update: {
          acceptable_client_ids?: string[]
          attribute_mapping?: NonNullable<Json>
          authorization_params?: NonNullable<Json>
          authorization_url?: string | null
          cached_discovery?: Json | null
          client_id?: string
          client_secret?: string
          created_at?: string
          custom_claims_allowlist?: string[]
          discovery_cached_at?: string | null
          discovery_url?: string | null
          email_optional?: boolean
          enabled?: boolean
          id?: string
          identifier?: string
          issuer?: string | null
          jwks_uri?: string | null
          name?: string
          pkce_enabled?: boolean
          provider_type?: string
          scopes?: string[]
          skip_nonce_check?: boolean
          token_url?: string | null
          updated_at?: string
          userinfo_url?: string | null
        }
        Relationships: []
      }
      flow_state: {
        Row: {
          auth_code: string | null
          auth_code_issued_at: string | null
          authentication_method: string
          code_challenge: string | null
          code_challenge_method: Database['auth']['Enums']['code_challenge_method'] | null
          created_at: string | null
          email_optional: boolean
          id: string
          invite_token: string | null
          linking_target_id: string | null
          oauth_client_state_id: string | null
          provider_access_token: string | null
          provider_refresh_token: string | null
          provider_type: string
          referrer: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth_code?: string | null
          auth_code_issued_at?: string | null
          authentication_method: string
          code_challenge?: string | null
          code_challenge_method?: Database['auth']['Enums']['code_challenge_method'] | null
          created_at?: string | null
          email_optional?: boolean
          id: string
          invite_token?: string | null
          linking_target_id?: string | null
          oauth_client_state_id?: string | null
          provider_access_token?: string | null
          provider_refresh_token?: string | null
          provider_type: string
          referrer?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          auth_code?: string | null
          auth_code_issued_at?: string | null
          authentication_method?: string
          code_challenge?: string | null
          code_challenge_method?: Database['auth']['Enums']['code_challenge_method'] | null
          created_at?: string | null
          email_optional?: boolean
          id?: string
          invite_token?: string | null
          linking_target_id?: string | null
          oauth_client_state_id?: string | null
          provider_access_token?: string | null
          provider_refresh_token?: string | null
          provider_type?: string
          referrer?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      identities: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          identity_data: NonNullable<Json>
          last_sign_in_at: string | null
          provider: string
          provider_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: never
          id?: string
          identity_data: NonNullable<Json>
          last_sign_in_at?: string | null
          provider: string
          provider_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: never
          id?: string
          identity_data?: NonNullable<Json>
          last_sign_in_at?: string | null
          provider?: string
          provider_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'identities_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      instances: {
        Row: {
          created_at: string | null
          id: string
          raw_base_config: string | null
          updated_at: string | null
          uuid: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id: string
          raw_base_config?: string | null
          updated_at?: string | null
          uuid?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          raw_base_config?: string | null
          updated_at?: string | null
          uuid?: string | null
        }
        Relationships: []
      }
      mfa_amr_claims: {
        Row: {
          authentication_method: string
          created_at: string
          id: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authentication_method: string
          created_at: string
          id: string
          session_id: string
          updated_at: string
        }
        Update: {
          authentication_method?: string
          created_at?: string
          id?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'mfa_amr_claims_session_id_fkey'
            columns: ['session_id']
            referencedRelation: 'sessions'
            referencedColumns: ['id']
          },
        ]
      }
      mfa_challenges: {
        Row: {
          created_at: string
          factor_id: string
          id: string
          ip_address: unknown
          otp_code: string | null
          verified_at: string | null
          web_authn_session_data: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at: string
          factor_id: string
          id: string
          ip_address: unknown
          otp_code?: string | null
          verified_at?: string | null
          web_authn_session_data?: Json | null
        }
        Update: {
          created_at?: string
          factor_id?: string
          id?: string
          ip_address?: unknown
          otp_code?: string | null
          verified_at?: string | null
          web_authn_session_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: 'mfa_challenges_auth_factor_id_fkey'
            columns: ['factor_id']
            referencedRelation: 'mfa_factors'
            referencedColumns: ['id']
          },
        ]
      }
      mfa_factors: {
        Row: {
          created_at: string
          factor_type: Database['auth']['Enums']['factor_type']
          friendly_name: string | null
          id: string
          last_challenged_at: string | null
          last_webauthn_challenge_data: Json | null
          phone: string | null
          secret: string | null
          status: Database['auth']['Enums']['factor_status']
          updated_at: string
          user_id: string
          web_authn_aaguid: string | null
          web_authn_credential: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at: string
          factor_type: Database['auth']['Enums']['factor_type']
          friendly_name?: string | null
          id: string
          last_challenged_at?: string | null
          last_webauthn_challenge_data?: Json | null
          phone?: string | null
          secret?: string | null
          status: Database['auth']['Enums']['factor_status']
          updated_at: string
          user_id: string
          web_authn_aaguid?: string | null
          web_authn_credential?: Json | null
        }
        Update: {
          created_at?: string
          factor_type?: Database['auth']['Enums']['factor_type']
          friendly_name?: string | null
          id?: string
          last_challenged_at?: string | null
          last_webauthn_challenge_data?: Json | null
          phone?: string | null
          secret?: string | null
          status?: Database['auth']['Enums']['factor_status']
          updated_at?: string
          user_id?: string
          web_authn_aaguid?: string | null
          web_authn_credential?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: 'mfa_factors_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      mfa_recovery_code_sets: {
        Row: {
          created_at: string
          failed_verification_count: number
          id: string
          mfa_factor_id: string
          updated_at: string
          user_id: string
          verification_locked_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          failed_verification_count?: number
          id: string
          mfa_factor_id: string
          updated_at?: string
          user_id: string
          verification_locked_until?: string | null
        }
        Update: {
          created_at?: string
          failed_verification_count?: number
          id?: string
          mfa_factor_id?: string
          updated_at?: string
          user_id?: string
          verification_locked_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'mfa_recovery_code_sets_mfa_factor_id_fkey'
            columns: ['mfa_factor_id']
            referencedRelation: 'mfa_factors'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'mfa_recovery_code_sets_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      mfa_recovery_codes: {
        Row: {
          code_hash: string
          consumed_at: string | null
          created_at: string
          id: string
          mfa_recovery_code_set_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          id: string
          mfa_recovery_code_set_id: string
        }
        Update: {
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          id?: string
          mfa_recovery_code_set_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'mfa_recovery_codes_mfa_recovery_code_set_id_fkey'
            columns: ['mfa_recovery_code_set_id']
            referencedRelation: 'mfa_recovery_code_sets'
            referencedColumns: ['id']
          },
        ]
      }
      oauth_authorizations: {
        Row: {
          approved_at: string | null
          authorization_code: string | null
          authorization_id: string
          client_id: string
          code_challenge: string | null
          code_challenge_method: Database['auth']['Enums']['code_challenge_method'] | null
          created_at: string
          expires_at: string
          id: string
          nonce: string | null
          redirect_uri: string
          resource: string | null
          response_type: Database['auth']['Enums']['oauth_response_type']
          scope: string
          state: string | null
          status: Database['auth']['Enums']['oauth_authorization_status']
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          authorization_code?: string | null
          authorization_id: string
          client_id: string
          code_challenge?: string | null
          code_challenge_method?: Database['auth']['Enums']['code_challenge_method'] | null
          created_at?: string
          expires_at?: string
          id: string
          nonce?: string | null
          redirect_uri: string
          resource?: string | null
          response_type?: Database['auth']['Enums']['oauth_response_type']
          scope: string
          state?: string | null
          status?: Database['auth']['Enums']['oauth_authorization_status']
          user_id?: string | null
        }
        Update: {
          approved_at?: string | null
          authorization_code?: string | null
          authorization_id?: string
          client_id?: string
          code_challenge?: string | null
          code_challenge_method?: Database['auth']['Enums']['code_challenge_method'] | null
          created_at?: string
          expires_at?: string
          id?: string
          nonce?: string | null
          redirect_uri?: string
          resource?: string | null
          response_type?: Database['auth']['Enums']['oauth_response_type']
          scope?: string
          state?: string | null
          status?: Database['auth']['Enums']['oauth_authorization_status']
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'oauth_authorizations_client_id_fkey'
            columns: ['client_id']
            referencedRelation: 'oauth_clients'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'oauth_authorizations_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      oauth_client_states: {
        Row: {
          code_verifier: string | null
          created_at: string
          id: string
          provider_type: string
        }
        ComputedFields: never
        Insert: {
          code_verifier?: string | null
          created_at: string
          id: string
          provider_type: string
        }
        Update: {
          code_verifier?: string | null
          created_at?: string
          id?: string
          provider_type?: string
        }
        Relationships: []
      }
      oauth_clients: {
        Row: {
          client_name: string | null
          client_secret_hash: string | null
          client_type: Database['auth']['Enums']['oauth_client_type']
          client_uri: string | null
          created_at: string
          deleted_at: string | null
          grant_types: string
          id: string
          logo_uri: string | null
          redirect_uris: string
          registration_type: Database['auth']['Enums']['oauth_registration_type']
          token_endpoint_auth_method: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name?: string | null
          client_secret_hash?: string | null
          client_type?: Database['auth']['Enums']['oauth_client_type']
          client_uri?: string | null
          created_at?: string
          deleted_at?: string | null
          grant_types: string
          id: string
          logo_uri?: string | null
          redirect_uris: string
          registration_type: Database['auth']['Enums']['oauth_registration_type']
          token_endpoint_auth_method: string
          updated_at?: string
        }
        Update: {
          client_name?: string | null
          client_secret_hash?: string | null
          client_type?: Database['auth']['Enums']['oauth_client_type']
          client_uri?: string | null
          created_at?: string
          deleted_at?: string | null
          grant_types?: string
          id?: string
          logo_uri?: string | null
          redirect_uris?: string
          registration_type?: Database['auth']['Enums']['oauth_registration_type']
          token_endpoint_auth_method?: string
          updated_at?: string
        }
        Relationships: []
      }
      oauth_consents: {
        Row: {
          client_id: string
          granted_at: string
          id: string
          revoked_at: string | null
          scopes: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          granted_at?: string
          id: string
          revoked_at?: string | null
          scopes: string
          user_id: string
        }
        Update: {
          client_id?: string
          granted_at?: string
          id?: string
          revoked_at?: string | null
          scopes?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'oauth_consents_client_id_fkey'
            columns: ['client_id']
            referencedRelation: 'oauth_clients'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'oauth_consents_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      one_time_tokens: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          relates_to: string
          token_hash: string
          token_type: Database['auth']['Enums']['one_time_token_type']
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id: string
          relates_to: string
          token_hash: string
          token_type: Database['auth']['Enums']['one_time_token_type']
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          relates_to?: string
          token_hash?: string
          token_type?: Database['auth']['Enums']['one_time_token_type']
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'one_time_tokens_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      refresh_tokens: {
        Row: {
          created_at: string | null
          id: number
          instance_id: string | null
          parent: string | null
          revoked: boolean | null
          session_id: string | null
          token: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: number
          instance_id?: string | null
          parent?: string | null
          revoked?: boolean | null
          session_id?: string | null
          token?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: number
          instance_id?: string | null
          parent?: string | null
          revoked?: boolean | null
          session_id?: string | null
          token?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'refresh_tokens_session_id_fkey'
            columns: ['session_id']
            referencedRelation: 'sessions'
            referencedColumns: ['id']
          },
        ]
      }
      saml_providers: {
        Row: {
          attribute_mapping: Json | null
          created_at: string | null
          entity_id: string
          id: string
          metadata_url: string | null
          metadata_xml: string
          name_id_format: string | null
          sso_provider_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          attribute_mapping?: Json | null
          created_at?: string | null
          entity_id: string
          id: string
          metadata_url?: string | null
          metadata_xml: string
          name_id_format?: string | null
          sso_provider_id: string
          updated_at?: string | null
        }
        Update: {
          attribute_mapping?: Json | null
          created_at?: string | null
          entity_id?: string
          id?: string
          metadata_url?: string | null
          metadata_xml?: string
          name_id_format?: string | null
          sso_provider_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'saml_providers_sso_provider_id_fkey'
            columns: ['sso_provider_id']
            referencedRelation: 'sso_providers'
            referencedColumns: ['id']
          },
        ]
      }
      saml_relay_states: {
        Row: {
          created_at: string | null
          flow_state_id: string | null
          for_email: string | null
          id: string
          redirect_to: string | null
          request_id: string
          sso_provider_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          flow_state_id?: string | null
          for_email?: string | null
          id: string
          redirect_to?: string | null
          request_id: string
          sso_provider_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          flow_state_id?: string | null
          for_email?: string | null
          id?: string
          redirect_to?: string | null
          request_id?: string
          sso_provider_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'saml_relay_states_flow_state_id_fkey'
            columns: ['flow_state_id']
            referencedRelation: 'flow_state'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'saml_relay_states_sso_provider_id_fkey'
            columns: ['sso_provider_id']
            referencedRelation: 'sso_providers'
            referencedColumns: ['id']
          },
        ]
      }
      schema_migrations: {
        Row: {
          version: string
        }
        ComputedFields: never
        Insert: {
          version: string
        }
        Update: {
          version?: string
        }
        Relationships: []
      }
      scim_tokens: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          last_used_at: string | null
          prefix: string
          revoked_at: string | null
          sso_provider_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id: string
          last_used_at?: string | null
          prefix: string
          revoked_at?: string | null
          sso_provider_id: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          prefix?: string
          revoked_at?: string | null
          sso_provider_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: 'scim_tokens_sso_provider_id_fkey'
            columns: ['sso_provider_id']
            referencedRelation: 'sso_providers'
            referencedColumns: ['id']
          },
        ]
      }
      scim_users: {
        Row: {
          active: boolean
          created_at: string
          deleted_at: string | null
          external_id: string | null
          id: string
          resource: NonNullable<Json>
          sso_provider_id: string
          updated_at: string
          user_id: string | null
          user_name: string
        }
        ComputedFields: never
        Insert: {
          active?: never
          created_at?: string
          deleted_at?: string | null
          external_id?: never
          id: string
          resource: NonNullable<Json>
          sso_provider_id: string
          updated_at?: string
          user_id?: string | null
          user_name?: never
        }
        Update: {
          active?: never
          created_at?: string
          deleted_at?: string | null
          external_id?: never
          id?: string
          resource?: NonNullable<Json>
          sso_provider_id?: string
          updated_at?: string
          user_id?: string | null
          user_name?: never
        }
        Relationships: [
          {
            foreignKeyName: 'scim_users_sso_provider_id_fkey'
            columns: ['sso_provider_id']
            referencedRelation: 'sso_providers'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'scim_users_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      sessions: {
        Row: {
          aal: Database['auth']['Enums']['aal_level'] | null
          created_at: string | null
          factor_id: string | null
          id: string
          ip: unknown
          not_after: string | null
          oauth_client_id: string | null
          refresh_token_counter: number | null
          refresh_token_hmac_key: string | null
          refreshed_at: string | null
          scopes: string | null
          tag: string | null
          updated_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aal?: Database['auth']['Enums']['aal_level'] | null
          created_at?: string | null
          factor_id?: string | null
          id: string
          ip?: unknown
          not_after?: string | null
          oauth_client_id?: string | null
          refresh_token_counter?: number | null
          refresh_token_hmac_key?: string | null
          refreshed_at?: string | null
          scopes?: string | null
          tag?: string | null
          updated_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          aal?: Database['auth']['Enums']['aal_level'] | null
          created_at?: string | null
          factor_id?: string | null
          id?: string
          ip?: unknown
          not_after?: string | null
          oauth_client_id?: string | null
          refresh_token_counter?: number | null
          refresh_token_hmac_key?: string | null
          refreshed_at?: string | null
          scopes?: string | null
          tag?: string | null
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'sessions_oauth_client_id_fkey'
            columns: ['oauth_client_id']
            referencedRelation: 'oauth_clients'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sessions_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      sso_domains: {
        Row: {
          created_at: string | null
          domain: string
          id: string
          sso_provider_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          domain: string
          id: string
          sso_provider_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          domain?: string
          id?: string
          sso_provider_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sso_domains_sso_provider_id_fkey'
            columns: ['sso_provider_id']
            referencedRelation: 'sso_providers'
            referencedColumns: ['id']
          },
        ]
      }
      sso_providers: {
        Row: {
          created_at: string | null
          disabled: boolean | null
          id: string
          resource_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          disabled?: boolean | null
          id: string
          resource_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          disabled?: boolean | null
          id?: string
          resource_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          aud: string | null
          banned_until: string | null
          confirmation_sent_at: string | null
          confirmation_token: string | null
          confirmed_at: string | null
          created_at: string | null
          deleted_at: string | null
          email: string | null
          email_change: string | null
          email_change_confirm_status: number | null
          email_change_sent_at: string | null
          email_change_token_current: string | null
          email_change_token_new: string | null
          email_confirmed_at: string | null
          encrypted_password: string | null
          id: string
          instance_id: string | null
          invited_at: string | null
          is_anonymous: boolean
          is_sso_user: boolean
          is_super_admin: boolean | null
          last_sign_in_at: string | null
          phone: string | null
          phone_change: string | null
          phone_change_sent_at: string | null
          phone_change_token: string | null
          phone_confirmed_at: string | null
          raw_app_meta_data: Json | null
          raw_user_meta_data: Json | null
          reauthentication_sent_at: string | null
          reauthentication_token: string | null
          recovery_sent_at: string | null
          recovery_token: string | null
          role: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          aud?: string | null
          banned_until?: string | null
          confirmation_sent_at?: string | null
          confirmation_token?: string | null
          confirmed_at?: never
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          email_change?: string | null
          email_change_confirm_status?: number | null
          email_change_sent_at?: string | null
          email_change_token_current?: string | null
          email_change_token_new?: string | null
          email_confirmed_at?: string | null
          encrypted_password?: string | null
          id: string
          instance_id?: string | null
          invited_at?: string | null
          is_anonymous?: boolean
          is_sso_user?: boolean
          is_super_admin?: boolean | null
          last_sign_in_at?: string | null
          phone?: string | null
          phone_change?: string | null
          phone_change_sent_at?: string | null
          phone_change_token?: string | null
          phone_confirmed_at?: string | null
          raw_app_meta_data?: Json | null
          raw_user_meta_data?: Json | null
          reauthentication_sent_at?: string | null
          reauthentication_token?: string | null
          recovery_sent_at?: string | null
          recovery_token?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          aud?: string | null
          banned_until?: string | null
          confirmation_sent_at?: string | null
          confirmation_token?: string | null
          confirmed_at?: never
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          email_change?: string | null
          email_change_confirm_status?: number | null
          email_change_sent_at?: string | null
          email_change_token_current?: string | null
          email_change_token_new?: string | null
          email_confirmed_at?: string | null
          encrypted_password?: string | null
          id?: string
          instance_id?: string | null
          invited_at?: string | null
          is_anonymous?: boolean
          is_sso_user?: boolean
          is_super_admin?: boolean | null
          last_sign_in_at?: string | null
          phone?: string | null
          phone_change?: string | null
          phone_change_sent_at?: string | null
          phone_change_token?: string | null
          phone_confirmed_at?: string | null
          raw_app_meta_data?: Json | null
          raw_user_meta_data?: Json | null
          reauthentication_sent_at?: string | null
          reauthentication_token?: string | null
          recovery_sent_at?: string | null
          recovery_token?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      webauthn_challenges: {
        Row: {
          challenge_type: string
          created_at: string
          expires_at: string
          id: string
          session_data: NonNullable<Json>
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          challenge_type: string
          created_at?: string
          expires_at: string
          id?: string
          session_data: NonNullable<Json>
          user_id?: string | null
        }
        Update: {
          challenge_type?: string
          created_at?: string
          expires_at?: string
          id?: string
          session_data?: NonNullable<Json>
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'webauthn_challenges_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      webauthn_credentials: {
        Row: {
          aaguid: string | null
          attestation_type: string
          backed_up: boolean
          backup_eligible: boolean
          created_at: string
          credential_id: string
          friendly_name: string
          id: string
          last_used_at: string | null
          public_key: string
          sign_count: number
          transports: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aaguid?: string | null
          attestation_type?: string
          backed_up?: boolean
          backup_eligible?: boolean
          created_at?: string
          credential_id: string
          friendly_name?: string
          id?: string
          last_used_at?: string | null
          public_key: string
          sign_count?: number
          transports?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          aaguid?: string | null
          attestation_type?: string
          backed_up?: boolean
          backup_eligible?: boolean
          created_at?: string
          credential_id?: string
          friendly_name?: string
          id?: string
          last_used_at?: string | null
          public_key?: string
          sign_count?: number
          transports?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'webauthn_credentials_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      email: { Args: Record<PropertyKey, never>; Returns: string }
      jwt: { Args: Record<PropertyKey, never>; Returns: Json }
      role: { Args: Record<PropertyKey, never>; Returns: string }
      uid: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      aal_level: 'aal1' | 'aal2' | 'aal3'
      code_challenge_method: 's256' | 'plain'
      factor_status: 'unverified' | 'verified'
      factor_type: 'totp' | 'webauthn' | 'phone' | 'recovery_code'
      oauth_authorization_status: 'pending' | 'approved' | 'denied' | 'expired'
      oauth_client_type: 'public' | 'confidential'
      oauth_registration_type: 'dynamic' | 'manual'
      oauth_response_type: 'code'
      one_time_token_type:
        | 'confirmation_token'
        | 'reauthentication_token'
        | 'recovery_token'
        | 'email_change_token_new'
        | 'email_change_token_current'
        | 'phone_change_token'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  cron: {
    Tables: {
      job: {
        Row: {
          active: boolean
          command: string
          database: string
          jobid: number
          jobname: string | null
          nodename: string
          nodeport: number
          schedule: string
          username: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          command: string
          database?: string
          jobid?: number
          jobname?: string | null
          nodename?: string
          nodeport?: number
          schedule: string
          username?: string
        }
        Update: {
          active?: boolean
          command?: string
          database?: string
          jobid?: number
          jobname?: string | null
          nodename?: string
          nodeport?: number
          schedule?: string
          username?: string
        }
        Relationships: []
      }
      job_run_details: {
        Row: {
          command: string | null
          database: string | null
          end_time: string | null
          job_pid: number | null
          jobid: number | null
          return_message: string | null
          runid: number
          start_time: string | null
          status: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          command?: string | null
          database?: string | null
          end_time?: string | null
          job_pid?: number | null
          jobid?: number | null
          return_message?: string | null
          runid?: number
          start_time?: string | null
          status?: string | null
          username?: string | null
        }
        Update: {
          command?: string | null
          database?: string | null
          end_time?: string | null
          job_pid?: number | null
          jobid?: number | null
          return_message?: string | null
          runid?: number
          start_time?: string | null
          status?: string | null
          username?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      alter_job: {
        Args: {
          active?: boolean
          command?: string
          database?: string
          job_id: number
          schedule?: string
          username?: string
        }
        Returns: undefined
      }
      schedule:
        | {
            Args: { command: string; job_name: string; schedule: string }
            Returns: number
          }
        | { Args: { command: string; schedule: string }; Returns: number }
      schedule_in_database: {
        Args: {
          active?: boolean
          command: string
          database: string
          job_name: string
          schedule: string
          username?: string
        }
        Returns: number
      }
      unschedule:
        | { Args: { job_id: number }; Returns: boolean }
        | { Args: { job_name: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  extensions: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      pg_stat_statements: {
        Row: {
          calls: number | null
          dbid: unknown
          jit_deform_count: number | null
          jit_deform_time: number | null
          jit_emission_count: number | null
          jit_emission_time: number | null
          jit_functions: number | null
          jit_generation_time: number | null
          jit_inlining_count: number | null
          jit_inlining_time: number | null
          jit_optimization_count: number | null
          jit_optimization_time: number | null
          local_blk_read_time: number | null
          local_blk_write_time: number | null
          local_blks_dirtied: number | null
          local_blks_hit: number | null
          local_blks_read: number | null
          local_blks_written: number | null
          max_exec_time: number | null
          max_plan_time: number | null
          mean_exec_time: number | null
          mean_plan_time: number | null
          min_exec_time: number | null
          min_plan_time: number | null
          minmax_stats_since: string | null
          plans: number | null
          query: string | null
          queryid: number | null
          rows: number | null
          shared_blk_read_time: number | null
          shared_blk_write_time: number | null
          shared_blks_dirtied: number | null
          shared_blks_hit: number | null
          shared_blks_read: number | null
          shared_blks_written: number | null
          stats_since: string | null
          stddev_exec_time: number | null
          stddev_plan_time: number | null
          temp_blk_read_time: number | null
          temp_blk_write_time: number | null
          temp_blks_read: number | null
          temp_blks_written: number | null
          toplevel: boolean | null
          total_exec_time: number | null
          total_plan_time: number | null
          userid: unknown
          wal_bytes: number | null
          wal_fpi: number | null
          wal_records: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      pg_stat_statements_info: {
        Row: {
          dealloc: number | null
          stats_reset: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      dearmor: { Args: { '': string }; Returns: string }
      gen_random_uuid: { Args: Record<PropertyKey, never>; Returns: string }
      gen_salt: { Args: { '': string }; Returns: string }
      pg_stat_statements: {
        Args: { showtext: boolean }
        Returns: Record<string, unknown>[]
      }
      pg_stat_statements_info: {
        Args: Record<PropertyKey, never>
        Returns: Record<string, unknown>
      }
      pg_stat_statements_reset: {
        Args: {
          dbid?: unknown
          minmax_only?: boolean
          queryid?: number
          userid?: unknown
        }
        Returns: string
      }
      pgp_armor_headers: {
        Args: { '': string }
        Returns: Record<string, unknown>[]
      }
      uuid_generate_v1: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_generate_v1mc: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_generate_v3: {
        Args: { name: string; namespace: string }
        Returns: string
      }
      uuid_generate_v4: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_generate_v5: {
        Args: { name: string; namespace: string }
        Returns: string
      }
      uuid_nil: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_ns_dns: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_ns_oid: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_ns_url: { Args: Record<PropertyKey, never>; Returns: string }
      uuid_ns_x500: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  graphql: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  net: {
    Tables: {
      _http_response: {
        Row: {
          content: string | null
          content_type: string | null
          created: string
          error_msg: string | null
          headers: Json | null
          id: number | null
          status_code: number | null
          timed_out: boolean | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          content_type?: string | null
          created?: string
          error_msg?: string | null
          headers?: Json | null
          id?: number | null
          status_code?: number | null
          timed_out?: boolean | null
        }
        Update: {
          content?: string | null
          content_type?: string | null
          created?: string
          error_msg?: string | null
          headers?: Json | null
          id?: number | null
          status_code?: number | null
          timed_out?: boolean | null
        }
        Relationships: []
      }
      http_request_queue: {
        Row: {
          body: string | null
          headers: Json | null
          id: number
          method: string
          timeout_milliseconds: number
          url: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          headers?: Json | null
          id?: number
          method: string
          timeout_milliseconds: number
          url: string
        }
        Update: {
          body?: string | null
          headers?: Json | null
          id?: number
          method?: string
          timeout_milliseconds?: number
          url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _await_response: { Args: { request_id: number }; Returns: boolean }
      _encode_url_with_params_array: {
        Args: { params_array: string[]; url: string }
        Returns: string
      }
      _http_collect_response: {
        Args: { async?: boolean; request_id: number }
        Returns: Database['net']['CompositeTypes']['http_response_result']
        SetofOptions: {
          from: '*'
          to: 'http_response_result'
          isOneToOne: true
          isSetofReturn: false
        }
      }
      _urlencode_string: { Args: { string: string }; Returns: string }
      check_worker_is_up: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      http_collect_response: {
        Args: { async?: boolean; request_id: number }
        Returns: Database['net']['CompositeTypes']['http_response_result']
        SetofOptions: {
          from: '*'
          to: 'http_response_result'
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_delete: {
        Args: {
          body?: Json
          headers?: Json
          params?: Json
          timeout_milliseconds?: number
          url: string
        }
        Returns: number
      }
      http_get: {
        Args: {
          headers?: Json
          params?: Json
          timeout_milliseconds?: number
          url: string
        }
        Returns: number
      }
      http_post: {
        Args: {
          body?: Json
          headers?: Json
          params?: Json
          timeout_milliseconds?: number
          url: string
        }
        Returns: number
      }
      wait_until_running: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      wake: { Args: Record<PropertyKey, never>; Returns: undefined }
      worker_restart: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      request_status: 'PENDING' | 'SUCCESS' | 'ERROR'
    }
    CompositeTypes: {
      http_response: {
        status_code: number | null
        headers: Json | null
        body: string | null
      }
      http_response_result: {
        status: Database['net']['Enums']['request_status'] | null
        message: string | null
        response: Database['net']['CompositeTypes']['http_response'] | null
      }
    }
  }
  pgbouncer: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_auth: {
        Args: { p_usename: string }
        Returns: {
          password: string
          username: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      bus_schedules: {
        Row: {
          company: string
          extra_times: NonNullable<Json>
          id: string
          route_from: string
          route_to: string
          times: string[]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company: string
          extra_times?: NonNullable<Json>
          id?: string
          route_from: string
          route_to: string
          times: string[]
          updated_at?: string | null
        }
        Update: {
          company?: string
          extra_times?: NonNullable<Json>
          id?: string
          route_from?: string
          route_to?: string
          times?: string[]
          updated_at?: string | null
        }
        Relationships: []
      }
      business_categories: {
        Row: {
          business_id: string
          category_id: string
          created_at: string
          is_primary: boolean
        }
        ComputedFields: never
        Insert: {
          business_id: string
          category_id: string
          created_at?: string
          is_primary?: boolean
        }
        Update: {
          business_id?: string
          category_id?: string
          created_at?: string
          is_primary?: boolean
        }
        Relationships: [
          {
            foreignKeyName: 'business_categories_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_categories_category_id_fkey'
            columns: ['category_id']
            referencedRelation: 'categories'
            referencedColumns: ['id']
          },
        ]
      }
      business_contacts: {
        Row: {
          business_id: string
          channel: string
          created_at: string
          device_id: string
          id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          channel: string
          created_at?: string
          device_id: string
          id?: string
          source: string
        }
        Update: {
          business_id?: string
          channel?: string
          created_at?: string
          device_id?: string
          id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_contacts_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_customers: {
        Row: {
          business_id: string
          created_at: string
          device_id: string
          id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          device_id: string
          id?: string
          token?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          device_id?: string
          id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_customers_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_feedback: {
        Row: {
          business_id: string
          coupon_id: string
          created_at: string
          id: string
          improve: string | null
          liked: string | null
          rating: number
        }
        ComputedFields: never
        Insert: {
          business_id: string
          coupon_id: string
          created_at?: string
          id?: string
          improve?: string | null
          liked?: string | null
          rating: number
        }
        Update: {
          business_id?: string
          coupon_id?: string
          created_at?: string
          id?: string
          improve?: string | null
          liked?: string | null
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: 'business_feedback_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_feedback_coupon_id_fkey'
            columns: ['coupon_id']
            referencedRelation: 'coupons'
            referencedColumns: ['id']
          },
        ]
      }
      business_hours: {
        Row: {
          business_id: string
          closes_at: string
          day_of_week: number
          id: string
          opens_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          closes_at: string
          day_of_week: number
          id?: string
          opens_at: string
        }
        Update: {
          business_id?: string
          closes_at?: string
          day_of_week?: number
          id?: string
          opens_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_hours_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_owner_contacts: {
        Row: {
          business_id: string
          owner: string | null
          owner_contact_note: string | null
          owner_phone: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          owner?: string | null
          owner_contact_note?: string | null
          owner_phone?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_id?: string
          owner?: string | null
          owner_contact_note?: string | null
          owner_phone?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'business_owner_contacts_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_owner_contacts_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_owners: {
        Row: {
          business_id: string
          created_at: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          profile_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_owners_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_owners_profile_id_fkey'
            columns: ['profile_id']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_photos: {
        Row: {
          business_id: string
          caption: string | null
          created_at: string
          id: string
          kind: string
          order_index: number
          url: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          caption?: string | null
          created_at?: string
          id?: string
          kind?: string
          order_index?: number
          url: string
        }
        Update: {
          business_id?: string
          caption?: string | null
          created_at?: string
          id?: string
          kind?: string
          order_index?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_photos_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_registrations: {
        Row: {
          address: string | null
          business_id: string | null
          business_name: string
          contact_name: string
          contact_phone: string | null
          created_at: string
          description: string | null
          giro: string | null
          hours_note: string | null
          id: string
          municipio: string
          notes: string | null
          offerings: string[]
          phone: string
          photo_paths: string[]
          social_url: string | null
          source: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_id?: string | null
          business_name: string
          contact_name: string
          contact_phone?: string | null
          created_at?: string
          description?: string | null
          giro?: string | null
          hours_note?: string | null
          id?: string
          municipio: string
          notes?: string | null
          offerings?: string[]
          phone: string
          photo_paths?: string[]
          social_url?: string | null
          source?: string | null
          status?: string
        }
        Update: {
          address?: string | null
          business_id?: string | null
          business_name?: string
          contact_name?: string
          contact_phone?: string | null
          created_at?: string
          description?: string | null
          giro?: string | null
          hours_note?: string | null
          id?: string
          municipio?: string
          notes?: string | null
          offerings?: string[]
          phone?: string
          photo_paths?: string[]
          social_url?: string | null
          source?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_registrations_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_reports: {
        Row: {
          business_id: string
          created_at: string
          device_id: string | null
          id: string
          note: string | null
          reason: Database['public']['Enums']['business_report_reason']
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          device_id?: string | null
          id?: string
          note?: string | null
          reason: Database['public']['Enums']['business_report_reason']
        }
        Update: {
          business_id?: string
          created_at?: string
          device_id?: string | null
          id?: string
          note?: string | null
          reason?: Database['public']['Enums']['business_report_reason']
        }
        Relationships: [
          {
            foreignKeyName: 'business_reports_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      business_service_option_groups: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          id: string
          max_select: number | null
          min_select: number
          name: string
          order_index: number
          service_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          max_select?: number | null
          min_select?: number
          name: string
          order_index?: number
          service_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          max_select?: number | null
          min_select?: number
          name?: string
          order_index?: number
          service_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'business_service_option_groups_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_option_groups_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_option_groups_service_id_fkey'
            columns: ['service_id']
            referencedRelation: 'business_services'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_option_groups_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_service_options: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          group_id: string
          id: string
          name: string
          order_index: number
          price_delta: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          group_id: string
          id?: string
          name: string
          order_index?: number
          price_delta?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          group_id?: string
          id?: string
          name?: string
          order_index?: number
          price_delta?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'business_service_options_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_options_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_options_group_id_fkey'
            columns: ['group_id']
            referencedRelation: 'business_service_option_groups'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_options_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_service_variants: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          order_index: number
          price: number
          service_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          order_index?: number
          price: number
          service_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          order_index?: number
          price?: number
          service_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'business_service_variants_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_variants_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_variants_service_id_fkey'
            columns: ['service_id']
            referencedRelation: 'business_services'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_service_variants_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_services: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          image_url: string | null
          is_published: boolean
          name: string
          order_index: number
          price: number | null
          section: string | null
          show_in_profile: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          name: string
          order_index?: number
          price?: number | null
          section?: string | null
          show_in_profile?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          name?: string
          order_index?: number
          price?: number | null
          section?: string | null
          show_in_profile?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'business_services_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_services_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'business_services_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      business_slug_history: {
        Row: {
          business_id: string
          id: string
          replaced_at: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          id?: string
          replaced_at?: string
          slug: string
        }
        Update: {
          business_id?: string
          id?: string
          replaced_at?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: 'business_slug_history_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      businesses: {
        Row: {
          accepts_orders: boolean
          address: string | null
          aliases: string[]
          category_id: string | null
          colonia: string | null
          created_at: string
          created_by: string | null
          data_source: string
          delivery_fee: number | null
          description: string | null
          facebook_url: string | null
          feedback_reward_active: boolean
          feedback_reward_benefit: string | null
          feedback_reward_days: number
          has_delivery: boolean
          id: string
          in_directory: boolean
          instagram_url: string | null
          is_active: boolean
          is_demo: boolean
          is_featured: boolean
          is_verified: boolean
          latitude: number | null
          location_accuracy_m: number | null
          longitude: number | null
          maps_url: string | null
          municipio: string
          name: string
          name_normalized: string | null
          offerings: string[]
          order_tracking: boolean
          phone: string
          phone_is_whatsapp: boolean
          photo_url: string | null
          promo_active: boolean
          promo_body: string | null
          promo_ends_at: string | null
          promo_title: string | null
          promo_updated_at: string | null
          schedule: string | null
          services_label: string | null
          slug: string
          stamp_card_active: boolean
          stamp_card_reward: string | null
          stamp_card_stamps_required: number | null
          updated_at: string
          updated_by: string | null
          verified_at: string | null
          whatsapp_phone: string | null
          is_food: boolean | null
        }
        ComputedFields: 'is_food'
        Insert: {
          accepts_orders?: boolean
          address?: string | null
          aliases?: string[]
          category_id?: string | null
          colonia?: string | null
          created_at?: string
          created_by?: string | null
          data_source?: string
          delivery_fee?: number | null
          description?: string | null
          facebook_url?: string | null
          feedback_reward_active?: boolean
          feedback_reward_benefit?: string | null
          feedback_reward_days?: number
          has_delivery?: boolean
          id?: string
          in_directory?: boolean
          instagram_url?: string | null
          is_active?: boolean
          is_demo?: boolean
          is_featured?: boolean
          is_verified?: boolean
          latitude?: number | null
          location_accuracy_m?: number | null
          longitude?: number | null
          maps_url?: string | null
          municipio?: string
          name: string
          name_normalized?: never
          offerings?: string[]
          order_tracking?: boolean
          phone: string
          phone_is_whatsapp?: boolean
          photo_url?: string | null
          promo_active?: boolean
          promo_body?: string | null
          promo_ends_at?: string | null
          promo_title?: string | null
          promo_updated_at?: string | null
          schedule?: string | null
          services_label?: string | null
          slug?: string
          stamp_card_active?: boolean
          stamp_card_reward?: string | null
          stamp_card_stamps_required?: number | null
          updated_at?: string
          updated_by?: string | null
          verified_at?: string | null
          whatsapp_phone?: string | null
        }
        Update: {
          accepts_orders?: boolean
          address?: string | null
          aliases?: string[]
          category_id?: string | null
          colonia?: string | null
          created_at?: string
          created_by?: string | null
          data_source?: string
          delivery_fee?: number | null
          description?: string | null
          facebook_url?: string | null
          feedback_reward_active?: boolean
          feedback_reward_benefit?: string | null
          feedback_reward_days?: number
          has_delivery?: boolean
          id?: string
          in_directory?: boolean
          instagram_url?: string | null
          is_active?: boolean
          is_demo?: boolean
          is_featured?: boolean
          is_verified?: boolean
          latitude?: number | null
          location_accuracy_m?: number | null
          longitude?: number | null
          maps_url?: string | null
          municipio?: string
          name?: string
          name_normalized?: never
          offerings?: string[]
          order_tracking?: boolean
          phone?: string
          phone_is_whatsapp?: boolean
          photo_url?: string | null
          promo_active?: boolean
          promo_body?: string | null
          promo_ends_at?: string | null
          promo_title?: string | null
          promo_updated_at?: string | null
          schedule?: string | null
          services_label?: string | null
          slug?: string
          stamp_card_active?: boolean
          stamp_card_reward?: string | null
          stamp_card_stamps_required?: number | null
          updated_at?: string
          updated_by?: string | null
          verified_at?: string | null
          whatsapp_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'businesses_category_id_fkey'
            columns: ['category_id']
            referencedRelation: 'categories'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'businesses_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'businesses_updated_by_fkey'
            columns: ['updated_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      categories: {
        Row: {
          aliases: string[]
          created_at: string
          icon: string | null
          id: string
          is_active: boolean
          name: string
          type: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          type: string
        }
        Update: {
          aliases?: string[]
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          type?: string
        }
        Relationships: []
      }
      coupons: {
        Row: {
          benefit: string
          business_id: string
          created_at: string
          device_id: string | null
          expires_at: string
          id: string
          redeemed_at: string | null
          source: string
          token: string
        }
        ComputedFields: never
        Insert: {
          benefit: string
          business_id: string
          created_at?: string
          device_id?: string | null
          expires_at: string
          id?: string
          redeemed_at?: string | null
          source: string
          token?: string
        }
        Update: {
          benefit?: string
          business_id?: string
          created_at?: string
          device_id?: string | null
          expires_at?: string
          id?: string
          redeemed_at?: string | null
          source?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: 'coupons_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      excluded_devices: {
        Row: {
          created_at: string
          device_id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          label: string
        }
        Update: {
          created_at?: string
          device_id?: string
          label?: string
        }
        Relationships: []
      }
      missing_business_reports: {
        Row: {
          created_at: string
          device_id: string | null
          id: string
          note: string | null
          query: string
          reviewed_at: string | null
          status: string
          typed: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id?: string | null
          id?: string
          note?: string | null
          query: string
          reviewed_at?: string | null
          status?: string
          typed: boolean
        }
        Update: {
          created_at?: string
          device_id?: string | null
          id?: string
          note?: string | null
          query?: string
          reviewed_at?: string | null
          status?: string
          typed?: boolean
        }
        Relationships: []
      }
      order_funnel_events: {
        Row: {
          business_id: string
          created_at: string
          device_id: string
          id: string
          item_count: number | null
          step: string
          total_cents: number | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          device_id: string
          id?: string
          item_count?: number | null
          step: string
          total_cents?: number | null
        }
        Update: {
          business_id?: string
          created_at?: string
          device_id?: string
          id?: string
          item_count?: number | null
          step?: string
          total_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'order_funnel_events_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      order_retention_runs: {
        Row: {
          id: number
          orders_purged: number
          ran_at: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          orders_purged: number
          ran_at?: string
        }
        Update: {
          id?: never
          orders_purged?: number
          ran_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          accepted_at: string | null
          business_id: string
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivered_at: string | null
          delivery_directions: string | null
          delivery_fee_cents: number | null
          delivery_lat: number | null
          delivery_lng: number | null
          delivery_references: string | null
          folio: string
          id: string
          items: NonNullable<Json>
          mode: string
          notify_error: string | null
          notify_status: string
          notify_updated_at: string | null
          on_the_way_at: string | null
          pays_with: string | null
          preparing_at: string | null
          rejected_at: string | null
          status: string
          subtotal_cents: number
          token: string
          total_cents: number
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          business_id: string
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_directions?: string | null
          delivery_fee_cents?: number | null
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_references?: string | null
          folio?: string
          id?: string
          items: NonNullable<Json>
          mode: string
          notify_error?: string | null
          notify_status?: string
          notify_updated_at?: string | null
          on_the_way_at?: string | null
          pays_with?: string | null
          preparing_at?: string | null
          rejected_at?: string | null
          status?: string
          subtotal_cents: number
          token?: string
          total_cents: number
        }
        Update: {
          accepted_at?: string | null
          business_id?: string
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_directions?: string | null
          delivery_fee_cents?: number | null
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_references?: string | null
          folio?: string
          id?: string
          items?: NonNullable<Json>
          mode?: string
          notify_error?: string | null
          notify_status?: string
          notify_updated_at?: string | null
          on_the_way_at?: string | null
          pays_with?: string | null
          preparing_at?: string | null
          rejected_at?: string | null
          status?: string
          subtotal_cents?: number
          token?: string
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: 'orders_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      physical_cards: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          customer_id: string | null
          id: string
          linked_at: string | null
          revoked_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          id?: string
          linked_at?: string | null
          revoked_at?: string | null
          token?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          id?: string
          linked_at?: string | null
          revoked_at?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: 'physical_cards_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'physical_cards_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'physical_cards_customer_fkey'
            columns: ['customer_id', 'business_id']
            referencedRelation: 'business_customers'
            referencedColumns: ['id', 'business_id']
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          municipio: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
          municipio?: string | null
          role?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          municipio?: string | null
          role?: string
        }
        Relationships: []
      }
      qr_scans: {
        Row: {
          business_id: string | null
          channel: string
          created_at: string
          id: string
          slug_at_scan: string | null
          src: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          business_id?: string | null
          channel: string
          created_at?: string
          id?: string
          slug_at_scan?: string | null
          src: string
          user_agent?: string | null
        }
        Update: {
          business_id?: string | null
          channel?: string
          created_at?: string
          id?: string
          slug_at_scan?: string | null
          src?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'qr_scans_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      search_events: {
        Row: {
          created_at: string
          device_id: string
          id: string
          query: string
          result_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          id?: string
          query: string
          result_count: number
        }
        Update: {
          created_at?: string
          device_id?: string
          id?: string
          query?: string
          result_count?: number
        }
        Relationships: []
      }
      search_result_taps: {
        Row: {
          business_id: string
          created_at: string
          device_id: string
          id: string
          query: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          device_id: string
          id?: string
          query: string
        }
        Update: {
          business_id?: string
          created_at?: string
          device_id?: string
          id?: string
          query?: string
        }
        Relationships: [
          {
            foreignKeyName: 'search_result_taps_business_id_fkey'
            columns: ['business_id']
            referencedRelation: 'businesses'
            referencedColumns: ['id']
          },
        ]
      }
      stamp_card_stamps: {
        Row: {
          card_id: string
          created_at: string
          customer_id: string
          id: string
          stamp_day: string
          stamped_by: string | null
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          customer_id: string
          id?: string
          stamp_day: string
          stamped_by?: string | null
        }
        Update: {
          card_id?: string
          created_at?: string
          customer_id?: string
          id?: string
          stamp_day?: string
          stamped_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'stamp_card_stamps_card_customer_fkey'
            columns: ['card_id', 'customer_id']
            referencedRelation: 'stamp_cards'
            referencedColumns: ['id', 'customer_id']
          },
          {
            foreignKeyName: 'stamp_card_stamps_stamped_by_fkey'
            columns: ['stamped_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      stamp_cards: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          redeemed_at: string | null
          redeemed_by: string | null
          reward: string
          stamps_required: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          reward: string
          stamps_required: number
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          reward?: string
          stamps_required?: number
        }
        Relationships: [
          {
            foreignKeyName: 'stamp_cards_customer_id_fkey'
            columns: ['customer_id']
            referencedRelation: 'business_customers'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'stamp_cards_redeemed_by_fkey'
            columns: ['redeemed_by']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_create_physical_cards: {
        Args: { p_business_id: string; p_count: number }
        Returns: {
          token: string
        }[]
      }
      admin_menu_qr_by_business: {
        Args: { p_now?: string; p_window_days?: number }
        Returns: {
          business_id: string
          business_name: string
          last_scan_at: string
          scans: number
          scans_prev: number
        }[]
      }
      admin_order_daily: {
        Args: { p_days?: number; p_now?: string }
        Returns: {
          day: string
          intents: number
          intents_cents: number
          menu_devices: number
        }[]
      }
      admin_order_funnel: {
        Args: { p_long_days?: number; p_now?: string; p_window_days?: number }
        Returns: {
          added: number
          added_prev: number
          business_id: string
          business_name: string
          checkout: number
          checkout_prev: number
          intents: number
          intents_cents: number
          intents_cents_long: number
          intents_cents_prev: number
          intents_long: number
          intents_prev: number
          viewed: number
          viewed_prev: number
          whatsapp: number
          whatsapp_prev: number
        }[]
      }
      admin_qr_scans_by_channel: {
        Args: { p_now?: string; p_window_days?: number }
        Returns: {
          channel: string
          scans: number
          scans_prev: number
        }[]
      }
      admin_top_zero_result_queries: {
        Args: { p_limit?: number; p_now?: string; p_window_days?: number }
        Returns: {
          query: string
          searches: number
        }[]
      }
      admin_weekly_metrics: {
        Args: { p_now?: string; p_weeks?: number; p_window_days?: number }
        Returns: {
          business_taps: number
          contacts: number
          contacts_app: number
          contacts_call: number
          contacts_landing: number
          contacts_maps: number
          contacts_whatsapp: number
          returning_devices: number
          searches: number
          unique_devices: number
          week_index: number
          zero_result_searches: number
        }[]
      }
      business_matches_term: {
        Args: {
          b: Omit<
            Database['public']['Tables']['businesses']['Row'],
            Database['public']['Tables']['businesses']['ComputedFields']
          >
          term: string
        }
        Returns: boolean
      }
      business_term_score: {
        Args: {
          b: Omit<
            Database['public']['Tables']['businesses']['Row'],
            Database['public']['Tables']['businesses']['ComputedFields']
          >
          term: string
        }
        Returns: number
      }
      businesses_open_now: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepts_orders: boolean
          address: string | null
          aliases: string[]
          category_id: string | null
          colonia: string | null
          created_at: string
          created_by: string | null
          data_source: string
          delivery_fee: number | null
          description: string | null
          facebook_url: string | null
          feedback_reward_active: boolean
          feedback_reward_benefit: string | null
          feedback_reward_days: number
          has_delivery: boolean
          id: string
          in_directory: boolean
          instagram_url: string | null
          is_active: boolean
          is_demo: boolean
          is_featured: boolean
          is_verified: boolean
          latitude: number | null
          location_accuracy_m: number | null
          longitude: number | null
          maps_url: string | null
          municipio: string
          name: string
          name_normalized: string | null
          offerings: string[]
          order_tracking: boolean
          phone: string
          phone_is_whatsapp: boolean
          photo_url: string | null
          promo_active: boolean
          promo_body: string | null
          promo_ends_at: string | null
          promo_title: string | null
          promo_updated_at: string | null
          schedule: string | null
          services_label: string | null
          slug: string
          stamp_card_active: boolean
          stamp_card_reward: string | null
          stamp_card_stamps_required: number | null
          updated_at: string
          updated_by: string | null
          verified_at: string | null
          whatsapp_phone: string | null
        }[]
        SetofOptions: {
          from: '*'
          to: 'businesses'
          isOneToOne: false
          isSetofReturn: true
        }
      }
      can_edit_business: {
        Args: { target_business_id: string }
        Returns: boolean
      }
      can_write_business_photo: {
        Args: { object_name: string }
        Returns: boolean
      }
      confirm_order_received: { Args: { p_token: string }; Returns: string }
      create_order: {
        Args: {
          p_business_id: string
          p_customer_name: string
          p_customer_phone: string
          p_delivery_directions?: string
          p_delivery_lat?: number
          p_delivery_lng?: number
          p_delivery_references?: string
          p_expected_total_cents: number
          p_items: Json
          p_mode: string
          p_pays_with?: string
        }
        Returns: string
      }
      get_card_entry: {
        Args: { p_token: string }
        Returns: {
          active_mechanic: string
          business_name: string
          business_slug: string
          status: string
        }[]
      }
      get_coupon: {
        Args: { p_token: string }
        Returns: {
          benefit: string
          business_name: string
          business_slug: string
          created_at: string
          expires_at: string
          redeemed_at: string
          server_now: string
          status: string
          valid_until: string
        }[]
      }
      get_or_create_stamp_card: {
        Args: { p_device_id: string; p_slug: string }
        Returns: string
      }
      get_order: {
        Args: { p_token: string }
        Returns: {
          accepted_at: string
          business_id: string
          created_at: string
          delivered_at: string
          delivery_fee_cents: number
          folio: string
          items: Json
          mode: string
          notify_status: string
          on_the_way_at: string
          preparing_at: string
          rejected_at: string
          status: string
          subtotal_cents: number
          total_cents: number
        }[]
      }
      get_stamp_card: {
        Args: { p_token: string }
        Returns: {
          business_name: string
          business_slug: string
          is_full: boolean
          last_redeemed_at: string
          last_redeemed_reward: string
          last_stamp_at: string
          program_active: boolean
          reward: string
          server_now: string
          stamps: number
          stamps_required: number
        }[]
      }
      immutable_unaccent: { Args: { '': string }; Returns: string }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_demo_business: { Args: { p_business_id: string }; Returns: boolean }
      is_food: {
        Args: {
          b: Omit<
            Database['public']['Tables']['businesses']['Row'],
            Database['public']['Tables']['businesses']['ComputedFields']
          >
        }
        Returns: boolean
      }
      is_in_directory: { Args: { p_business_id: string }; Returns: boolean }
      is_owner_of: { Args: { p_business_id: string }; Returns: boolean }
      is_search_stopword: { Args: { term: string }; Returns: boolean }
      is_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      link_physical_card: {
        Args: {
          p_customer_token?: string
          p_device_id: string
          p_token: string
        }
        Returns: string
      }
      new_order_folio: { Args: Record<PropertyKey, never>; Returns: string }
      notify_due_orders: { Args: Record<PropertyKey, never>; Returns: number }
      order_status_transition_ok: {
        Args: { p_from: string; p_to: string }
        Returns: boolean
      }
      owner_add_stamp: {
        Args: { p_operation_id?: string; p_token: string }
        Returns: {
          business_id: string
          business_name: string
          card_id: string
          daily_limit_applies: boolean
          is_full: boolean
          last_redeemed_at: string
          program_active: boolean
          reward: string
          stamped_today: boolean
          stamps: number
          stamps_required: number
        }[]
      }
      owner_business_snapshot: {
        Args: { p_business_id: string }
        Returns: Json
      }
      owner_businesses: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          name: string
          slug: string
        }[]
      }
      owner_get_stamp_card: {
        Args: { p_token: string }
        Returns: {
          business_id: string
          business_name: string
          card_id: string
          daily_limit_applies: boolean
          is_full: boolean
          last_redeemed_at: string
          program_active: boolean
          reward: string
          stamped_today: boolean
          stamps: number
          stamps_required: number
        }[]
      }
      owner_redeem_stamp_card: {
        Args: { p_card_id: string }
        Returns: {
          business_id: string
          business_name: string
          card_id: string
          daily_limit_applies: boolean
          is_full: boolean
          last_redeemed_at: string
          program_active: boolean
          reward: string
          stamped_today: boolean
          stamps: number
          stamps_required: number
        }[]
      }
      purge_order_customer_data: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      qr_scan_channel_from_src: { Args: { p_src: string }; Returns: string }
      qr_scan_is_bot: { Args: { p_user_agent: string }; Returns: boolean }
      redeem_coupon: {
        Args: { p_token: string }
        Returns: {
          benefit: string
          business_name: string
          business_slug: string
          created_at: string
          expires_at: string
          redeemed_at: string
          server_now: string
          status: string
          valid_until: string
        }[]
      }
      resolve_customer_token: {
        Args: { p_token: string }
        Returns: {
          business_id: string
          customer_id: string
          linked: boolean
        }[]
      }
      search_businesses: {
        Args: { search_query: string }
        Returns: {
          accepts_orders: boolean
          address: string | null
          aliases: string[]
          category_id: string | null
          colonia: string | null
          created_at: string
          created_by: string | null
          data_source: string
          delivery_fee: number | null
          description: string | null
          facebook_url: string | null
          feedback_reward_active: boolean
          feedback_reward_benefit: string | null
          feedback_reward_days: number
          has_delivery: boolean
          id: string
          in_directory: boolean
          instagram_url: string | null
          is_active: boolean
          is_demo: boolean
          is_featured: boolean
          is_verified: boolean
          latitude: number | null
          location_accuracy_m: number | null
          longitude: number | null
          maps_url: string | null
          municipio: string
          name: string
          name_normalized: string | null
          offerings: string[]
          order_tracking: boolean
          phone: string
          phone_is_whatsapp: boolean
          photo_url: string | null
          promo_active: boolean
          promo_body: string | null
          promo_ends_at: string | null
          promo_title: string | null
          promo_updated_at: string | null
          schedule: string | null
          services_label: string | null
          slug: string
          stamp_card_active: boolean
          stamp_card_reward: string | null
          stamp_card_stamps_required: number | null
          updated_at: string
          updated_by: string | null
          verified_at: string | null
          whatsapp_phone: string | null
        }[]
        SetofOptions: {
          from: '*'
          to: 'businesses'
          isOneToOne: false
          isSetofReturn: true
        }
      }
      set_order_status: {
        Args: { p_order_id: string; p_status: string }
        Returns: {
          changed: boolean
          status: string
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { '': string }; Returns: string[] }
      slug_is_reserved: { Args: { candidate: string }; Returns: boolean }
      slugify: { Args: { txt: string }; Returns: string }
      stamp_card_open_card: { Args: { p_customer_id: string }; Returns: string }
      stamp_card_owner_state: {
        Args: { p_customer_id: string }
        Returns: {
          business_id: string
          business_name: string
          card_id: string
          daily_limit_applies: boolean
          is_full: boolean
          last_redeemed_at: string
          program_active: boolean
          reward: string
          stamped_today: boolean
          stamps: number
          stamps_required: number
        }[]
      }
      submit_business_feedback: {
        Args: {
          p_device_id: string
          p_improve?: string
          p_liked?: string
          p_rating: number
          p_slug: string
        }
        Returns: string
      }
      suggest_categories: {
        Args: { search_query: string }
        Returns: {
          aliases: string[]
          business_count: number
          icon: string
          id: string
          name: string
          type: string
        }[]
      }
      sync_business_service_option_groups: {
        Args: { p_groups: Json; p_service_id: string }
        Returns: boolean
      }
      unaccent: { Args: { '': string }; Returns: string }
      unique_business_slug: {
        Args: { base: string; exclude_id?: string }
        Returns: string
      }
      user_municipio: { Args: Record<PropertyKey, never>; Returns: string }
      withdraw_order: { Args: { p_token: string }; Returns: string }
    }
    Enums: {
      business_report_reason: 'cerrado' | 'datos_incorrectos' | 'duplicado' | 'spam' | 'otro'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  realtime: {
    Tables: {
      messages: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages_2026_12_17: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages_2026_12_18: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages_2026_12_19: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages_2026_12_20: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages_2026_12_21: {
        Row: {
          binary_payload: string | null
          event: string | null
          extension: string
          id: string
          inserted_at: string
          payload: Json | null
          private: boolean | null
          skip_broadcast: boolean
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          binary_payload?: string | null
          event?: string | null
          extension: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic: string
          updated_at?: string
        }
        Update: {
          binary_payload?: string | null
          event?: string | null
          extension?: string
          id?: string
          inserted_at?: string
          payload?: Json | null
          private?: boolean | null
          skip_broadcast?: boolean
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      schema_migrations: {
        Row: {
          inserted_at: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          inserted_at?: string | null
          version: number
        }
        Update: {
          inserted_at?: string | null
          version?: number
        }
        Relationships: []
      }
      subscription: {
        Row: {
          action_filter: string | null
          claims: NonNullable<Json>
          claims_role: unknown
          created_at: string
          entity: unknown
          filters: Database['realtime']['CompositeTypes']['user_defined_filter'][]
          id: number
          selected_columns: string[] | null
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          action_filter?: string | null
          claims: NonNullable<Json>
          claims_role?: never
          created_at?: string
          entity: unknown
          filters?: Database['realtime']['CompositeTypes']['user_defined_filter'][]
          id?: never
          selected_columns?: string[] | null
          subscription_id: string
        }
        Update: {
          action_filter?: string | null
          claims?: NonNullable<Json>
          claims_role?: never
          created_at?: string
          entity?: unknown
          filters?: Database['realtime']['CompositeTypes']['user_defined_filter'][]
          id?: never
          selected_columns?: string[] | null
          subscription_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_rls: {
        Args: { max_record_bytes?: number; wal: Json }
        Returns: Database['realtime']['CompositeTypes']['wal_rls'][]
        SetofOptions: {
          from: '*'
          to: 'wal_rls'
          isOneToOne: false
          isSetofReturn: true
        }
      }
      broadcast_changes: {
        Args: {
          event_name: string
          level?: string
          new: Record<string, unknown>
          old: Record<string, unknown>
          operation: string
          table_name: string
          table_schema: string
          topic_name: string
        }
        Returns: undefined
      }
      build_prepared_statement_sql: {
        Args: {
          columns: Database['realtime']['CompositeTypes']['wal_column'][]
          entity: unknown
          prepared_statement_name: string
        }
        Returns: string
      }
      cast: { Args: { type_: unknown; val: string }; Returns: Json }
      check_equality_op:
        | {
            Args: {
              op: Database['realtime']['Enums']['equality_op']
              type_: unknown
              val_1: string
              val_2: string
            }
            Returns: boolean
          }
        | {
            Args: {
              negate: boolean
              op: Database['realtime']['Enums']['equality_op']
              type_: unknown
              val_1: string
              val_2: string
            }
            Returns: boolean
          }
      is_visible_through_filters: {
        Args: {
          columns: Database['realtime']['CompositeTypes']['wal_column'][]
          filters: Database['realtime']['CompositeTypes']['user_defined_filter'][]
        }
        Returns: boolean
      }
      list_changes: {
        Args: {
          max_changes: number
          max_record_bytes: number
          publication: unknown
          slot_name: unknown
        }
        Returns: {
          errors: string[]
          is_rls_enabled: boolean
          slot_changes_count: number
          subscription_ids: string[]
          wal: Json
        }[]
      }
      list_changes_sync: {
        Args: {
          max_changes: number
          max_record_bytes: number
          publication: unknown
          slot_name: unknown
        }
        Returns: {
          errors: string[]
          is_rls_enabled: boolean
          slot_changes_count: number
          subscription_ids: string[]
          wal: Json
        }[]
      }
      quote_wal2json: { Args: { entity: unknown }; Returns: string }
      send: {
        Args: { event: string; payload: Json; private?: boolean; topic: string }
        Returns: undefined
      }
      send_binary: {
        Args: {
          event: string
          payload: string
          private?: boolean
          topic: string
        }
        Returns: undefined
      }
      settled_changes: {
        Args: { max_changes: number; opts: string[]; slot_name: unknown }
        Returns: {
          data: string
          lsn: unknown
          xid: unknown
        }[]
      }
      to_regrole: { Args: { role_name: string }; Returns: unknown }
      topic: { Args: Record<PropertyKey, never>; Returns: string }
      wal2json_escape_identifier: { Args: { name: string }; Returns: string }
    }
    Enums: {
      action: 'INSERT' | 'UPDATE' | 'DELETE' | 'TRUNCATE' | 'ERROR'
      equality_op:
        | 'eq'
        | 'neq'
        | 'lt'
        | 'lte'
        | 'gt'
        | 'gte'
        | 'in'
        | 'like'
        | 'ilike'
        | 'is'
        | 'match'
        | 'imatch'
        | 'isdistinct'
    }
    CompositeTypes: {
      user_defined_filter: {
        column_name: string | null
        op: Database['realtime']['Enums']['equality_op'] | null
        value: string | null
        negate: boolean | null
      }
      wal_column: {
        name: string | null
        type_name: string | null
        type_oid: unknown
        value: Json | null
        is_pkey: boolean | null
        is_selectable: boolean | null
      }
      wal_rls: {
        wal: Json | null
        is_rls_enabled: boolean | null
        subscription_ids: string[] | null
        errors: string[] | null
      }
    }
  }
  storage: {
    Tables: {
      buckets: {
        Row: {
          allowed_mime_types: string[] | null
          avif_autodetection: boolean | null
          created_at: string | null
          file_size_limit: number | null
          id: string
          lifecycle_configuration: Json | null
          lifecycle_configuration_generation: string | null
          name: string
          owner: string | null
          owner_id: string | null
          public: boolean | null
          type: Database['storage']['Enums']['buckettype']
          updated_at: string | null
          versioning_status: string
        }
        ComputedFields: never
        Insert: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id: string
          lifecycle_configuration?: Json | null
          lifecycle_configuration_generation?: string | null
          name: string
          owner?: string | null
          owner_id?: string | null
          public?: boolean | null
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string | null
          versioning_status?: string
        }
        Update: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id?: string
          lifecycle_configuration?: Json | null
          lifecycle_configuration_generation?: string | null
          name?: string
          owner?: string | null
          owner_id?: string | null
          public?: boolean | null
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string | null
          versioning_status?: string
        }
        Relationships: []
      }
      buckets_analytics: {
        Row: {
          created_at: string
          deleted_at: string | null
          format: string
          id: string
          name: string
          type: Database['storage']['Enums']['buckettype']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          format?: string
          id?: string
          name: string
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          format?: string
          id?: string
          name?: string
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string
        }
        Relationships: []
      }
      buckets_vectors: {
        Row: {
          created_at: string
          id: string
          type: Database['storage']['Enums']['buckettype']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          type?: Database['storage']['Enums']['buckettype']
          updated_at?: string
        }
        Relationships: []
      }
      iceberg_namespaces: {
        Row: {
          bucket_name: string
          catalog_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bucket_name: string
          catalog_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          bucket_name?: string
          catalog_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'iceberg_namespaces_catalog_id_fkey'
            columns: ['catalog_id']
            referencedRelation: 'buckets_analytics'
            referencedColumns: ['id']
          },
        ]
      }
      iceberg_tables: {
        Row: {
          bucket_name: string
          catalog_id: string
          created_at: string
          id: string
          location: string
          name: string
          namespace_id: string
          remote_table_id: string | null
          shard_id: string | null
          shard_key: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bucket_name: string
          catalog_id: string
          created_at?: string
          id?: string
          location: string
          name: string
          namespace_id: string
          remote_table_id?: string | null
          shard_id?: string | null
          shard_key?: string | null
          updated_at?: string
        }
        Update: {
          bucket_name?: string
          catalog_id?: string
          created_at?: string
          id?: string
          location?: string
          name?: string
          namespace_id?: string
          remote_table_id?: string | null
          shard_id?: string | null
          shard_key?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'iceberg_tables_catalog_id_fkey'
            columns: ['catalog_id']
            referencedRelation: 'buckets_analytics'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'iceberg_tables_namespace_id_fkey'
            columns: ['namespace_id']
            referencedRelation: 'iceberg_namespaces'
            referencedColumns: ['id']
          },
        ]
      }
      migrations: {
        Row: {
          executed_at: string | null
          hash: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          executed_at?: string | null
          hash: string
          id: number
          name: string
        }
        Update: {
          executed_at?: string | null
          hash?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      objects: {
        Row: {
          archived_at: string | null
          bucket_id: string | null
          created_at: string | null
          id: string
          is_delete_marker: boolean
          is_versioned: boolean
          last_accessed_at: string | null
          metadata: Json | null
          name: string | null
          owner: string | null
          owner_id: string | null
          path_tokens: string[] | null
          updated_at: string | null
          user_metadata: Json | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          is_delete_marker?: boolean
          is_versioned?: boolean
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          owner_id?: string | null
          path_tokens?: never
          updated_at?: string | null
          user_metadata?: Json | null
          version?: string | null
        }
        Update: {
          archived_at?: string | null
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          is_delete_marker?: boolean
          is_versioned?: boolean
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          owner_id?: string | null
          path_tokens?: never
          updated_at?: string | null
          user_metadata?: Json | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'objects_bucketId_fkey'
            columns: ['bucket_id']
            referencedRelation: 'buckets'
            referencedColumns: ['id']
          },
        ]
      }
      s3_multipart_uploads: {
        Row: {
          bucket_id: string
          created_at: string
          id: string
          in_progress_size: number
          key: string
          metadata: Json | null
          owner_id: string | null
          upload_signature: string
          user_metadata: Json | null
          version: string
        }
        ComputedFields: never
        Insert: {
          bucket_id: string
          created_at?: string
          id: string
          in_progress_size?: number
          key: string
          metadata?: Json | null
          owner_id?: string | null
          upload_signature: string
          user_metadata?: Json | null
          version: string
        }
        Update: {
          bucket_id?: string
          created_at?: string
          id?: string
          in_progress_size?: number
          key?: string
          metadata?: Json | null
          owner_id?: string | null
          upload_signature?: string
          user_metadata?: Json | null
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: 's3_multipart_uploads_bucket_id_fkey'
            columns: ['bucket_id']
            referencedRelation: 'buckets'
            referencedColumns: ['id']
          },
        ]
      }
      s3_multipart_uploads_parts: {
        Row: {
          bucket_id: string
          created_at: string
          etag: string
          id: string
          key: string
          owner_id: string | null
          part_number: number
          size: number
          upload_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          bucket_id: string
          created_at?: string
          etag: string
          id?: string
          key: string
          owner_id?: string | null
          part_number: number
          size?: number
          upload_id: string
          version: string
        }
        Update: {
          bucket_id?: string
          created_at?: string
          etag?: string
          id?: string
          key?: string
          owner_id?: string | null
          part_number?: number
          size?: number
          upload_id?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: 's3_multipart_uploads_parts_bucket_id_fkey'
            columns: ['bucket_id']
            referencedRelation: 'buckets'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 's3_multipart_uploads_parts_upload_id_fkey'
            columns: ['upload_id']
            referencedRelation: 's3_multipart_uploads'
            referencedColumns: ['id']
          },
        ]
      }
      vector_indexes: {
        Row: {
          bucket_id: string
          created_at: string
          data_type: string
          dimension: number
          distance_metric: string
          id: string
          metadata_configuration: Json | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bucket_id: string
          created_at?: string
          data_type: string
          dimension: number
          distance_metric: string
          id?: string
          metadata_configuration?: Json | null
          name: string
          updated_at?: string
        }
        Update: {
          bucket_id?: string
          created_at?: string
          data_type?: string
          dimension?: number
          distance_metric?: string
          id?: string
          metadata_configuration?: Json | null
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'vector_indexes_bucket_id_fkey'
            columns: ['bucket_id']
            referencedRelation: 'buckets_vectors'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      allow_any_operation: {
        Args: { expected_operations: string[] }
        Returns: boolean
      }
      allow_only_operation: {
        Args: { expected_operation: string }
        Returns: boolean
      }
      can_insert_object: {
        Args: { bucketid: string; metadata: Json; name: string; owner: string }
        Returns: undefined
      }
      extension: { Args: { name: string }; Returns: string }
      filename: { Args: { name: string }; Returns: string }
      foldername: { Args: { name: string }; Returns: string[] }
      get_common_prefix: {
        Args: { p_delimiter: string; p_key: string; p_prefix: string }
        Returns: string
      }
      get_size_by_bucket: {
        Args: { delete_markers?: string; noncurrent_versions?: string }
        Returns: {
          bucket_id: string
          size: number
        }[]
      }
      list_multipart_uploads_with_delimiter: {
        Args: {
          bucket_id: string
          delimiter_param: string
          max_keys?: number
          next_key_token?: string
          next_upload_token?: string
          prefix_param: string
          raw_prefix_param?: string
        }
        Returns: {
          created_at: string
          id: string
          key: string
        }[]
      }
      list_objects_with_delimiter: {
        Args: {
          _bucket_id: string
          delete_markers?: string
          delimiter_param: string
          max_keys?: number
          next_token?: string
          next_token_archived_at?: string
          next_token_version?: string
          noncurrent_versions?: string
          prefix_param: string
          sort_order?: string
          start_after?: string
        }
        Returns: {
          archived_at: string
          created_at: string
          id: string
          is_delete_marker: boolean
          is_versioned: boolean
          last_accessed_at: string
          metadata: Json
          name: string
          updated_at: string
          version: string
        }[]
      }
      operation: { Args: Record<PropertyKey, never>; Returns: string }
      search: {
        Args: {
          bucketname: string
          delete_markers?: string
          levels?: number
          limits?: number
          noncurrent_versions?: string
          offsets?: number
          prefix: string
          search?: string
          sortcolumn?: string
          sortorder?: string
        }
        Returns: {
          archived_at: string
          created_at: string
          id: string
          is_delete_marker: boolean
          is_versioned: boolean
          last_accessed_at: string
          metadata: Json
          name: string
          updated_at: string
          version: string
        }[]
      }
      search_by_timestamp: {
        Args: {
          delete_markers?: string
          noncurrent_versions?: string
          p_bucket_id: string
          p_level: number
          p_limit: number
          p_prefix: string
          p_sort_column: string
          p_sort_column_after: string
          p_sort_order: string
          p_start_after: string
          p_start_after_version?: string
        }
        Returns: {
          archived_at: string
          created_at: string
          id: string
          is_delete_marker: boolean
          is_versioned: boolean
          key: string
          last_accessed_at: string
          metadata: Json
          name: string
          updated_at: string
          version: string
        }[]
      }
      search_v2: {
        Args: {
          bucket_name: string
          delete_markers?: string
          levels?: number
          limits?: number
          noncurrent_versions?: string
          prefix: string
          sort_column?: string
          sort_column_after?: string
          sort_order?: string
          start_after?: string
          start_after_archived_at?: string
          start_after_is_continuation?: boolean
          start_after_version?: string
        }
        Returns: {
          archived_at: string
          created_at: string
          id: string
          is_delete_marker: boolean
          is_versioned: boolean
          key: string
          last_accessed_at: string
          metadata: Json
          name: string
          updated_at: string
          version: string
        }[]
      }
    }
    Enums: {
      buckettype: 'STANDARD' | 'ANALYTICS' | 'VECTOR'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  supabase_functions: {
    Tables: {
      hooks: {
        Row: {
          created_at: string
          hook_name: string
          hook_table_id: number
          id: number
          request_id: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hook_name: string
          hook_table_id: number
          id?: number
          request_id?: number | null
        }
        Update: {
          created_at?: string
          hook_name?: string
          hook_table_id?: number
          id?: number
          request_id?: number | null
        }
        Relationships: []
      }
      migrations: {
        Row: {
          inserted_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          inserted_at?: string
          version: string
        }
        Update: {
          inserted_at?: string
          version?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  supabase_migrations: {
    Tables: {
      schema_migrations: {
        Row: {
          name: string | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          name?: string | null
          statements?: string[] | null
          version: string
        }
        Update: {
          name?: string | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  vault: {
    Tables: {
      secrets: {
        Row: {
          created_at: string
          description: string
          id: string
          key_id: string | null
          name: string | null
          nonce: string | null
          secret: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          key_id?: string | null
          name?: string | null
          nonce?: string | null
          secret: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          key_id?: string | null
          name?: string | null
          nonce?: string | null
          secret?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      decrypted_secrets: {
        Row: {
          created_at: string | null
          decrypted_secret: string | null
          description: string | null
          id: string | null
          key_id: string | null
          name: string | null
          nonce: string | null
          secret: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          decrypted_secret?: never
          description?: string | null
          id?: string | null
          key_id?: string | null
          name?: string | null
          nonce?: string | null
          secret?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          decrypted_secret?: never
          description?: string | null
          id?: string | null
          key_id?: string | null
          name?: string | null
          nonce?: string | null
          secret?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _crypto_aead_det_decrypt: {
        Args: {
          additional: string
          context?: string
          key_id: number
          message: string
          nonce?: string
        }
        Returns: string
      }
      _crypto_aead_det_encrypt: {
        Args: {
          additional: string
          context?: string
          key_id: number
          message: string
          nonce?: string
        }
        Returns: string
      }
      _crypto_aead_det_noncegen: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      create_secret: {
        Args: {
          new_description?: string
          new_key_id?: string
          new_name?: string
          new_secret: string
        }
        Returns: string
      }
      update_secret: {
        Args: {
          new_description?: string
          new_key_id?: string
          new_name?: string
          new_secret?: string
          secret_id: string
        }
        Returns: undefined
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

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  _realtime: {
    Enums: {},
  },
  auth: {
    Enums: {
      aal_level: ['aal1', 'aal2', 'aal3'],
      code_challenge_method: ['s256', 'plain'],
      factor_status: ['unverified', 'verified'],
      factor_type: ['totp', 'webauthn', 'phone', 'recovery_code'],
      oauth_authorization_status: ['pending', 'approved', 'denied', 'expired'],
      oauth_client_type: ['public', 'confidential'],
      oauth_registration_type: ['dynamic', 'manual'],
      oauth_response_type: ['code'],
      one_time_token_type: [
        'confirmation_token',
        'reauthentication_token',
        'recovery_token',
        'email_change_token_new',
        'email_change_token_current',
        'phone_change_token',
      ],
    },
  },
  cron: {
    Enums: {},
  },
  extensions: {
    Enums: {},
  },
  graphql: {
    Enums: {},
  },
  graphql_public: {
    Enums: {},
  },
  net: {
    Enums: {
      request_status: ['PENDING', 'SUCCESS', 'ERROR'],
    },
  },
  pgbouncer: {
    Enums: {},
  },
  public: {
    Enums: {
      business_report_reason: ['cerrado', 'datos_incorrectos', 'duplicado', 'spam', 'otro'],
    },
  },
  realtime: {
    Enums: {
      action: ['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'ERROR'],
      equality_op: [
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'in',
        'like',
        'ilike',
        'is',
        'match',
        'imatch',
        'isdistinct',
      ],
    },
  },
  storage: {
    Enums: {
      buckettype: ['STANDARD', 'ANALYTICS', 'VECTOR'],
    },
  },
  supabase_functions: {
    Enums: {},
  },
  supabase_migrations: {
    Enums: {},
  },
  vault: {
    Enums: {},
  },
} as const
