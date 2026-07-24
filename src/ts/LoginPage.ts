import { defineComponent, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import LoginForm from '@/components/LoginForm.vue'

export default defineComponent({
  components: {
    LoginForm,
  },
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()
    const loading = ref(false)
    const errorMessage = ref<string | null>(null)

    const handleLogin = async payload => {
      loading.value = true
      errorMessage.value = null

      try {
        await authStore.login(payload)
        await router.push({ name: 'home' })
      } catch (error) {
        errorMessage.value = error?.message || '登入失敗，請稍後再試'
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      errorMessage,
      handleLogin,
    }
  },
})
