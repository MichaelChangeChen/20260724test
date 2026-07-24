export interface LoginPayload {
  email: string
  password: string
  rememberMe?: boolean
}

export interface UserProfile {
  id: number
  name: string
  email: string
  role: AuthRole
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  profile: UserProfile
}

export enum AuthRole {
  Admin = 'Admin',
  Member = 'Member',
}
