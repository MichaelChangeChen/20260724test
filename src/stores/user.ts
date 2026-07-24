import { defineStore } from 'pinia'
import { userService } from '@/api/userService'
import type { UserRecord } from '@/types/user'

interface UserState {
  items: UserRecord[]
  loading: boolean
  error: string | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    items: [],
    loading: false,
    error: null,
  }),

  getters: {
    hasUsers: state => state.items.length > 0,
  },

  actions: {
    async loadUsers() {
      this.loading = true
      this.error = null
      try {
        this.items = await userService.fetchUsers()
      } catch (error) {
        this.error = (error as Error).message || '讀取失敗'
      } finally {
        this.loading = false
      }
    },

    clear() {
      this.items = []
      this.error = null
    },
  },
})
