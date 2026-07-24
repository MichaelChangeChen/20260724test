<template>
  <v-row class="fill-height login-page" align="center" justify="center">
    <v-col cols="12" sm="10" md="6" lg="4">
      <v-card elevation="12" class="login-panel pa-6">
        <div class="login-panel__header text-center mb-6">
          <v-avatar size="64" class="mb-4" color="deep-purple accent-4">
            <v-icon size="32" color="white">mdi-login</v-icon>
          </v-avatar>
          <div class="text-h5 font-weight-bold mb-2">歡迎回來</div>
          <div class="text-body-2 text-secondary">請登入您的帳號以繼續</div>
        </div>

        <LoginForm :loading="loading" :error="errorMessage" @submit="handleLogin" />

        <v-sheet class="mt-6 pa-4" elevation="1" rounded>
          <div class="text-body-2 mb-2">提示：</div>
          <div class="text-body-2 text--secondary">輸入任意電子郵件和密碼即可登入</div>
        </v-sheet>

        <div class="login-panel__footer text-center mt-4">
          還沒有帳號？<a href="#">立即註冊</a>
        </div>
      </v-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" src="@/ts/LoginPage.ts"></script>
<style src="../css/LoginPage.css" scoped></style>
