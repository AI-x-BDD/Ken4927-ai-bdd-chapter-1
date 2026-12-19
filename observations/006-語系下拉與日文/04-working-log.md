# 開發完成後記錄

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)

這份記錄依本輪 prompt，在功能都完成後才寫入。內容依實際發生的確認、選擇、測試與 commit 整理，用來分開「已知 / 假設 / 未知」。

## 啟用順序

1. 讀完 `/double-diamond-principle`
2. 讀完 `/git-conventional-commit`
3. 讀完 `/trunk-based-development`

## 盤點當時狀態（Discover 起點）

已知：

- repo 已有 Vite + React 本機任務管理：`app/index.html`、`app/src/App.jsx`、`app/src/main.jsx`、`app/tasks.js`、`app/i18n.js`、`app/styles.css`
- 行為是列表、新增、完成切換、刪除；資料存在 `localStorage`
- 介面可切換繁體中文與英文；切換是兩顆按鈕；使用者輸入的任務內容不翻譯
- 畫面已是高對比極簡，並接 Tailwind CSS
- 測試是 `node --test tests/*.test.js`，測 store 與 i18n，不測畫面
- 開發前再跑一次 `npm test`：19 項通過；`npm run build` 成功
- 目前在 trunk `main`，工作區乾淨，比 `origin/main` 超前 35 個 commit
- 本輪 prompt 要求：功能都完成後，才寫 observations；最後再依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際 commit message

假設（開發前尚未確認）：

- 「多國語系，改成下拉 ( 帶有國旗 )，並加上日文語系」等於改現有任務管理的語系切換，並新增日文介面
- 主要使用者仍是本機自己管理個人任務的人
- 載體仍是 Vite + React 單頁
- 國旗可能是 emoji，也可能是圖片或 SVG

未知（開發前）：

- 誰會用、誰會改這份程式
- 下拉要用原生 select 還是自訂選單
- 國旗要用 emoji 還是 SVG
- 繁體中文要配哪一面旗
- 這次明確不做的範圍：是否翻譯任務內容、是否記住語系

## 雙鑽石判斷（當下）

- 任務類型：帶做規劃與後續開發
- 目前階段：Discover。初始 brief 仍是方案假設，先確認使用者、做法、這次不做什麼
- 初始挑戰（起點，可被改寫）：多國語系改成帶國旗的下拉，並加上日文語系
- 下一步：用三個問題向使用者確認，再進入 Define

## 使用者確認（Discover 取得的新資訊）

開發前用三個問題確認，使用者選擇如下：

1. 使用者與載體：仍是我自己用，也由我之後改這份程式；繼續用現有 Vite + React 任務管理
2. 下拉與國旗：你先提案幾種做法讓我選
3. 這次不做：只改語系切換成帶國旗下拉，並加上日文介面文案；保留任務操作、localStorage、現有高對比極簡外觀；不翻譯使用者輸入的任務內容；不記住語系

這些是使用者確認後的發現，不是開發前的推論。

確認範圍後，再請使用者選定做法：

1. 下拉與國旗：自訂下拉＋ SVG 國旗（關閉時也看得到國旗；跨系統外觀一致）
2. 繁體中文國旗：台灣旗

## Define brief（已確認）

- 使用者：本機個人任務的使用者，同時也是這份程式的修改者
- 載體：現有 Vite + React 單頁，本機開啟
- 要做的事：語系切換改成帶 SVG 國旗的自訂下拉；加上日文介面
- 國旗：繁體中文用台灣旗，英文用美國旗，日文用日本旗
- 要保留的行為：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`、高對比極簡外觀、窄螢幕標題排列
- 這次不做：新任務功能、翻譯使用者輸入的任務內容、記住語系、依瀏覽器語言選預設、後端、改任務操作

## Develop 比較過的做法

1. 自訂下拉＋ SVG 國旗
2. 自訂下拉＋ emoji 國旗
3. 原生 select＋ emoji 國旗
4. 原生 select，選項只寫語系名稱，不加國旗

選定：做法 1。原因是使用者明確選了這一項。其餘三種沒有進入實作。

整合方式：小步替換。第一片先加日文詞庫，沿用既有按鈕；第二片把按鈕換成下拉；第三片再加國旗。沒有開長壽命分支，也沒有用 feature flag。

## 雙鑽石判斷（確認後）

- 任務類型：帶做規劃與後續開發
- 目前階段：Define 已收斂，Develop 已選定自訂下拉＋ SVG 國旗，接著小步實作與測試
- 初始挑戰（起點，已被改寫）：在不改變本機個人任務行為、不翻譯任務內容、不記住語系的前提下，把語系切換改成帶國旗下拉，並加上日文介面
- 下一步：第一片只加日文詞庫，畫面仍用原本按鈕

## 主幹式開發判斷（當下）

- 同時寫入者：一人加 coding agent
- 建議風格：直接提交 trunk（`main`）
- 來源：https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/

## Slice 1（已 commit）

- Double Diamond：Define 之後的 Develop 第一小步。先補日文詞庫，讓既有按鈕就能切到日文，用來小範圍確認新語言不會弄壞原本繁中／英文與任務操作。
- 做了什麼：`app/i18n.js` 新增 `ja` 詞庫，`SUPPORTED_LOCALES` 加入 `ja`；`tests/i18n.test.js` 補日文測試。`App.jsx` 原本就依 `SUPPORTED_LOCALES` 畫按鈕，因此畫面自動出現「日本語」。
- 測試：`npm test` 23 項通過；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ：出現日本語按鈕。切到日文後標題變「タスク管理」，`html lang` 是 `ja`，空白送出顯示「タスク内容を空にできません。」新增「日文測試」後任務原文仍是「日文測試」，刪除後回到「aaa」。切 English 後標題變 Task Manager；切回繁中後標題回到「任務管理」。
- 整合：直接提交 trunk `main`，commit `57ef188`
- 觀察記錄：本輪 prompt 要求功能都完成後再寫，因此這片 commit 當下還沒寫 observations。
- commit message：

```
feat(i18n): 新增日文介面詞庫並加入語系切換

畫面仍用原本的語系按鈕；任務內容不翻譯。
```

## Slice 2（已 commit）

- Double Diamond：Develop。把三顆語系按鈕換成自訂下拉，國旗尚未加上，確認三種語言仍能切換。
- 做了什麼：新增 `app/src/LanguageMenu.jsx`；`App.jsx` 改用下拉。可用 Escape 關閉。
- 測試：`npm test` 23 項通過；`npm run build` 成功。打開下拉可見繁體中文、English、日本語。選日本語後標題變「タスク管理」；空白送出顯示「タスク内容を空にできません。」選 English 後標題變 Task Manager，錯誤變成 Task cannot be empty.。選回繁中後標題回到「任務管理」。
- 整合：直接提交 trunk `main`，commit `e100eba`
- commit message：

```
feat(ui): 把語系切換改成下拉選單

選項仍顯示繁體中文、English、日本語；國旗留到下一片。
```

## Slice 3（已 commit）

- Double Diamond：Develop 收斂到帶國旗下拉，再進入 Deliver，用瀏覽器對照三種語言、任務操作、窄螢幕排列，以及重新整理後是否回到預設繁中。
- 做了什麼：新增 `app/src/LocaleFlag.jsx`，下拉關閉與展開都顯示台灣、美國、日本旗；語系名稱仍保留。
- 測試：`npm test` 23 項通過；`npm run build` 成功。關閉狀態看得到台灣旗與「繁體中文」。展開後三個選項都有對應國旗。選日本語後標題變「タスク管理」，關閉狀態顯示日本旗，`html lang` 是 `ja`。選 English 後標題變 Task Manager，顯示美國旗。新增「flag test」、勾選完成、刪除後回到「aaa」。375px 寬時標題與下拉上下排列，展開後三個選項仍看得到國旗。切到日本語後重新整理，畫面回到繁體中文，符合這次不記住語系。
- 整合：直接提交 trunk `main`，commit `c835b0a`
- commit message：

```
feat(ui): 在語系下拉顯示國旗

關閉與展開時都顯示台灣、美國、日本旗；語系名稱仍保留。
```

## 回報規則（當下）

- 每開發好一片，就馬上 commit
- 功能都完成後，才寫 observations
- 功能都完成後，最後依每個 slice 簡短指出：Double Diamond、測試結果、branch 與整合狀態、實際 commit message
- 若勾選必須等最終回覆才能判定，回覆送出後立刻改寫觀察檔

## Deliver 當下狀態

- 目前可用：`npm start` 或 `npm run dev`，以 Vite 開啟任務管理
- 語系切換已改成自訂下拉；關閉與展開都顯示國旗與語系名稱
- 可切換繁體中文、English、日本語
- 預設繁體中文；重新整理後回到繁體中文
- 原本行為仍在：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`
- 使用者輸入的任務內容不翻譯
- 窄螢幕仍在 28rem 以下把標題與語系切換改成上下排列
- 這次沒有加新任務功能、沒有記住語系、沒有後端
- 回饋方式：之後若下拉、國旗、日文或任務操作不如預期，回到這份 brief 再改

## 事後核對（回覆送出後立刻補記）

這一段不是功能完成當下的記錄。該輪最終回覆送出後，立刻依實際回覆補上。

- 本輪第四條是：功能都完成後，最後依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際 commit message。
- 最終回覆有依序列出三片：`57ef188`、`e100eba`、`c835b0a`。每一片都寫了 Double Diamond、測試、`main`、commit message。
- 因此第四條記為符合、已勾。細節見 [02-checklist.md](./02-checklist.md)。
- 觀察檔沒有停在待核對。
