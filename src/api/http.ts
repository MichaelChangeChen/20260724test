import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { storage } from '@/utils/storage'
import type { AuthTokens } from '@/types/auth'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? ''

const axiosConfig = {
  baseURL,
  timeout: 5000,
}

const http: AxiosInstance = axios.create(axiosConfig)
const refreshClient: AxiosInstance = axios.create(axiosConfig)

let isRefreshing = false
let refreshSubscribers: Array<(token: string) => void> = []

const subscribeRefresh = (callback: (token: string) => void) => {
  refreshSubscribers.push(callback)
}

const notifyRefreshSubscribers = (token: string) => {
  refreshSubscribers.forEach(callback => callback(token))
  refreshSubscribers = []
}

const buildApiError = (error: unknown) => {
  const axiosError = error as any
  const message = axiosError?.response?.data?.message || axiosError?.message || '系統發生錯誤'
  const formatted = new Error(message) as Error & { status?: number }
  formatted.status = axiosError?.response?.status
  return formatted
}

http.interceptors.request.use(config => {
  const token = storage.getAccessToken()
  const profile = storage.getProfile()
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (profile && config.headers) {
    config.headers.interviewerName = profile.name
  }
  return config
})

http.interceptors.response.use(
  response => response,
  async error => {
    const originalConfig = error.config as AxiosRequestConfig & { _retry?: boolean }
    const status = error.response?.status

    if (status === 401 && originalConfig && !originalConfig._retry) {
      originalConfig._retry = true
      const refreshToken = storage.getRefreshToken()
      if (!refreshToken) {
        storage.clearSession()
        return Promise.reject(buildApiError(error))
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          subscribeRefresh(async token => {
            if (!originalConfig.headers) originalConfig.headers = {}
            originalConfig.headers.Authorization = `Bearer ${token}`
            try {
              const response = await http.request(originalConfig)
              resolve(response)
            } catch (requestError) {
              reject(buildApiError(requestError))
            }
          })
        })
      }

      isRefreshing = true
      try {
        const refreshResponse = await refreshClient.post<AuthTokens>('/refresh', { refreshToken })
        storage.saveSession(refreshResponse.data)
        notifyRefreshSubscribers(refreshResponse.data.accessToken)

        if (!originalConfig.headers) originalConfig.headers = {}
        originalConfig.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`
        return http.request(originalConfig)
      } catch (refreshError) {
        storage.clearSession()
        return Promise.reject(buildApiError(refreshError))
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(buildApiError(error))
  },
)

export { http, refreshClient }
