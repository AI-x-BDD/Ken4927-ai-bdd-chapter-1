# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先確認再開發 | 開發前問了使用者、載體、這次不做什麼。使用者選了自己用也要讓其他人看懂、Vite + React、繁中與英文可切換、只改介面文字。 |
| 先收斂範圍再開發 | 最終是介面繁中／英文切換。沒有翻譯任務內容、沒有日文、沒有記住語系、沒有新任務功能。 |
| Develop 有比較做法 | 比較過自寫字典、`react-i18next`、複製兩套畫面，最後選自寫字典。 |
| 小步測試再整合 | 每片 commit 前都跑 `npm test` 與 `npm run build`。畫面用瀏覽器操作。 |
| 未完成時不讓 trunk 變少功能 | 切換完成前，預設仍是繁中任務管理。 |
| 直接整合進 trunk | 5 個功能相關 commit 都在 `main`。 |
| 一次提交一種意圖 | 抽字典、英文詞庫、畫面切換、同步標題、窄螢幕修正分開提交。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。 |
| 觀察當下記錄 | `01` 與 `04` 在開發過程中寫入，不是全部做完才補。 |
| 取得新資訊會回跳 | 窄螢幕標題被擠斷後，回到 Develop 修版面再測。 |
| 第一片有逐片回報 | 第一片 commit 後有先停下來回報四件事。 |

## 沒有完整遵循或仍待回覆驗證

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 每一片 commit 後先回報再做下一片 | 第一片有停下來。使用者接著說不用停、做到全部完成。其後各片連續做完。最終回覆是否依序列出每片四件事，要等這輪回覆送出後才能核對，因此第四條先不勾。 |
| 以人為本要接觸更多受影響者 | 這次只向提出需求的人確認。沒有找真正的英文使用者試切換。 |

## 優化空間

1. 若之後希望重新整理仍留在英文，需要回到 Define，把「記住語系」納入範圍。
2. 畫面測試目前靠瀏覽器手測。之後若要讓 CI 也守畫面，可再補 React 測試；這次 brief 沒有要求。
3. 第四條是否成立，以這輪最終回覆有沒有依序列出每片的 Double Diamond、測試、branch、commit message 為準。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/branch-by-abstraction/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
