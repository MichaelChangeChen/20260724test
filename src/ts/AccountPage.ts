import { defineComponent, computed, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAccountStore } from '@/stores/account'
import AccountTable from '@/components/AccountTable.vue'
import AccountFormDialog from '@/components/AccountFormDialog.vue'

export default defineComponent({
  components: {
    AccountTable,
    AccountFormDialog,
  },
  setup() {
    const authStore = useAuthStore()
    const accountStore = useAccountStore()
    const dialogVisible = ref(false)
    const selectedAccount = ref(null)
    const searchText = ref('')

    const profile = computed(() => authStore.profile)

    const summaries = computed(() => [
      { label: '總帳號數', value: accountStore.items.length },
      { label: '啟用中', value: accountStore.items.filter(item => item.status === 'ON').length },
      { label: '已停用', value: accountStore.items.filter(item => item.status === 'OFF').length },
    ])

    const loadAccounts = async () => {
      accountStore.items = []
      await accountStore.loadAccounts({
        name: searchText.value,
        email: searchText.value,
      })
    }

    const openCreateDialog = () => {
      selectedAccount.value = null
      dialogVisible.value = true
    }

    const handleEdit = async id => {
      await accountStore.selectAccount(id)
      selectedAccount.value = accountStore.selected
      dialogVisible.value = true
    }

    const handleDelete = async id => {
      if (!confirm('請確認是否刪除此帳號？')) {
        return
      }
      await accountStore.deleteAccount(id)
    }

    const handleSave = async payload => {
      if (selectedAccount.value) {
        await accountStore.updateAccount(selectedAccount.value.id, payload)
        await loadAccounts()
      } else {
        await accountStore.createAccount(payload)
      }
      dialogVisible.value = false
      selectedAccount.value = null
    }

    const logout = () => {
      authStore.logout()
    }

    watch(
      () => searchText.value,
      () => {
        loadAccounts()
      },
    )

    loadAccounts()

    return {
      authStore,
      accountStore,
      dialogVisible,
      selectedAccount,
      searchText,
      profile,
      summaries,
      loadAccounts,
      openCreateDialog,
      handleEdit,
      handleDelete,
      handleSave,
      logout,
    }
  },
})
