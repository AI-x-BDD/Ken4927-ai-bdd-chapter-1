# 原則遵循與優化

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
對應勾選：見 [02-checklist.md](./02-checklist.md)

這份記錄依實際結果撰寫。推論與發現分開標示。

## 有遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 先收斂範圍再開發 | 最終範圍是本機個人任務的列表、新增、完成、刪除。程式在 `app/`，沒有截止日期、多人、多語系。 |
| Develop 有比較做法 | 比較過 CLI、本機網頁、後端，最後做成 `app/index.html` 這一頁。 |
| 小步測試再整合 | 測試從列表的 3 項增加到 9 項。每片 commit 前都跑 `npm test`。 |
| 直接整合進 trunk | 4 個 commit 都在 `main`：`bed5994`、`9f24a4d`、`a7b888c`、`23c8800`。 |
| trunk 維持可執行 | 第一片就能開列表頁；後續每片都是可操作的增量。可用 `npm start` 開 http://127.0.0.1:4173/ 。 |
| 一次提交一種意圖 | 4 個 `feat(tasks)`。變更落在 `app/`、`tests/`，第一片另外加入 `package.json`。 |
| Conventional Commits 格式 | 第一行都是 `type(scope): description`。 |

## 沒有完整遵循

| 原則 | 從哪個實際結果看出來 |
|---|---|
| 以人為本要先接觸受影響的人 | 沒有先問使用情境。「個人本機待辦」是假設，不是訪談或確認後的發現。 |
| 協作與共創 | brief 沒有先取得使用者同意，就開始寫程式。 |
| 取得新資訊就回跳 | 四片一路做完，沒有因新發現改範圍。 |
| 每次功能完成後都短回報 | 中間只有內部進度；完整說明留到最後一次回覆。因此第四條未勾。 |
| 觀察要當下記錄 | 這次是開發完成後，才被要求開觀察資料夾。本記錄屬事後整理。 |

## 優化空間

1. 開發前若 brief 仍是假設，先用兩三個問題確認使用者、載體、這次不做什麼。
2. 每一片 commit 後立刻回報四件事：Double Diamond 走到哪、測試結果、branch / 整合狀態、實際 commit message。
3. 觀察記錄改成開發當下寫，避免事後補敘把推論寫成發現。
4. 第一片同時放入 `package.json` 與列表功能。若再拆成「可跑的空專案」與「列表功能」兩次提交，意圖會更乾淨。

## 資料來源

- https://www.designcouncil.org.uk/resources/framework-for-innovation/
- https://www.designcouncil.org.uk/resources/the-double-diamond/
- https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
- https://www.conventionalcommits.org/en/v1.0.0/
