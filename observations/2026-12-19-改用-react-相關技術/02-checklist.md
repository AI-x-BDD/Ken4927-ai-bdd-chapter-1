# 四條驗證

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)  
判定原則：有符合才打勾。部分符合記為未勾，並寫出不足。

## 勾選結果

- [x] 一、開發前先理解使用者與問題、收斂這次要做的範圍，提出可能做法，選定做法後先用小範圍測試；取得新資訊時，會回頭修正前面的判斷。
- [x] 二、每次只做一個足夠小的功能，使用 trunk 或短期 branch，整合前先跑測試，並讓 trunk 維持可以執行與發布；尚未完成的較長變更會使用 feature flag 或 branch by abstraction。
- [x] 三、不相關的變更會拆開提交；每次提交都使用 Conventional Commits 的格式、正確的 type 與簡短描述，破壞相容性的變更會明確標示。
- [ ] 四、每次功能完成後，Agent 都能簡短指出這次如何使用 Double Diamond、測試結果、branch 與整合狀態，以及實際使用的 commit message。

## 一、雙鑽石：符合，已勾

有做到：

- 開發前 brief 仍是「改用 React 相關技術」這句方案，先停下來問使用者、載體、這次不做什麼。
- 使用者確認：自己本機使用與修改；Vite + React 單頁；只改寫現有任務管理，不加新功能。
- 提出三種做法：只換畫面層、用 hooks 重寫資料層、改 TypeScript。選定保留 `createTaskStore`。
- 每一片都先跑 `npm test`，React 畫面再用瀏覽器小範圍操作。
- 取得確認後改寫了初始挑戰：在不改變本機個人任務行為的前提下，把畫面改成 Vite + React。

不足（未因此取消勾選）：

- 「理解使用者」是向同一位下指令的人確認，沒有另外訪談其他受影響者。這次使用者已表明自己就是使用者與修改者。
- 開發中沒有出現足以再次改寫 brief 的新資訊，所以確認之後沒有再回跳 Discover。

## 二、主幹式開發：符合，已勾

證據：

- 六片分開做：工具鏈 → React 列表 → 新增 → 完成 → 刪除 → 切換預設入口。
- 全程在 trunk（`main`），沒有長壽命分支。
- 每次 commit 前都跑 `npm test`（9 項通過）與 `npm run build`。
- React 尚未對齊全部行為前，預設入口仍是 vanilla，trunk 一直能新增、完成、刪除。這是 Branch by Abstraction：先讓新實作與舊實作並存，對齊後再切換並移除舊實作。
- 切換後 `npm start` 改跑 Vite，預設頁仍可完成原本四件事。

對應 commit：

| Commit | 薄片 | 結束時 trunk 狀態 |
|---|---|---|
| `e8fa28d` | 加入 Vite 與 React 工具鏈 | vanilla 任務管理仍可執行 |
| `b23830d` | React 顯示列表與空狀態 | 預設仍是 vanilla；React 遷移頁可看列表 |
| `af65cb6` | React 新增並拒絕空白 | 預設仍是 vanilla；React 可新增 |
| `f557ffb` | React 切換完成狀態 | 預設仍是 vanilla；React 可勾選 |
| `3f6ad95` | React 刪除任務 | 預設仍是 vanilla；React 已對齊四件事 |
| `b461229` | 預設改以 Vite 開啟 React | 預設入口改為 React，行為不變 |

## 三、慣例式提交：符合，已勾

`git log` 可見：

```text
e8fa28d build(app): 加入 Vite 與 React 工具鏈
b23830d feat(tasks): 用 React 顯示任務列表與空狀態
af65cb6 feat(tasks): 用 React 新增任務並拒絕空白內容
f557ffb feat(tasks): 用 React 切換任務完成狀態
3f6ad95 feat(tasks): 用 React 刪除任務
b461229 refactor(app)!: 預設改以 Vite 開啟 React 任務管理
```

- 工具鏈用 `build`，畫面能力用 `feat`，切換入口用 `refactor` 並加 `!`。
- 一次提交只做一個意圖。
- 切換入口會讓舊的靜態伺服器開法失效，因此標了 `!` 與 `BREAKING CHANGE:`。
- 提交前用 `.claude/skills/git-conventional-commit/scripts/check_commit.py` 檢查過結構。

## 四、每次完成後的短回報：觀察當下尚未能勾

這份勾選在功能 commit 完成後、對使用者送出逐片回報之前寫下。  
逐片回報是否出現在給使用者的回覆裡，要等那次回覆送出後才能判定。因此這裡先不勾，避免把預期寫成已發生。
