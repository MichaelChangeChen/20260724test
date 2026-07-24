# 企業帳號管理儀表板

這是一個使用 Vue 3、Vite 和 Vuetify 3 的企業帳號管理介面範例專案。

## 功能

- 帳號列表顯示
- 搜尋姓名 / Email / 角色
- 編輯、刪除帳號
- 建立新帳號
- 更新帳號後重新載入列表

## 使用方式

### 1. 安裝套件

```bash
npm install
```

### 2. 啟動開發伺服器

```bash
npm run dev
```

啟動後，瀏覽器開啟 `http://localhost:5173`（或終端機顯示的網址）。

### 3. 打包發布

```bash
npm run build
```

### 4. 其他常用指令

```bash
npm run preview
```

## 開發說明

- `src/pages/AccountPage.vue`：帳號儀表板與搜尋頁面
- `src/components/AccountTable.vue`：帳號卡片清單呈現
- `src/ts/AccountPage.ts`：帳號頁面邏輯與 API 呼叫
- `src/api/accountService.ts`：帳號相關 API 服務
- `src/stores/account.ts`：Pinia 帳號狀態管理

## 注意事項

- 專案已新增 `.gitignore`，忽略 `node_modules`、`dist`、`.env` 等常見檔案
- 若使用 Git 推送，請先設定遠端 repository：

```bash
git remote add origin <你的 repo URL>
git push -u origin main
```
