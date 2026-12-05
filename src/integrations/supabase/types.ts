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
      class_quizzes: {
        Row: {
          bank_id: string | null
          bonus_questions: string[]
          closed_at: string | null
          created_at: string
          duration_sec: number
          entry_window_sec: number | null
          given: string | null
          id: string
          questions: NonNullable<Json>
          results_released: boolean
          school_id: string
          sections: string[]
          selected_codes: string[] | null
          status: string
          stream: string
          subject: string
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          bonus_questions?: string[]
          closed_at?: string | null
          created_at?: string
          duration_sec?: number
          entry_window_sec?: number | null
          given?: string | null
          id?: string
          questions?: NonNullable<Json>
          results_released?: boolean
          school_id?: string
          sections?: string[]
          selected_codes?: string[] | null
          status?: string
          stream: string
          subject: string
          teacher_id: string
          title: string
        }
        Update: {
          bank_id?: string | null
          bonus_questions?: string[]
          closed_at?: string | null
          created_at?: string
          duration_sec?: number
          entry_window_sec?: number | null
          given?: string | null
          id?: string
          questions?: NonNullable<Json>
          results_released?: boolean
          school_id?: string
          sections?: string[]
          selected_codes?: string[] | null
          status?: string
          stream?: string
          subject?: string
          teacher_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_quizzes_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_attempts: {
        Row: {
          answers: NonNullable<Json>
          bank_id: string
          bonus_questions: string[]
          current_question: number
          deadline_at: string | null
          id: string
          last_seen_at: string | null
          pause_reason: string | null
          paused_at: string | null
          practice: boolean
          results_reset_at: string | null
          round: number
          school_id: string
          score: number | null
          started_at: string
          status: string
          student_code: string
          submitted_at: string | null
          total: number | null
          violations: number
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          bank_id: string
          bonus_questions?: string[]
          current_question?: number
          deadline_at?: string | null
          id?: string
          last_seen_at?: string | null
          pause_reason?: string | null
          paused_at?: string | null
          practice?: boolean
          results_reset_at?: string | null
          round: number
          school_id?: string
          score?: number | null
          started_at?: string
          status?: string
          student_code: string
          submitted_at?: string | null
          total?: number | null
          violations?: number
        }
        Update: {
          answers?: NonNullable<Json>
          bank_id?: string
          bonus_questions?: string[]
          current_question?: number
          deadline_at?: string | null
          id?: string
          last_seen_at?: string | null
          pause_reason?: string | null
          paused_at?: string | null
          practice?: boolean
          results_reset_at?: string | null
          round?: number
          school_id?: string
          score?: number | null
          started_at?: string
          status?: string
          student_code?: string
          submitted_at?: string | null
          total?: number | null
          violations?: number
        }
        Relationships: [
          {
            foreignKeyName: "exam_attempts_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "question_banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_attempts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_attempts_student_code_fkey"
            columns: ["student_code"]
            isOneToOne: false
            referencedRelation: "registered_students"
            referencedColumns: ["student_code"]
          },
        ]
      }
      exam_events: {
        Row: {
          bank_id: string | null
          created_at: string
          dismissed_at: string | null
          id: string
          kind: string
          message: string
          question_id: string | null
          round: number | null
          school_id: string
          student_code: string
          teacher_dismissed_at: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          created_at?: string
          dismissed_at?: string | null
          id?: string
          kind: string
          message: string
          question_id?: string | null
          round?: number | null
          school_id?: string
          student_code: string
          teacher_dismissed_at?: string | null
          teacher_id?: string | null
        }
        Update: {
          bank_id?: string | null
          created_at?: string
          dismissed_at?: string | null
          id?: string
          kind?: string
          message?: string
          question_id?: string | null
          round?: number | null
          school_id?: string
          student_code?: string
          teacher_dismissed_at?: string | null
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exam_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_rounds: {
        Row: {
          archived_at: string | null
          round: number
          school_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          round: number
          school_id?: string
        }
        Update: {
          archived_at?: string | null
          round?: number
          school_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_rounds_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_settings: {
        Row: {
          active_bank_id: string | null
          auto_close: boolean
          auto_completed: boolean
          auto_schedule: boolean
          current_round: number
          duration_sec: number
          ends_at: string | null
          exam_live: boolean
          expected_concurrency: number | null
          extension_sec: number
          hidden_staff_roles: string[]
          id: number
          practice_mode: boolean
          registration_code: string | null
          registration_open: boolean
          results_published: boolean
          room_codes: NonNullable<Json>
          sat_enabled: boolean
          scheduled_close: string | null
          scheduled_start: string | null
          school_id: string
          selected_student_codes: string[] | null
          social_bank_id: string | null
          updated_at: string
          exam_everyone_finished: boolean | null
        }
        ComputedFields: "exam_everyone_finished"
        Insert: {
          active_bank_id?: string | null
          auto_close?: boolean
          auto_completed?: boolean
          auto_schedule?: boolean
          current_round?: number
          duration_sec?: number
          ends_at?: string | null
          exam_live?: boolean
          expected_concurrency?: number | null
          extension_sec?: number
          hidden_staff_roles?: string[]
          id?: number
          practice_mode?: boolean
          registration_code?: string | null
          registration_open?: boolean
          results_published?: boolean
          room_codes?: NonNullable<Json>
          sat_enabled?: boolean
          scheduled_close?: string | null
          scheduled_start?: string | null
          school_id?: string
          selected_student_codes?: string[] | null
          social_bank_id?: string | null
          updated_at?: string
        }
        Update: {
          active_bank_id?: string | null
          auto_close?: boolean
          auto_completed?: boolean
          auto_schedule?: boolean
          current_round?: number
          duration_sec?: number
          ends_at?: string | null
          exam_live?: boolean
          expected_concurrency?: number | null
          extension_sec?: number
          hidden_staff_roles?: string[]
          id?: number
          practice_mode?: boolean
          registration_code?: string | null
          registration_open?: boolean
          results_published?: boolean
          room_codes?: NonNullable<Json>
          sat_enabled?: boolean
          scheduled_close?: string | null
          scheduled_start?: string | null
          school_id?: string
          selected_student_codes?: string[] | null
          social_bank_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_settings_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_settings_social_bank_id_fkey"
            columns: ["social_bank_id"]
            isOneToOne: false
            referencedRelation: "question_banks"
            referencedColumns: ["id"]
          },
        ]
      }
      question_banks: {
        Row: {
          created_at: string
          given: string | null
          id: string
          questions: NonNullable<Json>
          school_id: string
          status: string
          subject: string
          target_stream: string | null
          teacher_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          given?: string | null
          id?: string
          questions?: NonNullable<Json>
          school_id?: string
          status?: string
          subject: string
          target_stream?: string | null
          teacher_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          given?: string | null
          id?: string
          questions?: NonNullable<Json>
          school_id?: string
          status?: string
          subject?: string
          target_stream?: string | null
          teacher_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_banks_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_banks_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "school_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          blocked_at: string | null
          current_question: number
          deadline_at: string
          id: string
          last_seen_at: string | null
          quiz_id: string
          school_id: string
          score: number | null
          started_at: string
          status: string
          student_code: string
          submitted_at: string | null
          total: number | null
          violations: number
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          blocked_at?: string | null
          current_question?: number
          deadline_at: string
          id?: string
          last_seen_at?: string | null
          quiz_id: string
          school_id?: string
          score?: number | null
          started_at?: string
          status?: string
          student_code: string
          submitted_at?: string | null
          total?: number | null
          violations?: number
        }
        Update: {
          answers?: NonNullable<Json>
          blocked_at?: string | null
          current_question?: number
          deadline_at?: string
          id?: string
          last_seen_at?: string | null
          quiz_id?: string
          school_id?: string
          score?: number | null
          started_at?: string
          status?: string
          student_code?: string
          submitted_at?: string | null
          total?: number | null
          violations?: number
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "class_quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_attempts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_attempts_student_code_fkey"
            columns: ["student_code"]
            isOneToOne: false
            referencedRelation: "registered_students"
            referencedColumns: ["student_code"]
          },
        ]
      }
      quiz_entry_permissions: {
        Row: {
          granted_at: string
          quiz_id: string
          school_id: string
          student_code: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          quiz_id: string
          school_id?: string
          student_code: string
        }
        Update: {
          granted_at?: string
          quiz_id?: string
          school_id?: string
          student_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_entry_permissions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "class_quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_entry_permissions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_entry_permissions_student_code_fkey"
            columns: ["student_code"]
            isOneToOne: false
            referencedRelation: "registered_students"
            referencedColumns: ["student_code"]
          },
        ]
      }
      quiz_requests: {
        Row: {
          created_at: string
          dismissed_at: string | null
          id: string
          kind: string
          message: string
          question_id: string | null
          quiz_id: string
          school_id: string
          student_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dismissed_at?: string | null
          id?: string
          kind: string
          message: string
          question_id?: string | null
          quiz_id: string
          school_id?: string
          student_code: string
        }
        Update: {
          created_at?: string
          dismissed_at?: string | null
          id?: string
          kind?: string
          message?: string
          question_id?: string | null
          quiz_id?: string
          school_id?: string
          student_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_requests_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "class_quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_requests_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      registered_students: {
        Row: {
          client_kind: string | null
          client_version: string | null
          created_at: string
          face_verified: boolean
          full_name: string
          gender: string
          grade: string
          id: string
          last_ping_at: string | null
          photo_path: string
          pin_failures: number
          pin_locked_until: string | null
          results_pin_hash: string | null
          roster_id: string | null
          school_id: string
          section: string
          session_seen_at: string | null
          session_token: string | null
          stream: string
          student_code: string
          web_bypass_until: string | null
          web_permission_expires_at: string | null
          web_permission_hash: string | null
        }
        ComputedFields: never
        Insert: {
          client_kind?: string | null
          client_version?: string | null
          created_at?: string
          face_verified?: boolean
          full_name: string
          gender: string
          grade?: string
          id?: string
          last_ping_at?: string | null
          photo_path: string
          pin_failures?: number
          pin_locked_until?: string | null
          results_pin_hash?: string | null
          roster_id?: string | null
          school_id?: string
          section: string
          session_seen_at?: string | null
          session_token?: string | null
          stream: string
          student_code: string
          web_bypass_until?: string | null
          web_permission_expires_at?: string | null
          web_permission_hash?: string | null
        }
        Update: {
          client_kind?: string | null
          client_version?: string | null
          created_at?: string
          face_verified?: boolean
          full_name?: string
          gender?: string
          grade?: string
          id?: string
          last_ping_at?: string | null
          photo_path?: string
          pin_failures?: number
          pin_locked_until?: string | null
          results_pin_hash?: string | null
          roster_id?: string | null
          school_id?: string
          section?: string
          session_seen_at?: string | null
          session_token?: string | null
          stream?: string
          student_code?: string
          web_bypass_until?: string | null
          web_permission_expires_at?: string | null
          web_permission_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registered_students_roster_id_fkey"
            columns: ["roster_id"]
            isOneToOne: false
            referencedRelation: "school_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registered_students_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      round_results: {
        Row: {
          round: number
          school_id: string
          score_pct: number
          student_code: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          round: number
          school_id?: string
          score_pct: number
          student_code: string
          subject: string
          updated_at?: string
        }
        Update: {
          round?: number
          school_id?: string
          score_pct?: number
          student_code?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "round_results_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_roster: {
        Row: {
          batch: string
          full_name: string
          gender: string
          grade: string
          id: string
          kind: string
          school_id: string
          section: string
          stream: string
          subjects: string[]
        }
        ComputedFields: never
        Insert: {
          batch?: string
          full_name: string
          gender?: string
          grade?: string
          id: string
          kind: string
          school_id?: string
          section?: string
          stream: string
          subjects?: string[]
        }
        Update: {
          batch?: string
          full_name?: string
          gender?: string
          grade?: string
          id?: string
          kind?: string
          school_id?: string
          section?: string
          stream?: string
          subjects?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "school_roster_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_staff_setup: {
        Row: {
          full_name: string
          password_hash: string
          role: string
          school_id: string
          staff_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          full_name?: string
          password_hash: string
          role: string
          school_id: string
          staff_key: string
          updated_at?: string
        }
        Update: {
          full_name?: string
          password_hash?: string
          role?: string
          school_id?: string
          staff_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_staff_setup_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          code: string
          created_at: string
          id: string
          logo_path: string | null
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          logo_path?: string | null
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          logo_path?: string | null
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      staff_credentials: {
        Row: {
          passcode: string
          role: string
          school_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          passcode: string
          role: string
          school_id?: string
          updated_at?: string
        }
        Update: {
          passcode?: string
          role?: string
          school_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_credentials_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_test_marks: {
        Row: {
          mark: number
          school_id: string
          student_code: string
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          mark: number
          school_id?: string
          student_code: string
          test_id: string
          updated_at?: string
        }
        Update: {
          mark?: number
          school_id?: string
          student_code?: string
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_test_marks_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_test_marks_student_code_fkey"
            columns: ["student_code"]
            isOneToOne: false
            referencedRelation: "registered_students"
            referencedColumns: ["student_code"]
          },
          {
            foreignKeyName: "teacher_test_marks_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "teacher_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_tests: {
        Row: {
          created_at: string
          id: string
          max_marks: number
          school_id: string
          stream: string
          subject: string
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_marks?: number
          school_id?: string
          stream: string
          subject: string
          teacher_id: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          max_marks?: number
          school_id?: string
          stream?: string
          subject?: string
          teacher_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_tests_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_broadcasts: {
        Row: {
          audience: string
          created_at: string
          failed: number
          id: string
          kind: string
          message: string
          school_id: string
          sent: number
        }
        ComputedFields: never
        Insert: {
          audience: string
          created_at?: string
          failed?: number
          id?: string
          kind?: string
          message: string
          school_id?: string
          sent?: number
        }
        Update: {
          audience?: string
          created_at?: string
          failed?: number
          id?: string
          kind?: string
          message?: string
          school_id?: string
          sent?: number
        }
        Relationships: [
          {
            foreignKeyName: "telegram_broadcasts_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_messages: {
        Row: {
          chat_id: number
          created_at: string
          direction: string
          dismissed_at: string | null
          handled_at: string | null
          id: string
          kind: string
          school_id: string
          text: string | null
          update_id: number | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          direction: string
          dismissed_at?: string | null
          handled_at?: string | null
          id?: string
          kind?: string
          school_id?: string
          text?: string | null
          update_id?: number | null
        }
        Update: {
          chat_id?: number
          created_at?: string
          direction?: string
          dismissed_at?: string | null
          handled_at?: string | null
          id?: string
          kind?: string
          school_id?: string
          text?: string | null
          update_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "telegram_messages_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_settings: {
        Row: {
          bot_enabled: boolean
          help_message: string
          id: number
          last_exam_live: boolean | null
          last_registration_open: boolean | null
          last_results_published: boolean | null
          notify_exam_live: boolean
          notify_registration: boolean
          notify_results: boolean
          portal_url: string
          results_enabled: boolean
          school_id: string
          updated_at: string
          welcome_message: string
        }
        ComputedFields: never
        Insert: {
          bot_enabled?: boolean
          help_message?: string
          id?: number
          last_exam_live?: boolean | null
          last_registration_open?: boolean | null
          last_results_published?: boolean | null
          notify_exam_live?: boolean
          notify_registration?: boolean
          notify_results?: boolean
          portal_url?: string
          results_enabled?: boolean
          school_id?: string
          updated_at?: string
          welcome_message?: string
        }
        Update: {
          bot_enabled?: boolean
          help_message?: string
          id?: number
          last_exam_live?: boolean | null
          last_registration_open?: boolean | null
          last_results_published?: boolean | null
          notify_exam_live?: boolean
          notify_registration?: boolean
          notify_results?: boolean
          portal_url?: string
          results_enabled?: boolean
          school_id?: string
          updated_at?: string
          welcome_message?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_settings_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_users: {
        Row: {
          blocked: boolean
          chat_id: number
          entered_name: string | null
          first_name: string | null
          id_confirmed: boolean
          language_code: string | null
          last_name: string | null
          last_seen_at: string
          linked_at: string | null
          pin_failures: number
          pin_locked_until: string | null
          school_id: string
          started_at: string
          state: string
          state_data: NonNullable<Json>
          student_code: string | null
          telegram_user_id: number | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          blocked?: boolean
          chat_id: number
          entered_name?: string | null
          first_name?: string | null
          id_confirmed?: boolean
          language_code?: string | null
          last_name?: string | null
          last_seen_at?: string
          linked_at?: string | null
          pin_failures?: number
          pin_locked_until?: string | null
          school_id?: string
          started_at?: string
          state?: string
          state_data?: NonNullable<Json>
          student_code?: string | null
          telegram_user_id?: number | null
          username?: string | null
        }
        Update: {
          blocked?: boolean
          chat_id?: number
          entered_name?: string | null
          first_name?: string | null
          id_confirmed?: boolean
          language_code?: string | null
          last_name?: string | null
          last_seen_at?: string
          linked_at?: string | null
          pin_failures?: number
          pin_locked_until?: string | null
          school_id?: string
          started_at?: string
          state?: string
          state_data?: NonNullable<Json>
          student_code?: string | null
          telegram_user_id?: number | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "telegram_users_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_edit_identity_name: {
        Args: { new_name: string; person_id: string; person_target: string }
        Returns: undefined
      }
      apply_exam_schedule: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      award_question_marks: {
        Args: {
          p_bank: string
          p_codes: string[]
          p_question: string
          p_round: number
        }
        Returns: number
      }
      director_attempt_time: {
        Args: { p_action: string; p_attempt: string; p_minutes: number }
        Returns: undefined
      }
      exam_everyone_finished: {
        Args: {
          s: Omit<
            Database["public"]["Tables"]["exam_settings"]["Row"],
            Database["public"]["Tables"]["exam_settings"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
      extend_exam_minutes: { Args: { p_minutes: number }; Returns: undefined }
      pause_disconnected_attempts: {
        Args: { p_grace_sec: number }
        Returns: number
      }
      quiz_extend_time: {
        Args: { p_code: string; p_minutes: number; p_quiz: string }
        Returns: number
      }
      reset_visible_results: {
        Args: { p_round: number; p_stream: string }
        Returns: number
      }
      save_exam_submission: {
        Args: {
          p_answers: Json
          p_attempt: string
          p_status: string
          p_violations: number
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
