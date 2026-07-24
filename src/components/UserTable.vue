<template>
  <v-card elevation="1" class="pa-4">
    <v-simple-table>
      <thead>
        <tr>
          <th class="text-start">姓名</th>
          <th class="text-start">Email</th>
          <th class="text-start">部門</th>
          <th class="text-start">加入日</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="record in users" :key="record.id">
          <td>{{ record.name }}</td>
          <td>{{ record.email }}</td>
          <td>{{ record.department }}</td>
          <td>{{ record.joinedAt }}</td>
        </tr>
      </tbody>
    </v-simple-table>
  </v-card>
</template>

<script setup lang="ts">
import type { UserRecord } from '@/types/user'

const props = defineProps<{ users: UserRecord[] }>()
</script>
