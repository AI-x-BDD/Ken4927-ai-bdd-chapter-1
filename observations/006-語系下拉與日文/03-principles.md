# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先確認再開發 | 開發前問了使用者與載體、下拉與國旗做法、這次不做什麼。使用者選了自己用、現有 Vite + React 任務管理、先看提案再選。 |
| 先收斂範圍再開發 | 最終是帶國旗下拉，加上日文介面。沒有新任務功能、沒有翻譯任務內容、沒有記住語系、沒有後端。 |
| Develop 有比較做法 | 比較過自訂下拉＋ SVG、自訂下拉＋ emoji、原生 select＋ emoji、原生 select 不加國旗。使用者選自訂下拉＋ SVG，繁中配台灣旗。 |
| 小步測試再整合 | 每片 commit 前都跑 `npm test` 與 `npm run build`。畫面用瀏覽器操作。 |
| 未完成時不讓 trunk 變少功能 | 日文先接到既有按鈕；改下拉與加國旗期間，任務新增、完成、刪除仍可用。 |
| 直接整合進 trunk | 3 個功能相關 commit 都在 `main`。 |
| 一次提交一種意圖 | 日文詞庫、下拉、國旗分開提交。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。 |
| 功能都完成後再寫觀察 | `observations/006-語系下拉與日文/` 在三片功能 commit 完成後才寫入。 |
| 完成後依每個 slice 短回報 | 最終回覆依序列出三片的 Double Diamond、測試、`main` 與實際 commit message。 |
| 回覆後立刻補記勾選 | 第四條先在最終回覆前不勾；回覆送出後立刻改寫觀察檔，沒有停在待核對。 |

## 沒有完整遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 以人為本要接觸更多受影響者 | 這次只向提出需求的人確認。沒有找其他人試用新下拉。 |

## 優化空間

1. 畫面測試目前靠瀏覽器手測。之後若要讓 CI 也守畫面，可再補 React 測試；這次 brief 沒有要求。
2. 國旗是簡化 SVG。若之後要更接近正式旗面比例，可再改 `LocaleFlag.jsx`。
3. 若之後要記住語系或依瀏覽器語言選預設，需要回到 Define，因為這次明確不做。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
