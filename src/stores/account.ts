import { defineStore } from 'pinia'
import { accountService } from '@/api/accountService'
import type { AccountItem, AccountQuery, CreateAccountPayload, UpdateAccountPayload } from '@/types/account'

interface AccountState {
  items: AccountItem[]
  loading: boolean
  error: string | null
  selected: AccountItem | null
}

export const useAccountStore = defineStore('account', {
  state: (): AccountState => ({
    items: [],
    loading: false,
    error: null,
    selected: null,
  }),

  getters: {
    hasAccounts: state => state.items.length > 0,
  },

  actions: {
    async loadAccounts(query?: AccountQuery) {
      this.loading = true
      this.error = null
      try {
        this.items = await accountService.fetchAccounts(query)
      } catch (error) {
        this.error = (error as Error).message || '載入帳號清單失敗'
      } finally {
        this.loading = false
      }
    },

    async selectAccount(id: number) {
      this.loading = true
      this.error = null
      try {
        this.selected = await accountService.fetchAccountById(id)
      } catch (error) {
        this.error = (error as Error).message || '取得帳號資料失敗'
      } finally {
        this.loading = false
      }
    },

    async createAccount(payload: CreateAccountPayload) {
      this.loading = true
      this.error = null
      try {
        const account = await accountService.createAccount(payload)
        this.items.unshift(account)
        return account
      } catch (error) {
        this.error = (error as Error).message || '建立帳號失敗'
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateAccount(id: number, payload: UpdateAccountPayload) {
      this.loading = true
      this.error = null
      try {
        const account = await accountService.updateAccount(id, payload)
        this.items = this.items.map(item => (item.id === id ? account : item))
        return account
      } catch (error) {
        this.error = (error as Error).message || '更新帳號失敗'
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteAccount(id: number) {
      this.loading = true
      this.error = null
      try {
        await accountService.deleteAccount(id)
        this.items = this.items.filter(item => item.id !== id)
      } catch (error) {
        this.error = (error as Error).message || '刪除帳號失敗'
        throw error
      } finally {
        this.loading = false
      }
    },

    clearSelection() {
      this.selected = null
    },
  },
})
