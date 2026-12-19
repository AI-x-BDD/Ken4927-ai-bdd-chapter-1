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

- repo 已有本機任務管理：`app/index.html`、`app/app.js`、`app/tasks.js`、`app/styles.css`
- 行為是列表、新增、完成切換、刪除；資料存在 `localStorage`
- 測試是 `node --test tests/*.test.js`，只測 store，不測畫面
- 開發前再跑一次 `npm test`：9 項通過
- 目前在 trunk `main`，工作區乾淨，比 `origin/main` 超前 8 個 commit
- 上一輪觀察寫明：brief 若仍是假設，開發前要先確認使用者、載體、這次不做什麼

假設（開發前尚未確認）：

- 「改用 React 相關技術」等於要把現有任務管理改寫成 React
- 主要使用者仍是本機自己管理個人任務的人
- 載體仍是瀏覽器單頁
- 這次只換前端技術，不新增任務功能

未知（開發前）：

- 誰會用、誰會改這份程式
- 要的是 Vite + React、Next.js，還是其他 React 載體
- 這次明確不做的範圍

## 使用者確認（Discover 取得的新資訊）

開發前用三個問題確認，使用者選擇如下：

1. 使用者：仍是自己在本機管理個人任務；改程式的也是自己
2. 載體：Vite + React 單頁，繼續本機開啟
3. 這次不做：只把現有任務管理改成 React；列表、新增、完成、刪除、`localStorage` 都保留；不加新功能

這些是使用者確認後的發現，不是開發前的推論。

## Define brief（已確認）

- 使用者：本機個人任務的使用者，同時也是這份程式的修改者
- 載體：Vite + React 單頁，本機開啟
- 要保留的行為：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`
- 這次不做：截止日期、多人、後端、新功能、Next.js、改 store 行為

## Develop 比較過的做法

1. 只換畫面層，保留已測過的 `createTaskStore`
2. 用 React state / hooks 重寫資料層
3. 改上 TypeScript

選定：做法 1。原因是這次範圍是換技術、保留行為；store 已有 9 項測試。

整合方式：Branch by Abstraction。先加入 Vite + React 工具鏈，vanilla 畫面繼續可跑；React 畫面做到與現況同等能力後，再切換入口並移除 vanilla DOM 程式。避免中途讓 trunk 少掉新增、完成或刪除。

## 雙鑽石判斷（當下）

- 任務類型：帶做規劃與後續開發
- 目前階段：Define 已收斂，準備進入 Develop 的小步實作與測試
- 初始挑戰（起點，已被改寫）：在不改變本機個人任務行為的前提下，把畫面改成 Vite + React
- 下一步：第一片只加入可建置的 React 工具鏈，不切換現有畫面

## 主幹式開發判斷（當下）

- 同時寫入者：一人加 coding agent
- 建議風格：直接提交 trunk（`main`）
- 尚未開始功能變更，因此還沒有本輪 commit

## Slice 1（已 commit）

- Double Diamond：Define 之後的 Develop 第一小步。先讓 React 工具鏈進 trunk，不改使用者看得到的任務行為。
- 做了什麼：加入 `react`、`react-dom`、`vite`、`@vitejs/plugin-react`、`vite.config.js`、`.gitignore`；`npm start` 仍走原本靜態頁。
- 測試：`npm test` 9 項通過；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ，vanilla 任務管理仍可操作。
- 整合：直接提交 trunk `main`，commit `e8fa28d`
- commit message：

```
build(app): 加入 Vite 與 React 工具鏈

現有 vanilla 任務管理仍可執行。後續再把畫面換成 React。
```

## Slice 2（已 commit）

- Double Diamond：Develop。先做出可看的 React 列表原型，並用瀏覽器小規模測試空狀態與已存任務。
- 做了什麼：新增 `app/src/main.jsx`、`app/src/App.jsx`、遷移用 `app/react.html`。預設 `app/index.html` 仍是 vanilla。
- 測試：`npm test` 9 項通過；`npm run build` 成功。Vite `http://127.0.0.1:5173/react.html` 先看到「目前沒有任務。」，寫入兩筆後列出「寫 brief」「切薄片」。預設 http://127.0.0.1:4173/ 仍可新增、完成、刪除。
- 整合：直接提交 trunk `main`，commit `b23830d`
- commit message：

```
feat(tasks): 用 React 顯示任務列表與空狀態

預設入口仍是 vanilla 畫面。React 先放在遷移用頁面，避免 trunk 少掉新增、完成與刪除。
```

## Slice 3（已 commit）

- Double Diamond：Develop。在同一個 React 原型上加新增，並立刻用瀏覽器測空白與成功新增。
- 做了什麼：`App.jsx` 加上表單、空白錯誤、寫入後重讀列表。
- 測試：`npm test` 9 項通過；`npm run build` 成功。空白送出顯示「任務內容不能空白。」；輸入「用 React 新增」後出現在列表，錯誤消失。
- 整合：直接提交 trunk `main`，commit `af65cb6`
- commit message：

```
feat(tasks): 用 React 新增任務並拒絕空白內容

預設入口仍是 vanilla 畫面。React 遷移頁現在可以新增任務。
```

## Slice 4（已 commit）

- Double Diamond：Develop。繼續在同一原型上補完成切換，並用瀏覽器來回勾選。
- 做了什麼：拿掉 checkbox 的 `readOnly`，改為呼叫 `store.toggle`。
- 測試：`npm test` 9 項通過；`npm run build` 成功。「寫 brief」可標成完成，再改回未完成。
- 整合：直接提交 trunk `main`，commit `f557ffb`
- commit message：

```
feat(tasks): 用 React 切換任務完成狀態

預設入口仍是 vanilla 畫面。React 遷移頁現在可以勾選完成或改回未完成。
```

## Slice 5（已 commit）

- Double Diamond：Develop。React 原型補上刪除，測到刪光後回到空狀態。此時 React 行為已與原本任務管理對齊。
- 做了什麼：`App.jsx` 加上刪除按鈕。
- 測試：`npm test` 9 項通過；`npm run build` 成功。刪除「用 React 新增」「寫 brief」「切薄片」後出現「目前沒有任務。」
- 整合：直接提交 trunk `main`，commit `3f6ad95`
- commit message：

```
feat(tasks): 用 React 刪除任務

預設入口仍是 vanilla 畫面。React 遷移頁現在可以刪除任務並回到空狀態。
```

## Slice 6（已 commit）

- Double Diamond：Deliver。React 已具備同等行為後，切換預設入口、拿掉舊實作，並用接近真實的操作再測一輪。
- 做了什麼：`app/index.html` 改掛 React；刪除 `app/app.js` 與 `app/react.html`；`npm start` 改為 `vite`。`app/tasks.js` 保留。
- 測試：`npm test` 9 項通過；`npm run build` 產出 React bundle。預設 http://127.0.0.1:5173/ 可走完：空白拒絕、新增、重新整理仍在、完成、刪除後回到空狀態。
- 整合：直接提交 trunk `main`，commit `b461229`。這是重大變更，因為舊的靜態伺服器開法不再適用。
- commit message：

```
refactor(app)!: 預設改以 Vite 開啟 React 任務管理

移除 vanilla DOM 程式與遷移頁。npm start 改跑 Vite。

BREAKING CHANGE: 不能再只用靜態檔案伺服器開啟任務管理頁，需透過 Vite
```

## Deliver 當下狀態

- 目前可用：`npm start` 或 `npm run dev`，以 Vite 開啟 React 任務管理
- 行為仍是本機個人任務：列表、新增、完成、刪除、`localStorage`
- 回饋方式：之後若畫面或開啟方式不如預期，回到這份 brief 再改
- 觀察用的 python 靜態伺服器若仍佔用 4173，需要先停掉，Vite 才能用預設埠




