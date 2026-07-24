<template>
  <div class="account-page">
    <v-card elevation="3" class="dashboard-card">
      <div class="dashboard-card-header">
        <div>
          <div class="page-subtitle">帳號管理中心</div>
          <h1 class="page-title">企業帳號儀表板</h1>
          <p class="page-description">清楚呈現帳號總覽、搜尋與快速操作，讓管理更有效率。</p>
        </div>
        <div class="header-actions">
          <v-btn color="primary" class="header-primary" rounded @click="openCreateDialog">
            <v-icon left>mdi-plus</v-icon>
            新增帳號
          </v-btn>
        </div>
      </div>
      <div class="search-bar-wrapper">
        <div class="list-subtitle">輸入姓名、Email 或角色進行篩選</div>
        <v-text-field
          v-model="searchText"
          placeholder="搜尋姓名、Email、角色"
          density="comfortable"
          clearable
          hide-details
          prepend-inner-icon="mdi-magnify"
          @input="loadAccounts"
        />
      </div>
      <div class="dashboard-card-body">
		<v-row class="mb-2">
			<v-col cols="12" sm="4">
				<v-card class="stats-card" elevation="3">
					<div class="stats-label">總帳號</div>
					<div class="stats-number">{{ summaries[0].value }}</div>
				</v-card>
			</v-col>
			<v-col cols="12" sm="4">
				<v-card class="stats-card" elevation="3">
					<div class="stats-label">啟用中</div>
					<div class="stats-number">{{ summaries[1].value }}</div>
				</v-card>
			</v-col>
			<v-col cols="12" sm="4">
				<v-card class="stats-card" elevation="3">
					<div class="stats-label">已停用</div>
					<div class="stats-number">{{ summaries[2].value }}</div>
				</v-card>
			</v-col>
		</v-row>

		<v-progress-linear v-if="accountStore.loading" indeterminate color="primary" class="list-progress" />

		<AccountTable
		  v-if="accountStore.hasAccounts"
		  :accounts="accountStore.items"
		  @edit="handleEdit"
		  @delete="handleDelete"
		/>

		<v-alert v-else-if="accountStore.error" type="error" dense>
		  {{ accountStore.error }}
		</v-alert>
		<v-alert v-else type="info" dense>
		  尚無帳號資料，請建立新的帳號。
		</v-alert>
      </div>
    </v-card>

    <AccountFormDialog
      v-model:modelValue="dialogVisible"															
      :selected="selectedAccount"
      :saving="accountStore.loading"
      @save="handleSave"
    >
      <template #activator="{ props }">
        <span v-bind="props"></span>
      </template>
    </AccountFormDialog>
  </div>
</template>

<script lang="ts" src="@/ts/AccountPage.ts"></script>
<style src="../css/AccountPage.css" scoped></style>
