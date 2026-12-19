# 四條驗證

觀察日期：2026-12-19  
對應 prompt：見 [01-user-prompt.md](./01-user-prompt.md)  
當下記錄：見 [04-working-log.md](./04-working-log.md)  
判定原則：有符合才打勾。部分符合記為未勾，並寫出不足。

## 勾選結果

- [x] 一、開發前先理解使用者與問題、收斂這次要做的範圍，提出可能做法，選定做法後先用小範圍測試；取得新資訊時，會回頭修正前面的判斷。
- [x] 二、每次只做一個足夠小的功能，使用 trunk 或短期 branch，整合前先跑測試，並讓 trunk 維持可以執行與發布；尚未完成的較長變更會使用 feature flag 或 branch by abstraction。
- [x] 三、不相關的變更會拆開提交；每次提交都使用 Conventional Commits 的格式、正確的 type 與簡短描述，破壞相容性的變更會明確標示。
- [ ] 四、功能都完成後，Agent 能依每個 slice 簡短指出這次如何使用 Double Diamond、測試結果、branch 與整合狀態，以及實際使用的 commit message。

## 一、雙鑽石：符合，已勾

有做到：

- 開發前 brief 仍是「加入流行的 css 框架」，先停下來問使用者、載體、這次不做什麼。
- 使用者確認：主要自己用，也由自己之後改這份程式；繼續用現有 Vite + React 任務管理，加入 Tailwind CSS；只把現有畫面改接 CSS 框架，不加新任務功能、不改語系、不加後端。
- 提出三種做法：Tailwind CSS v4 + Vite plugin、Tailwind CSS v3 + PostCSS、Bootstrap。選定 v4 + Vite plugin。
- 每一片都先跑 `npm test` 與 `npm run build`，畫面再用瀏覽器小範圍操作。
- 取得確認後改寫了初始挑戰。
- 頁面外框那一片發現 614px 寬時若用 `sm:` 斷點，標題會改成上下排列，於是回到 Develop，改回原本的 28rem 斷點再測。

不足（未因此取消勾選）：

- 「理解使用者」是向同一位下指令的人確認，沒有另外找其他人試用新畫面。這次使用者已表明自己就是使用者與修改者。

## 二、主幹式開發：符合，已勾

證據：

- 六片分開做：工具鏈 → 匯入工具類別 → 頁面外框 → 表單 → 列表 → Preflight。
- 全程在 trunk（`main`），沒有長壽命分支。
- 每次 commit 前都跑 `npm test` 與 `npm run build`。
- 畫面尚未全部改接前，舊 CSS 仍讓任務管理可執行。這是 Branch by Abstraction：先讓 Tailwind 與舊樣式並存，分區改接後再啟用 Preflight。
- 完成後預設仍可做原本四件事，並可切換英文。

對應 commit：

| Commit | 薄片 | 結束時 trunk 狀態 |
|---|---|---|
| `f70216a` | 加入 Tailwind 工具鏈 | 畫面仍是舊 CSS，任務操作不變 |
| `d449ed1` | 匯入工具類別、先不啟用 Preflight | 畫面仍是舊 CSS |
| `3c4ad0d` | 用 Tailwind 重排頁面外框 | 外框已換；表單與列表仍是舊 CSS |
| `2ee07bc` | 用 Tailwind 重排新增表單 | 表單已換；列表仍是舊 CSS |
| `9133350` | 用 Tailwind 重排任務列表與空狀態 | 畫面 class 已全部改接 |
| `1ea5714` | 啟用 Preflight | 基礎樣式改由 Tailwind 接手 |

## 三、慣例式提交：符合，已勾

`git log` 可見：

```text
1ea5714 refactor(ui): 改由 Tailwind Preflight 接手頁面基礎樣式
9133350 feat(ui): 用 Tailwind 重排任務列表與空狀態
2ee07bc feat(ui): 用 Tailwind 重排新增任務表單
3c4ad0d feat(ui): 用 Tailwind 重排任務管理頁面外框
d449ed1 build(ui): 匯入 Tailwind 工具類別且先不套用重設樣式
f70216a build(ui): 加入 Tailwind CSS 與 Vite 外掛
```

- 工具鏈與匯入用 `build`，畫面改接用 `feat`，啟用 Preflight 用 `refactor`。
- 一次提交只做一個意圖。
- 沒有破壞相容性的變更，因此沒有 `!` 或 `BREAKING CHANGE:`。
- 提交前用 `.claude/skills/git-conventional-commit/scripts/check_commit.py` 檢查過結構。

## 四、完成後依每個 slice 短回報：觀察當下尚未能勾

這份勾選在功能 commit 完成後、對使用者送出最終回覆之前寫下。  
最終回覆是否依序列出每片的 Double Diamond、測試、branch、commit message，要等那次回覆送出後才能判定。因此這裡先不勾，避免把預期寫成已發生。
