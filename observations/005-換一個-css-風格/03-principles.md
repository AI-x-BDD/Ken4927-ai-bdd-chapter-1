# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先確認再開發 | 開發前問了使用者、載體、這次不做什麼。使用者選了自己用、現有 Vite + React 任務管理、只換視覺風格。 |
| 先收斂範圍再開發 | 最終是把現有任務管理換成高對比極簡。沒有新任務功能、沒有改語系、沒有後端、沒有換掉 Tailwind。 |
| Develop 有比較做法 | 比較過深色夜讀、紙本筆記、高對比極簡、柔和粉彩，最後由使用者選高對比極簡。 |
| 小步測試再整合 | 每片 commit 前都跑 `npm test` 與 `npm run build`。畫面用瀏覽器操作。 |
| 未完成時不讓 trunk 變少功能 | 畫面尚未全部換完前，舊區塊仍讓任務管理可新增、完成、刪除。 |
| 直接整合進 trunk | 4 個功能相關 commit 都在 `main`。 |
| 一次提交一種意圖 | 外框、標題與語系、表單、列表分開提交。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。 |
| 功能都完成後再寫觀察 | `observations/005-換一個-css-風格/` 在四片功能 commit 完成後才寫入。 |

## 沒有完整遵循或仍待回覆驗證

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 完成後依每個 slice 短回報 | 本輪 prompt 要求功能都完成後再依序列出每片四件事。這份原則記錄寫在最終回覆送出之前，因此第四條先不勾。 |
| 以人為本要接觸更多受影響者 | 這次只向提出需求的人確認。沒有找其他人試用新畫面。 |

## 優化空間

1. 畫面測試目前靠瀏覽器手測。之後若要讓 CI 也守畫面，可再補 React 測試；這次 brief 沒有要求。
2. 第四條是否成立，以這輪最終回覆有沒有依序列出每片的 Double Diamond、測試、branch、commit message 為準。
3. 若之後想改回其他三種提案風格，需要回到 Develop，重新選定後再小步改 class。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
- https://tailwindcss.com/docs/installation/using-vite
