import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import type { AuthTokens, LoginPayload, UserProfile } from '@/types/auth'
import { AuthRole } from '@/types/auth'

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  profile: UserProfile | null
  status: 'idle' | 'authenticating' | 'authenticated' | 'error'
  error: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    accessToken: null,
    refreshToken: null,
    profile: null,
    status: 'idle',
    error: null,
  }),

  getters: {
    isAuthenticated: state => Boolean(state.accessToken && state.profile),
    displayName: state => state.profile?.name ?? '訪客',
  },

  actions: {
    initialize() {
      const accessToken = storage.getAccessToken()
      const refreshToken = storage.getRefreshToken()
      const profile = storage.getProfile()
      if (accessToken && refreshToken && profile) {
        this.accessToken = accessToken
        this.refreshToken = refreshToken
        this.profile = profile
        this.status = 'authenticated'
      } else {
        this.logout()
      }
    },

    async login(payload: LoginPayload) {
      this.status = 'authenticating'
      this.error = null
      try {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailPattern.test(payload.email)) {
          throw new Error('請輸入有效的電子郵件地址')
        }

        const session: AuthTokens = {
          accessToken: `local-token-${Date.now()}`,
          refreshToken: `local-refresh-${Date.now()}`,
          profile: {
            id: Date.now(),
            name: payload.email.split('@')[0],
            email: payload.email,
            role: AuthRole.Member,
          },
        }

        this.accessToken = session.accessToken
        this.refreshToken = session.refreshToken
        this.profile = session.profile
        this.status = 'authenticated'
        storage.saveSession(session)
      } catch (error) {
        this.status = 'error'
        this.error = (error as Error).message || '登入失敗'
        throw error
      }
    },

    logout() {
      this.accessToken = null
      this.refreshToken = null
      this.profile = null
      this.status = 'idle'
      this.error = null
      storage.clearSession()
    },

    async refreshSession() {
      if (!this.refreshToken || !this.accessToken || !this.profile) {
        this.logout()
        throw new Error('缺少 refresh token')
      }
      this.status = 'authenticating'
      try {
        const session: AuthTokens = {
          accessToken: `local-token-${Date.now()}`,
          refreshToken: `local-refresh-${Date.now()}`,
          profile: this.profile,
        }
        this.accessToken = session.accessToken
        this.refreshToken = session.refreshToken
        storage.saveSession(session)
        this.status = 'authenticated'
        return session.accessToken
      } catch (error) {
        this.logout()
        throw error
      }
    },
  },
})
