<template>
  <div class="dashboard-page">
    <v-row>
      <v-col cols="12">
        <v-sheet class="d-flex align-center justify-space-between pa-4 mb-4" elevation="1">
          <div>
            <div class="text-h6">歡迎回來，{{ authName }}</div>
            <div class="text-body-2">使用者角色：{{ profile?.role }}</div>
          </div>
          <v-btn color="secondary" variant="tonal" @click="logout">
            登出
          </v-btn>
        </v-sheet>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-4 mb-4">
          <div class="text-subtitle-1 mb-2">個人資料</div>
          <div><strong>姓名：</strong>{{ profile?.name }}</div>
          <div><strong>Email：</strong>{{ profile?.email }}</div>
          <div><strong>身分：</strong>{{ profile?.role }}</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card elevation="2" class="pa-4">
          <div class="d-flex align-center justify-space-between mb-4">
            <div class="text-subtitle-1">使用者資料清單</div>
            <v-btn small color="primary" @click="loadUsers" :loading="userStore.loading">
              重新整理
            </v-btn>
          </div>

          <v-progress-linear v-if="userStore.loading" indeterminate color="primary" class="mb-4" />

          <UserTable v-if="userStore.hasUsers" :users="userStore.items" />
          <v-alert v-else-if="userStore.error" type="error" dense>
            {{ userStore.error }}
          </v-alert>
          <v-alert v-else type="info" dense>
            尚未載入使用者資料，請點選重新整理。
          </v-alert>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import UserTable from '@/components/UserTable.vue'

const authStore = useAuthStore()
const userStore = useUserStore()
const profile = computed(() => authStore.profile)
const authName = computed(() => authStore.displayName)

const loadUsers = async () => {
  await userStore.loadUsers()
}

const logout = () => {
  authStore.logout()
  userStore.clear()
}

onMounted(() => {
  if (authStore.isAuthenticated) {
    loadUsers()
  }
})
</script>
