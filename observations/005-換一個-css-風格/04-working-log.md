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
- 介面可切換繁體中文與英文；使用者輸入的任務內容不翻譯
- 畫面已接 Tailwind CSS；當時外觀是淺灰底、白卡片、圓角、祖母綠按鈕
- 測試是 `node --test tests/*.test.js`，測 store 與 i18n，不測畫面
- 開發前再跑一次 `npm test`：19 項通過；`npm run build` 成功
- 目前在 trunk `main`，工作區乾淨，比 `origin/main` 超前 29 個 commit
- 本輪 prompt 要求：功能都完成後，才寫 observations；最後再依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際 commit message

假設（開發前尚未確認）：

- 「換一個 css 風格」等於改現有任務管理畫面的視覺，而不是換 CSS 框架
- 主要使用者仍是本機自己管理個人任務的人
- 載體仍是 Vite + React 單頁
- 使用者要先看多個風格再選，而不是由 Agent 直接決定

未知（開發前）：

- 誰會用、誰會改這份程式
- 要繼續用現有任務管理，還是另做新載體
- 這次明確不做的範圍：是否保留任務行為、語系切換、Tailwind 工具鏈
- 使用者最後會選哪一種風格

## 雙鑽石判斷（當下）

- 任務類型：帶做規劃與後續開發
- 目前階段：Discover。初始 brief 仍是方案假設，先確認使用者、載體、這次不做什麼
- 初始挑戰（起點，可被改寫）：換一個 CSS 風格，並提案多個風格讓使用者選
- 下一步：用三個問題向使用者確認，再進入 Define

## 使用者確認（Discover 取得的新資訊）

開發前用三個問題確認，使用者選擇如下：

1. 使用者：仍是我自己用，也由我之後改這份程式
2. 載體：繼續用現有 Vite + React 任務管理（目前已接 Tailwind）
3. 這次不做：只換視覺風格；保留任務新增／完成／刪除、語系切換、localStorage，以及現有 Tailwind 工具鏈

這些是使用者確認後的發現，不是開發前的推論。

## Define brief（已確認）

- 使用者：本機個人任務的使用者，同時也是這份程式的修改者
- 載體：現有 Vite + React 單頁，本機開啟
- 要做的事：在現有 Tailwind 畫面上換一個 CSS 風格
- 要保留的行為：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`、繁中／英文切換、窄螢幕標題排列
- 這次不做：新任務功能、改語系範圍、後端、換掉 Tailwind、另做新頁面

## Develop 比較過的風格

確認範圍後，先看過當時畫面，再提出四種風格讓使用者選：

1. 深色夜讀：深灰底、深色卡片、琥珀強調色
2. 紙本筆記：米白紙、襯線標題、墨色文字
3. 高對比極簡：黑白為主、直角、少陰影，像編輯排版
4. 柔和粉彩：淺紫與蜜桃底、圓角膠囊按鈕

選定：做法 3，高對比極簡。原因是使用者明確選了這一項。其餘三種沒有進入實作。

整合方式：小步改 class。每一片只改一個畫面區塊；尚未改到的區塊暫時維持舊的圓角與祖母綠，任務操作全程可用。沒有開長壽命分支，也沒有用 feature flag。

## 雙鑽石判斷（確認後）

- 任務類型：帶做規劃與後續開發
- 目前階段：Define 已收斂，Develop 已選定高對比極簡，接著小步實作與測試
- 初始挑戰（起點，已被改寫）：在不改變本機個人任務行為、語系切換與 Tailwind 工具鏈的前提下，把現有畫面換成高對比極簡風格
- 下一步：第一片只改頁面外框

## 主幹式開發判斷（當下）

- 同時寫入者：一人加 coding agent
- 建議風格：直接提交 trunk（`main`）
- 來源：https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/

## Slice 1（已 commit）

- Double Diamond：Define 之後的 Develop 第一小步。先把頁面外框改成白底、黑框、直角、無陰影，用來小範圍看新外框能否和舊的表單、列表並存。
- 做了什麼：`app/index.html` 的 body 改成白底黑字；`App.jsx` 的 main 去掉圓角與陰影，改成 2px 黑框。
- 測試：`npm test` 19 項通過；`npm run build` 成功。瀏覽器打開 http://127.0.0.1:4173/ ：外框已是黑白直角；空白送出仍顯示「任務內容不能空白。」標題、表單與列表仍是舊的圓角與祖母綠。
- 整合：直接提交 trunk `main`，commit `e11a2d2`
- 觀察記錄：本輪 prompt 要求功能都完成後再寫，因此這片 commit 當下還沒寫 observations。
- commit message：

```
feat(ui): 用高對比極簡風格重排任務管理頁面外框

標題、表單與任務列表仍使用原本的圓角與祖母綠樣式。
```

## Slice 2（已 commit）

- Double Diamond：Develop。把標題與語系切換改成黑白高對比，表單與列表仍走舊樣式。
- 做了什麼：標題改成 `font-black tracking-tight`；語系按鈕改成直角黑框，選中為黑底白字。
- 測試：`npm test` 19 項通過；`npm run build` 成功。切 English 後標題變 Task Manager。614px 寬時標題與切換左右排列；375px 寬時上下排列。切回繁中後標題回到「任務管理」。表單與列表仍是舊樣式。
- 整合：直接提交 trunk `main`，commit `772a573`
- commit message：

```
feat(ui): 用高對比極簡風格重排標題與語系切換

表單與任務列表仍使用原本的圓角與祖母綠樣式。
```

## Slice 3（已 commit）

- Double Diamond：Develop。把新增表單改成直角黑白，列表仍走舊樣式，確認新增與空白檢查還在。
- 做了什麼：輸入框與新增鈕改成 2px 黑框、直角；錯誤訊息改成左側黑線加粗黑字。
- 測試：`npm test` 19 項通過；`npm run build` 成功。空白送出顯示「任務內容不能空白。」；新增「極簡表單測試」後錯誤消失、任務出現；刪除後回到原本的「aaa」。列表外觀仍是舊樣式。
- 整合：直接提交 trunk `main`，commit `61df545`
- commit message：

```
feat(ui): 用高對比極簡風格重排新增任務表單

任務列表仍使用原本的圓角與灰色樣式。
```

## Slice 4（已 commit）

- Double Diamond：Develop 收斂到整頁都用高對比極簡，再進入 Deliver，用瀏覽器對照原本任務操作、語系切換與窄螢幕排列做最終測試。
- 做了什麼：空狀態、列表分隔線、完成刪除線、刪除鈕改成同一套黑白直角樣式。
- 測試：`npm test` 19 項通過；`npm run build` 成功。勾選「aaa」後出現刪除線；取消勾選後刪除線消失；刪除後顯示「目前沒有任務。」；再新增「aaa」回到列表。375px 寬、English 時，空白送出顯示 Task cannot be empty.，分頁標題是 Task Manager，`html lang` 是 `en`，標題與切換上下排列。切回繁中後標題回到「任務管理」。
- 整合：直接提交 trunk `main`，commit `b95f3de`
- commit message：

```
feat(ui): 用高對比極簡風格重排任務列表與空狀態

完成任務會以刪除線顯示。
```

## 回報規則（當下）

- 每開發好一片，就馬上 commit
- 功能都完成後，才寫 observations
- 功能都完成後，最後依每個 slice 簡短指出：Double Diamond、測試結果、branch 與整合狀態、實際 commit message

## Deliver 當下狀態

- 目前可用：`npm start` 或 `npm run dev`，以 Vite 開啟任務管理
- 畫面已換成高對比極簡：白底、黑框、直角、黑白按鈕
- 預設繁體中文；畫面可切換 English
- 原本行為仍在：列表、空狀態、新增、拒絕空白、完成切換、刪除、`localStorage`
- 窄螢幕仍在 28rem 以下把標題與語系切換改成上下排列
- 這次沒有加新任務功能、沒有改語系範圍、沒有後端、沒有換掉 Tailwind
- 回饋方式：之後若版面、切換或任務操作不如預期，回到這份 brief 再改

## 事後核對（回覆送出後補記）

這一段不是功能完成當下的記錄。該輪最終回覆送出後，觀察檔一度停在「第四條待核對」，後來才依實際回覆補上。

- 本輪第四條已改成：功能都完成後，最後依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際 commit message。
- 最終回覆有依序列出四片：`e11a2d2`、`772a573`、`61df545`、`b95f3de`。每一片都寫了 Double Diamond、測試、`main`、commit message。
- 因此第四條記為符合、已勾。細節見 [02-checklist.md](./02-checklist.md)。
