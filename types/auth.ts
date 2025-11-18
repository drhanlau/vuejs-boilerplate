export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  group?: string
  created_at?: string
}

export type UserGroup = 'admin' | 'member' | 'guest'

export interface AuthState {
  user: UserProfile | null
  loading: boolean
  isAuthenticated: boolean
}
