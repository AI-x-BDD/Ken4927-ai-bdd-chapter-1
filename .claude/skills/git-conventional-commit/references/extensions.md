# 規格以外的常見擴充

Conventional Commits 1.0.0 只強制 `feat`、`fix`，以及其他 16 條結構規則。下列內容來自官網引用的 Angular 慣例、`@commitlint/config-conventional`、git trailer，**不是** 1.0.0 正文的一部分。

使用原則：

1. 先滿足 Conventional Commits 1.0.0
2. 若專案已採用下列慣例，再套用較嚴的專案規則
3. 向使用者說明時，分開講「規格要求」與「工具／Angular 慣例」

## Angular Commit Message Guidelines

官網 About 頁寫明：Conventional Commits 深受 Angular Commit Guidelines 啟發。

來源：

- https://www.conventionalcommits.org/en/about/
- https://github.com/angular/angular/blob/main/contributing-docs/commit-message-guidelines.md

Angular 現行指南重點：

- 格式：`type(scope): summary`，其後可有 body 與 footer
- header 必要；body 對 `docs` 以外的 type 為必要，且至少 20 字元
- type 限定：`build`、`ci`、`docs`、`feat`、`fix`、`perf`、`refactor`、`test`
- summary：祈使句、現在式、首字母不大寫、結尾不加句點
- body：同樣用祈使句、現在式；說明為什麼改，可比較舊行為與新行為
- footer：可放 `BREAKING CHANGE:`、`DEPRECATED:`、issue / PR 參照
- `BREAKING CHANGE:` 後接簡短摘要、空行、詳細說明與遷移指示
- revert：以 `revert: ` 開頭，後接被回退 commit 的 header；body 需包含 `This reverts commit <SHA>` 與回退原因

Angular 的 type 說明：

| type | 意義 |
|---|---|
| build | 影響建置系統或外部相依 |
| ci | CI 設定檔與腳本 |
| docs | 只改文件 |
| feat | 新功能 |
| fix | bug 修正 |
| perf | 效能改善 |
| refactor | 既非修 bug 也非新功能的程式變更 |
| test | 補測試或修正既有測試 |

注意：Angular 現行清單沒有把 `chore`、`style` 列為 type；這與 commitlint conventional 清單不同。

## @commitlint/config-conventional

Conventional Commits 1.0.0 本文把這份設定當作「其他 type」的例子，並指出它基於 Angular 慣例。

來源：

- https://github.com/conventional-changelog/commitlint
- https://github.com/conventional-changelog/commitlint/blob/master/%40commitlint/config-conventional/src/index.ts

常見 type 列舉：

- `build`
- `chore`
- `ci`
- `docs`
- `feat`
- `fix`
- `perf`
- `refactor`
- `revert`
- `style`
- `test`

prompt 說明摘要：

- `feat`：新功能
- `fix`：bug 修正
- `docs`：只改文件
- `style`：不影響程式意義的變更（空白、格式、缺少分號等）
- `refactor`：既非修 bug 也非新功能
- `perf`：改善效能
- `test`：補測試或修正測試
- `build`：建置系統或外部相依
- `ci`：CI 設定與腳本
- `chore`：其他不修改 src 或 test 的變更
- `revert`：回退先前 commit

該設定還包含**工具層**規則，例如：

- type 必須小寫
- type 與 description 不可空白
- description 不可用句點結尾
- description 不可用 sentence-case / start-case / pascal-case / upper-case
- header 最長 100
- body、footer 前要有空行（警告）
- body、footer 每行最長 100

這些長度與大小寫限制不是 Conventional Commits 1.0.0 的 MUST 條款。只有在專案啟用 commitlint conventional 時才強制執行。

## git trailer

規格第 8 條寫明 footer 靈感來自 git trailer convention。

來源：https://git-scm.com/docs/git-interpret-trailers

與本 skill 相關的重點：

- trailer 是鍵值對，簡單形式用冒號分隔
- trailer 區塊前需要空行
- 讀取 trailer 時，key 前後不可有空白；key 與分隔符之間可有空白
- 值可以折行，後續行以空白開頭
- 以 `https://` 這類 URL 開頭的行，不會被當成 trailer，避免誤判

Conventional Commits 允許的 footer 分隔符是 `: ` 或 ` #`，例如 `Refs: #123` 或 `Refs #123`。`BREAKING CHANGE` 是 token 不可含空白規則的例外；同義寫法 `BREAKING-CHANGE` 則符合一般 token 形式。

## 官網提到的工具類型

About 頁列出許多工具，本 skill 不綁定其中任何一個。常見用途：

- 撰寫輔助：commitizen、cz-cli、cz-git
- 檢查：commitlint、gitlint、commitsar
- 版本與 CHANGELOG：semantic-release、standard-version、git-cliff、conventional-changelog

若使用者要導入工具，先確認專案語言與現有 CI，再選工具；提交說明本身仍以 1.0.0 為準。
