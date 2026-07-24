<template>
  <div>
    <v-form @submit.prevent="submitForm" class="login-form">
      <v-text-field
        v-model="form.email"
        label="電子郵件"
        placeholder="your@email.com"
        type="email"
        :disabled="loading"
        :rules="[emailRule]"
        required
        density="comfortable"
      />

      <v-text-field
        v-model="form.password"
        label="密碼"
        placeholder="請輸入密碼"
        type="password"
        :disabled="loading"
        :rules="[passwordRule]"
        required
        density="comfortable"
      />

      <v-row class="login-actions" align="center">
        <v-col cols="6">
          <v-checkbox label="記住我" dense :disabled="loading" />
        </v-col>
        <v-col cols="6" class="text-end">
          <a class="forgot-link" href="#">忘記密碼？</a>
        </v-col>
      </v-row>

      <v-alert v-if="error" type="error" dense text class="mb-4">
        {{ error }}
      </v-alert>

      <v-btn :loading="loading" color="primary" type="submit" block large>
        登入
      </v-btn>
    </v-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { LoginPayload } from '@/types/auth'

const props = defineProps({
  loading: { type: Boolean, default: false },
  error: { type: String, default: null },
})

const emit = defineEmits<{
  (event: 'submit', payload: LoginPayload): void
}>()

const form = reactive<LoginPayload>({
  email: '',
  password: '',
})

const emailRule = (value: string) => value.includes('@') || '請輸入有效的電子郵件'
const passwordRule = (value: string) => value.length >= 6 || '密碼至少 6 個字元'

const submitForm = () => {
  emit('submit', { ...form })
}
</script>
