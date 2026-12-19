# 開發當下記錄

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)

這份記錄在開發當下寫，用來分開「已知 / 假設 / 未知」。後面的勾選與原則回顧會依這裡的事實整理。

## 啟用順序

1. 讀完 `/double-diamond-principle`
2. 讀完 `/git-conventional-commit`
3. 讀完 `/trunk-based-development`

## 盤點當時狀態（Discover 起點）

已知：

- repo 已有 Vite + React 本機任務管理：`app/index.html`、`app/src/App.jsx`、`app/src/main.jsx`、`app/tasks.js`、`app/i18n.js`、`app/styles.css`
- 行為是列表、新增、完成切換、刪除；資料存在 `localStorage`
- 介面可切換繁體中文與英文；使用者輸入的任務內容不翻譯
- 畫面目前用自寫 `app/styles.css`，沒有第三方 CSS 框架
- 測試是 `node --test tests/*.test.js`，測 store 與 i18n，不測畫面
- 開發前再跑一次 `npm test`：19 項通過
- 目前在 trunk `main`，工作區乾淨，比 `origin/main` 超前 22 個 commit
- 上一輪觀察寫明：brief 若仍是假設，開發前要先確認使用者、載體、這次不做什麼
- 本輪 prompt 要求：功能都完成後，最後依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際使用的 commit message

假設（開發前尚未確認）：

- 「加入流行的 css 框架」等於要把現有任務管理介面改接到某個第三方 CSS 框架
- 主要使用者仍是本機自己管理個人任務的人
- 載體仍是 Vite + React 單頁
- 「流行」可能指 Tailwind CSS、Bootstrap 或其他常見框架，但使用者還沒指定

未知（開發前）：

- 誰會用、誰會改這份程式
- 要繼續用現有任務管理，還是另做新載體
- 要哪一個 CSS 框架
- 這次明確不做的範圍：是否保留現有外觀、語系切換、任務行為

## 雙鑽石判斷（當下）

- 任務類型：帶做規劃與後續開發
- 目前階段：Discover。初始 brief 仍是方案假設，先確認使用者、載體、這次不做什麼
- 初始挑戰（起點，可被改寫）：加入流行的 CSS 框架
- 下一步：用三個問題向使用者確認，再進入 Define

## 使用者確認（Discover 取得的新資訊）

開發前用三個問題確認，使用者選擇如下：

1. 使用者：主要是我自己用，也由我之後改這份程式
2. 載體：繼續用現有 Vite + React 任務管理，加入 Tailwind CSS
3. 這次不做：只把現有畫面改接 CSS 框架；不加新任務功能、不改語系、不加後端

這些是使用者確認後的發現，不是開發前的推論。

## Define brief（已確認）

- 使用者：本機個人任務的使用者，同時也是這份程式的修改者
- 載體：現有 Vite + React 單頁，本機開啟
- 要做的事：把現有任務管理畫面改接到 Tailwind CSS
- 要保留的行為：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`、繁中／英文切換、窄螢幕標題排列
- 這次不做：新任務功能、改語系範圍、後端、換成 Bootstrap、另做新頁面

## Develop 比較過的做法

1. Tailwind CSS v4 + `@tailwindcss/vite`，畫面改用 utility class
2. Tailwind CSS v3 + PostCSS / Autoprefixer
3. 加入 Bootstrap，用元件 class 重排畫面

選定：做法 1。原因是使用者已選 Tailwind；現有載體是 Vite；官方目前建議用 Vite plugin 安裝 v4。做法 2 也能用，但多一層 PostCSS。做法 3 與已確認的框架不符。

整合方式：Branch by Abstraction。先加入工具鏈，畫面仍走舊 CSS；再匯入 Tailwind 工具類別但先不啟用 Preflight，舊樣式繼續生效；接著分區改 class；最後才讓 Preflight 接手並移除舊 CSS。避免中途讓 trunk 少掉原本任務操作或變成無樣式頁。

## 雙鑽石判斷（確認後）

- 任務類型：帶做規劃與後續開發
- 目前階段：Define 已收斂，準備進入 Develop 的小步實作與測試
- 初始挑戰（起點，已被改寫）：在不改變本機個人任務行為與語系切換的前提下，把現有畫面改接到 Tailwind CSS
- 下一步：第一片只加入 Tailwind 工具鏈，畫面仍使用現有 `styles.css`

## 主幹式開發判斷（當下）

- 同時寫入者：一人加 coding agent
- 建議風格：直接提交 trunk（`main`）
- 尚未開始功能變更，因此還沒有本輪 commit

## Slice 1（已 commit）

- Double Diamond：Define 之後的 Develop 第一小步。先把 Tailwind 工具鏈接上，畫面仍走舊 CSS，用來降低後續改接畫面的風險。
- 做了什麼：安裝 `tailwindcss` 與 `@tailwindcss/vite`；`vite.config.js` 加入 plugin。尚未 `@import "tailwindcss"`。
- 測試：`npm test` 19 項通過；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ：畫面仍是原本米色卡片；空白送出顯示「任務內容不能空白。」
- 整合：直接提交 trunk `main`，commit `f70216a`
- 觀察記錄：`01-user-prompt.md` 與本檔已在開發當下寫入；觀察檔尚未提交，避免和功能薄片混在同一個 commit。
- commit message：

```
build(ui): 加入 Tailwind CSS 與 Vite 外掛

畫面仍使用現有 styles.css。後續再匯入工具類別並改接畫面。
```

## Slice 2（已 commit）

- Double Diamond：Develop。先讓 Tailwind 工具類別進入 trunk，但先不啟用 Preflight，確認舊畫面不會被重設樣式打壞。
- 做了什麼：`app/styles.css` 匯入 theme 與 utilities，省略 Preflight。舊 CSS 仍在。
- 測試：`npm test` 19 項通過；`npm run build` 成功，CSS 從 1.92 kB 增為 2.06 kB。瀏覽器畫面仍是原本米色卡片；空白送出仍顯示「任務內容不能空白。」
- 整合：直接提交 trunk `main`，commit `d449ed1`
- commit message：

```
build(ui): 匯入 Tailwind 工具類別且先不套用重設樣式

先不啟用 Preflight，現有 styles.css 仍決定畫面外觀。
```

## Slice 3（已 commit）

- Double Diamond：Develop。先把頁面外框、標題與語系切換改接到 Tailwind，表單與列表仍走舊 CSS，用來小範圍看新舊樣式能否並存。
- 做了什麼：`index.html` 的 body、`App.jsx` 的 main／標題／語系按鈕改用 Tailwind class；刪除對應舊 CSS。
- 新發現：瀏覽器寬 614px 時，若用 `sm:flex-row`（640px）標題會改成上下排列。這和原本 28rem 斷點不同，因此改回 `min-[28rem]:flex-row`。
- 測試：`npm test` 19 項通過；`npm run build` 成功。614px 寬時標題與切換左右排列；375px 寬時上下排列，標題維持一行。切 English 後標題變 Task Manager。空白送出仍顯示「任務內容不能空白。」表單與列表外觀仍是舊 CSS。
- 整合：直接提交 trunk `main`，commit `3c4ad0d`
- commit message：

```
feat(ui): 用 Tailwind 重排任務管理頁面外框

表單與任務列表仍使用原本的 styles.css。
```

## Slice 4（已 commit）

- Double Diamond：Develop。把新增表單改接到 Tailwind，列表仍走舊 CSS，確認新增與空白檢查還在。
- 做了什麼：`App.jsx` 表單改用 Tailwind class；刪除 `.add-form` 與 `.form-error` 舊規則。
- 測試：`npm test` 19 項通過；`npm run build` 成功。空白送出顯示紅色「任務內容不能空白。」；新增「Tailwind 表單測試」後錯誤消失、任務出現；刪除後回到原本的「aaa」。列表外觀仍是舊 CSS。
- 整合：直接提交 trunk `main`，commit `2ee07bc`
- commit message：

```
feat(ui): 用 Tailwind 重排新增任務表單

任務列表仍使用原本的 styles.css。
```

## Slice 5（已 commit）

- Double Diamond：Develop 收斂到整頁都用 Tailwind class。用瀏覽器小規模操作列表、完成、刪除與空狀態。
- 做了什麼：`App.jsx` 列表、完成樣式、刪除鈕、空狀態改用 Tailwind；`styles.css` 只留下 Tailwind 匯入與 `box-sizing`。
- 測試：`npm test` 19 項通過；`npm run build` 成功。勾選「aaa」後出現刪除線；刪除後顯示「目前沒有任務。」；再新增「aaa」回到列表。
- 整合：直接提交 trunk `main`，commit `9133350`
- commit message：

```
feat(ui): 用 Tailwind 重排任務列表與空狀態

完成任務會以刪除線與較淡文字顯示。
```

## 回報規則（當下）

- 每開發好一片，就馬上 commit
- 功能都完成後，最後依每個 slice 簡短指出：Double Diamond、測試結果、branch 與整合狀態、實際 commit message
- 觀察記錄開發當下寫入

## Slice 6（已 commit）

- Double Diamond：Deliver。畫面已全部改接 Tailwind 後，啟用 Preflight，再對照原本任務操作、語系切換與窄螢幕排列做最終測試。
- 做了什麼：`app/styles.css` 改成 `@import "tailwindcss";`，移除殘留的 `box-sizing`。
- 測試：`npm test` 19 項通過；`npm run build` 成功，CSS 增為 9.23 kB。空白送出顯示「任務內容不能空白。」；切 English 後錯誤變成 Task cannot be empty.，分頁標題是 Task Manager，`html lang` 是 `en`。375px 寬時標題維持一行，切換鈕在標題下方。切回繁中後標題回到「任務管理」。
- 整合：直接提交 trunk `main`，commit `1ea5714`
- commit message：

```
refactor(ui): 改由 Tailwind Preflight 接手頁面基礎樣式

畫面已全部使用 utility class，因此移除殘留的 box-sizing 規則。
```

## Deliver 當下狀態

- 目前可用：`npm start` 或 `npm run dev`，以 Vite 開啟任務管理
- 畫面改由 Tailwind CSS utility class 與 Preflight 負責
- 預設繁體中文；畫面可切換 English
- 原本行為仍在：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`
- 窄螢幕仍在 28rem 以下把標題與語系切換改成上下排列
- 這次沒有加新任務功能、沒有改語系範圍、沒有後端
- 回饋方式：之後若版面、切換或任務操作不如預期，回到這份 brief 再改
