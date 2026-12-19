# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先確認再開發 | 開發前問了使用者、載體、這次不做什麼。使用者選了本機自己使用、Vite + React、只改寫不加功能。 |
| 先收斂範圍再開發 | 最終仍是列表、新增、完成、刪除、`localStorage`。沒有截止日期、多人、後端、Next.js。 |
| Develop 有比較做法 | 比較過只換畫面、hooks 重寫資料層、TypeScript，最後保留 `createTaskStore`。 |
| 小步測試再整合 | 每片 commit 前 `npm test` 9 項通過，並跑 `npm run build`。React 畫面用瀏覽器操作。 |
| 未完成時不讓 trunk 變少功能 | React 對齊前，預設仍開 vanilla。對齊後才切換。 |
| 直接整合進 trunk | 6 個功能相關 commit 都在 `main`。 |
| 一次提交一種意圖 | 工具鏈、列表、新增、完成、刪除、切換入口分開提交。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。切換入口標了 `!` 與 `BREAKING CHANGE:`。 |
| 觀察當下記錄 | `01` 與 `04` 在開發過程中寫入，不是全部做完才補。 |

## 沒有完整遵循或仍待回覆驗證

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 每次功能完成後立刻對使用者短回報 | 開發過程中有逐片 commit 與當下記錄。給使用者的逐片回報要等這輪回覆送出後才能核對，因此第四條先不勾。 |
| 以人為本要接觸更多受影響者 | 這次只向提出需求的人確認。使用者已表明自己就是使用者與修改者。 |

## 優化空間

1. 切換完成後，若本機 4173 還跑著舊的靜態伺服器，要先停掉再 `npm start`。
2. 畫面測試目前靠瀏覽器手測。之後若要讓 CI 也守畫面，可再補 React 測試；這次 brief 沒有要求。
3. 第四條是否成立，以這輪回覆有沒有逐片寫出 Double Diamond、測試、branch、commit message 為準。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/branch-by-abstraction/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
