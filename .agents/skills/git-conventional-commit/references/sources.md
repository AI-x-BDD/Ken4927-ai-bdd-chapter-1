# 資料來源

整理日期：2026-12-19。核對時請回到下列原始頁面。英文 1.0.0 規格優先於譯本與二手整理。

## 指定閱讀

| 來源 | 用途 |
|---|---|
| https://www.conventionalcommits.org/en/v1.0.0/ | Conventional Commits 1.0.0 正文、範例、FAQ。本 skill 的最高依據 |

## 官網相關頁面

| 來源 | 用途 |
|---|---|
| https://www.conventionalcommits.org/ | 官網首頁，內容與 1.0.0 規格頁相同 |
| https://www.conventionalcommits.org/zh-hant/v1.0.0/ | 繁體中文譯本「慣例式提交」。用來對齊中文用語 |
| https://www.conventionalcommits.org/zh-hant/ | 繁中首頁 |
| https://www.conventionalcommits.org/zh-hans/v1.0.0/ | 簡中譯本，僅作對照 |
| https://www.conventionalcommits.org/en/about/ | 規格起源、協作專案、工具與採用專案 |
| https://www.conventionalcommits.org/en/v1.0.0-beta.4/ | 舊版 beta。用來辨識已過時規則，執行時不採用 |
| https://www.conventionalcommits.org/en/v1.0.0-beta.2/ | 更早的 beta。用來辨識已過時規則，執行時不採用 |

繁中譯本第 12 條把 `BREAKING CHANGE` 後的 colon 寫成「分號」，但同條範例仍是 `BREAKING CHANGE: ...`。實作以英文原文的 colon + space 為準。

`https://www.conventionalcommits.org/zh-hant/about/` 在整理當下回傳 404，About 內容改以英文頁為準。

## 規格正文引用的外部來源

| 來源 | 規格中的角色 |
|---|---|
| https://semver.org/ | SemVer 2.0.0。說明 MAJOR / MINOR / PATCH，以及 `0.y.z` 初始開發 |
| https://www.rfc-editor.org/rfc/rfc2119 | 解釋 MUST、SHOULD、MAY 等關鍵字 |
| https://github.com/angular/angular/blob/main/contributing-docs/commit-message-guidelines.md | Angular Commit Message Guidelines。規格的靈感來源 |
| https://github.com/conventional-changelog/commitlint/blob/master/%40commitlint/config-conventional/src/index.ts | `@commitlint/config-conventional`。規格用來舉例其他 type |
| https://git-scm.com/docs/git-interpret-trailers | git trailer 格式。規格 footer 規則的靈感來源 |

## 授權

- Conventional Commits 網站內容：Creative Commons - CC BY 3.0
- Semantic Versioning：Creative Commons - CC BY 3.0

引用或改寫時保留來源連結，方便其他人回到原文核對。
