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

- repo 已有 Vite + React 本機任務管理：`app/index.html`、`app/src/App.jsx`、`app/src/main.jsx`、`app/tasks.js`、`app/styles.css`
- 行為是列表、新增、完成切換、刪除；資料存在 `localStorage`
- 畫面文字目前全是繁體中文；`html lang="zh-Hant"`
- 測試是 `node --test tests/*.test.js`，只測 store，不測畫面
- 開發前再跑一次 `npm test`：9 項通過
- 目前在 trunk `main`，工作區乾淨，比 `origin/main` 超前 16 個 commit
- 上一輪觀察寫明：brief 若仍是假設，開發前要先確認使用者、載體、這次不做什麼
- 上一輪第四條未勾的原因是：逐片回報留到全部做完才寫

假設（開發前尚未確認）：

- 「增加多國語系」等於要把現有任務管理介面做成可切換語言
- 主要使用者仍是本機自己管理個人任務的人
- 載體仍是 Vite + React 單頁
- 這次只改介面文字，不翻譯使用者輸入的任務內容

未知（開發前）：

- 誰會用、誰會改這份程式
- 要支援哪些語言、要不要畫面切換
- 這次明確不做的範圍

## 使用者確認（Discover 取得的新資訊）

開發前用三個問題確認，使用者選擇如下：

1. 使用者：主要是我自己用，但也想讓其他語言的人能看懂介面
2. 載體：繼續用現有 Vite + React 單頁；介面支援繁體中文與英文，可在畫面切換
3. 這次不做：只把現有任務管理的介面文字改成可切換語系；不翻譯使用者輸入的任務內容，也不加新任務功能

這些是使用者確認後的發現，不是開發前的推論。

使用者沒有選「把語系選擇記在本機」，因此這次不把記住語系當成範圍。

## Define brief（已確認）

- 使用者：本機個人任務的使用者，同時也是這份程式的修改者；也希望其他語言的人能看懂介面
- 載體：現有 Vite + React 單頁，本機開啟
- 要做的事：介面支援繁體中文與英文，可在畫面切換
- 要保留的行為：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`
- 這次不做：翻譯使用者輸入的任務內容、新任務功能、後端、日文或其他語言、記住語系選擇

## Develop 比較過的做法

1. 自寫字串字典 + 小函式，畫面用 React state 切換，不加新套件
2. 加入 `react-i18next` / `i18next`
3. 每個語言複製一份畫面元件

選定：做法 1。原因是這次只有兩種語言、字串不多，現有測試用 `node --test` 就能直接測字典；不加套件也能讓 trunk 維持可建置。

整合方式：Branch by Abstraction。先把介面字串抽成字典，預設仍顯示繁中，trunk 看起來不變；再補英文詞庫；最後才加上畫面切換。避免中途讓 trunk 少掉原本任務操作。

## 雙鑽石判斷（當下）

- 任務類型：帶做規劃與後續開發
- 目前階段：Define 已收斂，準備進入 Develop 的小步實作與測試
- 初始挑戰（起點，已被改寫）：在不改變本機個人任務行為、也不翻譯任務內容的前提下，讓介面能在繁體中文與英文之間切換
- 下一步：第一片只抽出繁中字串字典，畫面仍顯示繁中

## 主幹式開發判斷（當下）

- 同時寫入者：一人加 coding agent
- 建議風格：直接提交 trunk（`main`）
- 尚未開始功能變更，因此還沒有本輪 commit

## 逐片回報規則（當下）

每一片 commit 後，先對使用者回報四件事，再做下一片：

1. Double Diamond 走到哪
2. 測試結果
3. branch / 整合狀態
4. 實際 commit message

## Slice 1（已 commit）

- Double Diamond：Define 之後的 Develop 第一小步。先把介面字串抽成字典，畫面仍顯示繁中，用來降低後續加英文與切換的風險。
- 做了什麼：新增 `app/i18n.js`、`tests/i18n.test.js`；`App.jsx` 改從字典取字。預設語系仍是 `zh-Hant`。
- 測試：`npm test` 14 項通過（原 9 項 store + 5 項 i18n）；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ：空白送出顯示「任務內容不能空白。」；新增「語系測試」後可標成完成，再刪除後回到原本的「aaa」。
- 整合：直接提交 trunk `main`，commit `6f81cac`
- 觀察記錄：`01-user-prompt.md` 與本檔已在開發當下寫入；觀察檔尚未提交，避免和功能薄片混在同一個 commit。
- 逐片回報：這一 commit 完成後先停下來，對使用者回報四件事，再做下一片。
- commit message：

```
refactor(i18n): 把任務管理介面字串抽成字典

畫面仍預設顯示繁體中文。後續再補英文詞庫與切換。
```

## 使用者改口（當下）

第一片回報後，使用者說：「不用停下來，一直做到全部完成」。因此後續薄片不再等確認，但仍每片 commit、當下寫觀察記錄。逐片四件事改在全部做完後依序寫進回覆。

## Slice 2（已 commit）

- Double Diamond：Develop。英文詞庫先做成可測的第二套字串，畫面仍走繁中，用來確認兩套鍵一致。
- 做了什麼：`app/i18n.js` 加上 `en` 詞庫；`tests/i18n.test.js` 補英文鍵與字串測試。`App.jsx` 仍固定 `DEFAULT_LOCALE`。
- 測試：`npm test` 18 項通過；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ，標題、標籤、按鈕仍是繁中，沒有切換控制。
- 整合：直接提交 trunk `main`，commit `abc4b3b`
- commit message：

```
feat(i18n): 補上任務管理的英文詞庫

畫面仍預設顯示繁體中文。英文詞庫先進入 trunk，切換稍後再加。
```

## Slice 3（已 commit）

- Double Diamond：Develop 收斂到可切換的介面。用瀏覽器小規模測試繁中／英文來回切換。
- 做了什麼：畫面加上「繁體中文 / English」切換；錯誤訊息改存 key，切語系時跟著變。任務內容不翻譯。重新整理後回到預設繁中，因為 brief 沒有要求記住語系。
- 測試：`npm test` 19 項通過；`npm run build` 成功。瀏覽器：預設繁中；切 English 後標題、按鈕、空白錯誤變成英文；任務「aaa」「不要翻譯我」維持原文；英文狀態可完成與刪除；切回繁中後錯誤也回到「任務內容不能空白。」
- 當時仍未同步：瀏覽器分頁標題在英文狀態仍是「任務管理」。這留給下一片。
- 整合：直接提交 trunk `main`，commit `41ec2a5`
- commit message：

```
feat(i18n): 讓任務管理介面可切換繁中與英文

使用者輸入的任務內容維持原文。重新整理後回到預設繁體中文。
```

## Slice 4（已 commit）

- Double Diamond：Deliver。切換已可用後，補上頁面語言與分頁標題，並用接近真實的操作再測。
- 做了什麼：`App.jsx` 在語系改變時更新 `document.documentElement.lang` 與 `document.title`。
- 測試：`npm test` 19 項通過；`npm run build` 成功。切到 English 後分頁標題是 Task Manager，`html lang` 是 `en`；切回繁中後標題回到「任務管理」，`lang` 回到 `zh-Hant`。空白送出仍顯示「任務內容不能空白。」
- 新發現：375px 寬時，標題「任務管理」被切換鈕擠成「任務管 / 理」。這要回到 Develop 修版面，不能當成已交付完成。
- 整合：直接提交 trunk `main`，commit `8174ac2`
- commit message：

```
feat(i18n): 切換語系時同步頁面語言與標題

切到英文時 html lang 改為 en，分頁標題改為 Task Manager。
```

## Slice 5（已 commit）

- Double Diamond：Deliver 測試發現窄螢幕標題被擠斷，回到 Develop 修版面，再測一次。
- 做了什麼：`app/styles.css` 在寬度小於 28rem 時，把標題與語系切換改成上下排列。
- 測試：`npm test` 19 項通過；`npm run build` 成功。375px 寬時，「任務管理」與「Task Manager」都維持一行；切換鈕在標題下方。桌面寬度仍是左右排列。
- 整合：直接提交 trunk `main`，commit `40b3142`
- commit message：

```
fix(i18n): 窄螢幕改為上下排列標題與語系切換

避免「任務管理」被切換按鈕擠成兩行。
```

## Deliver 當下狀態

- 目前可用：`npm start` 或 `npm run dev`，以 Vite 開啟任務管理
- 預設繁體中文；畫面可切換 English
- 介面文字、空白錯誤、無障礙標籤、分頁標題、`html lang` 會跟著語系變
- 使用者輸入的任務內容維持原文
- 重新整理後回到繁體中文，因為這次 brief 沒有要求記住語系
- 回饋方式：之後若切換、翻譯或版面不如預期，回到這份 brief 再改

