<template>
  <component :is="layoutComponent">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LoginLayout from '@/layouts/LoginLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'

const route = useRoute()
const layoutComponent = computed(() => {
  return route.meta.layout === 'login' ? LoginLayout : MainLayout
})
</script>

