<template>
  <v-app-bar elevated color="white" class="app-header">
    <v-container>
      <v-row align="center" class="fill-height">
        <v-col cols="12" md="6">
          <div class="d-flex align-center gap-3">
            <v-avatar size="40" color="deep-purple accent-4">
              <v-icon color="white">mdi-account-circle</v-icon>
            </v-avatar>
            <div>
              <div class="text-subtitle-1 font-weight-bold">帳號管理系統</div>
              <div class="text-body-2 text--secondary">集中式帳號 CRUD 與登入管理</div>
            </div>
          </div>
        </v-col>

        <v-col cols="12" md="6" class="text-md-right">
          <v-btn v-if="isAuthenticated" text color="primary" @click="logout">
            登出
          </v-btn>
          <v-btn v-else text color="primary" to="/login">
            登入
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)

const logout = () => {
  authStore.logout()
}
</script>
