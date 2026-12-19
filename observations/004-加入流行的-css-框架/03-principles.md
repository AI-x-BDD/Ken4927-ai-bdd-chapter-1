# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先確認再開發 | 開發前問了使用者、載體、這次不做什麼。使用者選了自己用、現有 Vite + React 任務管理、加入 Tailwind CSS、只改畫面。 |
| 先收斂範圍再開發 | 最終是把現有任務管理改接 Tailwind。沒有新任務功能、沒有改語系、沒有後端、沒有換成 Bootstrap。 |
| Develop 有比較做法 | 比較過 Tailwind v4 + Vite plugin、Tailwind v3 + PostCSS、Bootstrap，最後選 v4 + Vite plugin。 |
| 小步測試再整合 | 每片 commit 前都跑 `npm test` 與 `npm run build`。畫面用瀏覽器操作。 |
| 未完成時不讓 trunk 變少功能 | 畫面尚未全部改接前，舊 CSS 仍讓任務管理可新增、完成、刪除。 |
| 直接整合進 trunk | 6 個功能相關 commit 都在 `main`。 |
| 一次提交一種意圖 | 工具鏈、匯入、外框、表單、列表、Preflight 分開提交。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。 |
| 觀察當下記錄 | `01` 與 `04` 在開發過程中寫入，不是全部做完才補。 |
| 取得新資訊會回跳 | 614px 寬時標題被 `sm:` 斷點改成上下排列後，回到 Develop 改回 28rem 再測。 |

## 沒有完整遵循或仍待回覆驗證

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 完成後依每個 slice 短回報 | 本輪 prompt 要求功能都完成後再依序列出每片四件事。這份原則記錄寫在最終回覆送出之前，因此第四條先不勾。 |
| 以人為本要接觸更多受影響者 | 這次只向提出需求的人確認。沒有找其他人試用新畫面。 |

## 優化空間

1. 畫面測試目前靠瀏覽器手測。之後若要讓 CI 也守畫面，可再補 React 測試；這次 brief 沒有要求。
2. 第四條是否成立，以這輪最終回覆有沒有依序列出每片的 Double Diamond、測試、branch、commit message 為準。
3. 若之後希望更接近原本米色襯線外觀，需要回到 Define，把「保留舊視覺」納入範圍。這次確認的是只改接框架。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/branch-by-abstraction/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
- https://tailwindcss.com/docs/installation/using-vite
- https://tailwindcss.com/docs/preflight
