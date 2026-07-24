<template>
  <div class="account-cards-wrapper">
    <v-row class="account-card-grid" dense>
      <v-col v-for="account in accounts" :key="account.id" cols="12" sm="6" md="4">
        <v-card class="account-card" elevation="3">
          <div class="account-card-top pa-6 pb-0">
            <div class="account-header-text d-flex justify-space-between align-center">
				<div class="account-card-avatar">
					<v-icon color="blue" size="60">mdi-account</v-icon>
				</div>
				<div>
					<h3 class="account-card-name">{{ account.name || '未命名帳號' }}</h3>
					<v-chip small class="account-status-chip" :color="account.status === 'ON' ? 'success' : 'grey'" text-color="white">
					{{ account.status === 'ON' ? '啟用中' : '已停用' }}
					</v-chip>
				</div>
            </div>
            <div class="account-card-line ml-3 d-flex align-center ga-3">
              <v-icon size="18">mdi-email</v-icon>
              <span>{{ account.email || '未提供 Email' }}</span>
            </div>
            <div class="account-card-line ml-3 d-flex align-center ga-3">
              <v-icon size="18">mdi-account-multiple</v-icon>
              <span>{{ formatRole(account.roleLevel) }}</span>
            </div>
            <div class="account-card-line ml-3 d-flex align-center ga-3">
              <v-icon size="18">mdi-calendar</v-icon>
              <span>{{ formatDate(account.createdAt) }}</span>
            </div>
          </div>

          <div class="account-card-footer mt-2 pa-4 d-flex justify-center ga-3">
            <v-btn small variant="tonal" color="primary" class="account-action-btn" @click="editAccount(account.id)">編輯</v-btn>
            <v-btn small variant="tonal" color="error" class="account-action-btn" @click="deleteAccount(account.id)">刪除</v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import type { AccountItem } from '@/types/account'

export default defineComponent({
  name: 'AccountTable',
  props: {
    accounts: {
      type: Array as PropType<AccountItem[]>,
      required: true,
    },
  },
  emits: ['edit', 'delete'],
  methods: {
    editAccount(id: number) {
      this.$emit('edit', id)
    },
    deleteAccount(id: number) {
      this.$emit('delete', id)
    },
    formatRole(roleLevel: string) {
      return roleLevel === 'ADMIN' ? '管理員' : '使用者'
    },
    formatDate(value: string) {
      if (!value) return '未提供'
      const date = new Date(value)
      return isNaN(date.getTime()) ? value : date.toLocaleDateString('zh-TW')
    },
  },
})
</script>
