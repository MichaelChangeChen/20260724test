import type { AuthTokens, LoginPayload } from '@/types/auth'
import { http, refreshClient } from '@/api/http'

export const authService = {
  login(payload: LoginPayload) {
    return http.get<AuthTokens>('/accounts', { params: payload }).then(res => res.data)
  },

  refreshToken(refreshToken: string) {
    return refreshClient.post<AuthTokens>('/refresh', { refreshToken }).then(res => res.data)
  },

  fetchProfile() {
    return http.get<AuthTokens['profile']>('/profile').then(res => res.data)
  },
}
