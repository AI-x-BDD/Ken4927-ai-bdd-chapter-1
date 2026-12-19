# Conventional Commits 1.0.0 規格整理

本檔整理官方規格、FAQ 與範例，供 `git-conventional-commit` 在需要完整規則時讀取。核對時以英文原文為準。

- 英文規格：https://www.conventionalcommits.org/en/v1.0.0/
- 繁中譯本：https://www.conventionalcommits.org/zh-hant/v1.0.0/

授權：Creative Commons - CC BY 3.0

## 概述

Conventional Commits 是加在 commit message 上的輕量慣例。它提供一組簡單規則，用來建立明確的提交歷史，讓自動化工具更容易撰寫。這份慣例與 SemVer 對齊，透過提交說明描述功能、修正與重大變更。

官方列出的使用理由：

- 自動產生 CHANGELOG
- 依落地提交的 type 自動判斷 SemVer 升級
- 向隊友、公眾與其他利害關係人傳達變更性質
- 觸發建置與發布流程
- 讓貢獻者較容易透過結構化歷史參與專案

## 結構元素

1. `fix`：修補程式中的 bug，對應 SemVer `PATCH`
2. `feat`：引入新功能，對應 SemVer `MINOR`
3. `BREAKING CHANGE`：footer 含 `BREAKING CHANGE:`，或在 type/scope 後加上 `!`，代表不相容的 API 變更，對應 SemVer `MAJOR`。重大變更可以出現在任何 type
4. `fix`、`feat` 以外的 type 允許使用。規格舉例：`@commitlint/config-conventional`（基於 Angular 慣例）建議 `build:`、`chore:`、`ci:`、`docs:`、`style:`、`refactor:`、`perf:`、`test:` 等
5. `BREAKING CHANGE: ` 以外的 footer 也可以提供，並遵循類似 git trailer 的慣例

追加 type 不是規格強制，對 SemVer 也沒有隱含效果，除非該提交包含重大變更。scope 可提供額外脈絡，例如 `feat(parser): add ability to parse arrays`。

## 官方範例

含 description 與重大變更 footer：

```
feat: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending other config files
```

用 `!` 標示重大變更：

```
feat!: send an email to the customer when a product is shipped
```

含 scope 與 `!`：

```
feat(api)!: send an email to the customer when a product is shipped
```

同時使用 `!` 與 `BREAKING CHANGE` footer：

```
feat!: drop support for Node 6

BREAKING CHANGE: use JavaScript features not available in Node 6.
```

沒有 body：

```
docs: correct spelling of CHANGELOG
```

含 scope：

```
feat(lang): add Polish language
```

多段 body 與多個 footer：

```
fix: prevent racing of requests

Introduce a request id and a reference to latest request. Dismiss
incoming responses other than from latest request.

Remove timeouts which were used to mitigate the racing issue but are
obsolete now.

Reviewed-by: Z
Refs: #123
```

## 規範全文（16 條）

規格中的 MUST、MUST NOT、REQUIRED、SHALL、SHALL NOT、SHOULD、SHOULD NOT、RECOMMENDED、MAY、OPTIONAL，依 RFC 2119 解釋。

1. Commits MUST be prefixed with a type, which consists of a noun, `feat`, `fix`, etc., followed by the OPTIONAL scope, OPTIONAL `!`, and REQUIRED terminal colon and space.
2. The type `feat` MUST be used when a commit adds a new feature to your application or library.
3. The type `fix` MUST be used when a commit represents a bug fix for your application.
4. A scope MAY be provided after a type. A scope MUST consist of a noun describing a section of the codebase surrounded by parenthesis, e.g., `fix(parser):`
5. A description MUST immediately follow the colon and space after the type/scope prefix. The description is a short summary of the code changes, e.g., `fix: array parsing issue when multiple spaces were contained in string`.
6. A longer commit body MAY be provided after the short description, providing additional contextual information about the code changes. The body MUST begin one blank line after the description.
7. A commit body is free-form and MAY consist of any number of newline separated paragraphs.
8. One or more footers MAY be provided one blank line after the body. Each footer MUST consist of a word token, followed by either a `:<space>` or `<space>#` separator, followed by a string value (this is inspired by the git trailer convention).
9. A footer’s token MUST use `-` in place of whitespace characters, e.g., `Acked-by` (this helps differentiate the footer section from a multi-paragraph body). An exception is made for `BREAKING CHANGE`, which MAY also be used as a token.
10. A footer’s value MAY contain spaces and newlines, and parsing MUST terminate when the next valid footer token/separator pair is observed.
11. Breaking changes MUST be indicated in the type/scope prefix of a commit, or as an entry in the footer.
12. If included as a footer, a breaking change MUST consist of the uppercase text BREAKING CHANGE, followed by a colon, space, and description, e.g., `BREAKING CHANGE: environment variables now take precedence over config files`.
13. If included in the type/scope prefix, breaking changes MUST be indicated by a `!` immediately before the `:`. If `!` is used, `BREAKING CHANGE:` MAY be omitted from the footer section, and the commit description SHALL be used to describe the breaking change.
14. Types other than `feat` and `fix` MAY be used in your commit messages, e.g., `docs: update ref docs`.
15. The units of information that make up Conventional Commits MUST NOT be treated as case-sensitive by implementors, with the exception of BREAKING CHANGE which MUST be uppercase.
16. BREAKING-CHANGE MUST be synonymous with BREAKING CHANGE, when used as a token in a footer.

繁中譯本第 12 條寫「分號」，但同條範例與英文原文都是冒號。實作時使用：

```
BREAKING CHANGE: <description>
```

## RFC 2119 對照

來源：https://www.rfc-editor.org/rfc/rfc2119

- MUST / REQUIRED / SHALL：絕對要求
- MUST NOT / SHALL NOT：絕對禁止
- SHOULD / RECOMMENDED：可有正當理由不遵循，但必須先理解並衡量後果
- SHOULD NOT / NOT RECOMMENDED：可有正當理由採取該行為，但必須先理解並衡量後果
- MAY / OPTIONAL：真正可選

## FAQ 整理

### 初始開發階段怎麼寫提交說明？

建議當作產品已經發布來寫。通常已經有人在用，即使只是同事，他們也會想知道修了什麼、什麼會壞。

對照 SemVer：`0.y.z` 代表初始開發，公開 API 不應當成穩定。這是版本號規則；提交說明仍建議寫清楚變更性質。來源：https://semver.org/

### type 要大寫還是小寫？

任何大小寫都可以，但最好保持一致。

### 一次提交符合多種 type 怎麼辦？

盡可能拆成多次提交。慣例式提交的好處之一，就是促使提交與 PR 更有組織。

### 這會不會阻礙快速開發？

它抑制的是缺乏組織的快速前進，目的是讓專案在多貢獻者、長期演進時仍能快速前進。

### 會不會讓開發者只敢用既有 type？

規格鼓勵多寫某些類型，例如 fix。除此之外，團隊可以自訂 type，並隨時間調整。

### 與 SemVer 的關係？

- `fix` → `PATCH`
- `feat` → `MINOR`
- 含 `BREAKING CHANGE` 的提交，不論 type → `MAJOR`

SemVer 摘要（https://semver.org/）：

- MAJOR：不相容的 API 變更
- MINOR：以向下相容方式新增功能
- PATCH：向下相容的 bug 修正

### 如何為規格擴充編版本？

建議用 SemVer 發布自己的擴充，規格也鼓勵這樣做。

### 不小心用錯 type？

- 用了規格內但不正確的 type（例如該 `feat` 卻寫 `fix`）：合併或發布前，建議用 `git rebase -i` 改歷史。發布後的清理依工具與流程而定。
- 用了非規格 type（例如 `feet`）：最壞情況是該提交被依規格運作的工具略過。

### 所有貢獻者都必須使用這份規格嗎？

不必。若使用 squash 工作流程，主維護者可在合併時整理提交說明，不必把負擔加在一般貢獻者身上。常見做法是系統自動 squash PR，再請維護者填入正確的合併訊息。

### 如何處理 revert？

回退可能很複雜：是否一次回退多個 commit？回退一個功能後，下一版該不該只是 patch？規格沒有明確定義 revert 行為，留給工具作者用 type 與 footer 自行設計。

官方建議之一：使用 `revert` type，並在 footer 參照被回退的 SHA：

```
revert: let us never again speak of the noodle incident

Refs: 676104e, a215868
```

## 與舊版 beta 的差異（避免套錯規則）

官網仍保留 beta 頁，例如：

- https://www.conventionalcommits.org/en/v1.0.0-beta.4/
- https://www.conventionalcommits.org/en/v1.0.0-beta.2/

beta 與 1.0.0 的重要差異：

- beta 常把重大變更寫在 body 或 footer 開頭；1.0.0 改為寫在前綴 `!` 或 footer
- beta.4 若使用 `!`，仍要求同時提供 `BREAKING CHANGE:`；1.0.0 允許只用 `!`
- 1.0.0 新增 footer token 規則、`BREAKING-CHANGE` 同義、以及 revert FAQ

執行本 skill 時只採用 1.0.0。
