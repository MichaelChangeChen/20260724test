import type { AccountItem, AccountQuery, CreateAccountPayload, UpdateAccountPayload } from '@/types/account'
import { http } from '@/api/http'

export const accountService = {
  fetchAccounts(query?: AccountQuery) {
    const params = query && Object.keys(query).length ? query : undefined

    const normalizeList = (data: any): AccountItem[] => {
      const list = Array.isArray(data)
        ? data
        : data?.data ?? data?.items ?? data?.accounts ?? data?.list

      if (!Array.isArray(list)) {
        return []
      }

      return list.map((item: any) => ({
        id: item.id,
        name: item.name ?? item.fullName ?? item.userName ?? '',
        email: item.email ?? item.userEmail ?? '',
        roleLevel: item.roleLevel ?? item.role ?? item.accessLevel ?? '',
        status: item.status ?? item.state ?? '',
        createdAt: item.createdAt ?? item.created_at ?? '',
      }))
    }

    return http.get('/accounts', { params }).then(res => normalizeList(res.data))
  },

  fetchAccountById(id: number) {
    return http.get<AccountItem>(`/account/${id}`).then(res => res.data)
  },

  createAccount(payload: CreateAccountPayload) {
    return http.post<AccountItem>('/create-account', payload).then(res => res.data)
  },

  updateAccount(id: number, payload: UpdateAccountPayload) {
    return http.patch<AccountItem>(`/update-account/${id}`, payload).then(res => res.data)
  },

  deleteAccount(id: number) {
    return http.delete(`/delete-account/${id}`).then(res => res.data)
  },
}
