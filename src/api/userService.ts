import type { UserRecord } from '@/types/user'
import { http } from '@/api/http'

export const userService = {
  fetchUsers() {
    return http.get<UserRecord[]>('/users').then(res => res.data)
  },
}
