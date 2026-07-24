<template>
  <v-dialog v-model:model-value="visible" width="520">
    <template #activator="{ props: activatorProps }">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-card>
      <v-card-title>{{ isEdit ? '編輯帳號' : '建立新帳號' }}</v-card-title>
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="save">
          <v-text-field v-model="localForm.name" label="姓名" required />
          <v-text-field v-model="localForm.email" label="Email" required type="email" />

          <v-select
            v-model="localForm.roleLevel"
            :items="roleOptions"
            label="角色"
            item-title="label"
            item-value="value"
            required
          />

          <v-select
            v-model="localForm.status"
            :items="statusOptions"
            label="狀態"
            item-title="label"
            item-value="value"
            required
          />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="closeDialog">取消</v-btn>
        <v-btn color="primary" @click="save" :loading="saving">儲存</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { RoleLevel, AccountStatus } from '@/types/account'
import type { AccountItem, CreateAccountPayload, UpdateAccountPayload } from '@/types/account'

const props = defineProps<{ selected?: AccountItem | null; modelValue: boolean; saving?: boolean }>()
const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void
  (event: 'save', payload: CreateAccountPayload | UpdateAccountPayload): void
}>()

const formRef = ref()

const localForm = reactive<{
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
}>({
  name: '',
  email: '',
  roleLevel: RoleLevel.Member,
  status: AccountStatus.On,
})

const roleOptions = [
  { label: '管理員', value: RoleLevel.Admin },
  { label: '一般成員', value: RoleLevel.Member },
]

const statusOptions = [
  { label: '開啟', value: AccountStatus.On },
  { label: '停用', value: AccountStatus.Off },
]

const isEdit = computed(() => Boolean(props.selected))

const resetForm = () => {
  if (props.selected) {
    localForm.name = props.selected.name
    localForm.email = props.selected.email
    localForm.roleLevel = props.selected.roleLevel
    localForm.status = props.selected.status
  } else {
    localForm.name = ''
    localForm.email = ''
    localForm.roleLevel = RoleLevel.Member
    localForm.status = AccountStatus.On
  }
}

watch(
  () => props.selected,
  () => {
    resetForm()
  },
  { immediate: true },
)

watch(
  () => props.modelValue,
  visible => {
    if (visible && !props.selected) {
      resetForm()
    }
  },
)

const visible = ref(props.modelValue)
watch(
  () => props.modelValue,
  value => {
    visible.value = value
  },
)

watch(visible, value => {
  emit('update:modelValue', value)
})

const save = () => {
  if (!localForm.name || !localForm.email) {
    return
  }
  const payload = {
    name: localForm.name,
    email: localForm.email,
    roleLevel: localForm.roleLevel,
    status: localForm.status,
  }
  emit('save', payload)
}

const closeDialog = () => {
  visible.value = false
}
</script>
