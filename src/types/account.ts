export enum RoleLevel {
  Admin = 'ADMIN',
  Member = 'MEMBER',
}

export enum AccountStatus {
  On = 'ON',
  Off = 'OFF',
}

export interface AccountItem {
  id: number
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
  createdAt: string
}

export interface AccountQuery {
  name?: string
  email?: string
}

export interface CreateAccountPayload {
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
}

export interface UpdateAccountPayload {
  name?: string
  email?: string
  roleLevel?: RoleLevel
  status?: AccountStatus
}
