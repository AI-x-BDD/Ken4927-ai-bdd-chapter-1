---
name: git-conventional-commit
description: 依 Conventional Commits 1.0.0 撰寫、檢查、修正 Git 提交說明，並對應 SemVer 版本升級。只要使用者提到 git commit、提交說明、commit message、慣例式提交、Conventional Commits、CHANGELOG、版本號升級，或要求幫忙寫、改、審查 commit，就使用本 skill。
---

# 慣例式提交（Conventional Commits）

**驗證狀態：已驗證。** 本 skill 依官方規格整理。學員已在本 repo 任務管理專案跑過六輪觀察，提交都符合 Conventional Commits。

本 skill 讓你依 [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) 產出人與機器都能讀的提交說明。規格與 SemVer 對齊：用提交說明描述功能、修正與重大變更。

與使用者溝通、說明、檢查報告一律使用繁體中文。`type`、`scope`、指令、規格關鍵字維持原文。

## 何時使用

在下列情況啟用本 skill：

- 使用者要求寫、改、審查、解釋 Git commit message
- 使用者提到慣例式提交、Conventional Commits、`feat`、`fix`、`BREAKING CHANGE`
- 準備執行 `git commit`，或整理 squash merge 用的提交說明
- 需要依提交歷史判斷 SemVer 升級（MAJOR / MINOR / PATCH）或整理 CHANGELOG 素材

使用者只是在討論 Git 觀念、但沒有要處理提交說明時，不必套用本 skill。

## 先讀哪些檔

1. 先依本檔步驟執行。
2. 需要完整 16 條規範、FAQ、官方範例時，讀 [references/specification.md](references/specification.md)。
3. 專案明顯採用 Angular / commitlint 慣例，或使用者要求那些額外 type 時，讀 [references/extensions.md](references/extensions.md)。
4. 需要核對原文或交代出處時，讀 [references/sources.md](references/sources.md)。
5. 需要機器檢查結構時，執行 `python scripts/check_commit.py`。

規格正文以英文 1.0.0 為準。繁中譯本可對照，但第 12 條把 colon 誤寫成「分號」，實作時仍用 `BREAKING CHANGE: `（冒號加空格）。

## 關鍵字

| 關鍵字 | 意義 |
|---|---|
| Conventional Commits / 慣例式提交 | 加在 commit message 上的輕量慣例 |
| type | 提交類型，必要。規格強制 `feat`、`fix`；其餘可自訂 |
| scope | 可選。括號中的名詞，描述程式區塊 |
| description | 必要。冒號與空格後的簡短摘要 |
| body | 可選。描述後空一行開始的補充說明 |
| footer | 可選。類似 git trailer 的中繼資料 |
| `!` | 放在 `:` 前，標示重大變更 |
| `BREAKING CHANGE` | 頁腳中的重大變更標記，必須大寫 |
| SemVer | `MAJOR.MINOR.PATCH`。`fix`→PATCH、`feat`→MINOR、重大變更→MAJOR |
| CHANGELOG | 可由結構化提交歷史自動產生的變更日誌 |

## 方法論

把每次提交寫成「這次改了什麼、影響哪一層版本」的明確紀錄，讓人與工具都能依同一套規則解讀歷史。

核心對應：

- `fix`：修 bug → SemVer `PATCH`
- `feat`：新功能 → SemVer `MINOR`
- 任何 type 只要含重大變更 → SemVer `MAJOR`
- `docs`、`chore` 等其他 type：規格允許，但本身不隱含 SemVer 升級（除非含重大變更）

一次提交只表達一種意圖。若同時符合多種 type，盡可能拆成多次提交。

## 訊息結構

```
type[optional scope]: description

[optional body]

[optional footer(s)]
```

最小合法例子：

```
docs: correct spelling of CHANGELOG
```

含 scope：

```
feat(parser): add ability to parse arrays
```

## 執行步驟

依任務類型走對應流程。產出前都先完成「判斷變更本質」。

### A. 判斷變更本質

1. 若在 git repo 內，先看實際變更，不要只靠使用者口述：
   - `git status`
   - `git diff` 與 `git diff --staged`
   - `git log -8 --oneline`（對齊專案既有語氣與 type 大小寫）
2. 判斷這次提交的**主要意圖**，只能選一個主 type：
   - 修錯誤行為 → `fix`
   - 新增功能 → `feat`
   - 只改文件 → `docs`
   - 不改行為的重構 → `refactor`
   - 效能改善 → `perf`
   - 補測試或修正測試 → `test`
   - 建置系統或外部相依 → `build`
   - CI 設定 → `ci`
   - 格式、空白、不影響意義的樣式 → `style`
   - 回退先前 commit → 可用 `revert`（規格未強制，見例外）
   - 其他維護、且不符合上面各類 → `chore`
3. 若一次變更同時是 feat 又是 fix，或混了重構與功能：建議拆 commit。使用者堅持一次提交時，選對版本影響最大的 type，並在 body 說明其餘內容。
4. 判斷是否為重大變更：公開 API、設定鍵、CLI 參數、預設行為、支援環境等，會讓既有使用者必須改用法。重大變更可以搭配任何 type。若這次既不是新功能也不是修 bug，就選最符合意圖的 type（例如 `refactor`），再用 `!` 或 `BREAKING CHANGE` 標示，不要只因為會破壞相容就改寫成 `feat`。
5. 若專案有 `commitlint`、`.commitlintrc*`、`CONTRIBUTING` 或既有 commit 慣例，以專案規則為準；專案規則比規格更嚴時，遵守專案規則。

### B. 撰寫提交說明

1. 組出第一行：`type` + 可選 `(scope)` + 可選 `!` + `: ` + `description`。
2. `scope` 用描述程式區塊的名詞，例如 `parser`、`api`、`auth`。沒有清楚區塊就省略。
3. `description` 寫這次程式變更的短摘要。description 與 body 使用繁體中文；`type`、`scope`、footer token、`BREAKING CHANGE` 維持規格原文。若目標 repo 已有明確語言慣例，跟隨該 repo；沒有慣例時，同一專案保持一致。
4. 需要交代動機、前後差異、遷移方式時，空一行後寫 body。body 可有多段。
5. 需要 issue、reviewer、重大變更說明時，在 body 後再空一行寫 footer。
6. 若有重大變更，必須用下列至少一種方式標示：
   - 第一行使用 `!`，例如 `feat(api)!: send an email when a product is shipped`
   - 頁腳使用 `BREAKING CHANGE: ` 加上說明
   - 兩者可同時使用；若只用 `!` 而省略頁腳，description 必須能說明這項重大變更
7. 用下方檢查清單自審；在 repo 內可再跑：

```bash
python .claude/skills/git-conventional-commit/scripts/check_commit.py --message-file <檔案>
```

若 skill 位於 `.agents/skills/`，改用該路徑下的同一支腳本。

8. 把完整提交說明交給使用者確認。使用者明確要求提交時，才執行 `git commit`。提交說明用 HEREDOC 傳入，保留空行：

```bash
git commit -m "$(cat <<'EOF'
feat(parser): add ability to parse arrays

EOF
)"
```

9. 提交後用 `git status` 確認成功。不要擅自 `push`、不要改 git config、不要用 `--no-verify` 跳過 hook。

### C. 檢查既有提交說明

1. 取得待檢查文字：使用者貼上的訊息、`git log -1 --format=%B`，或指定範圍的 `git log`。
2. 逐條對照規格 16 條規則與本檔檢查清單。
3. 區分三層結果：
   - **不符合規格**：缺 type、缺 `: `、缺 description、重大變更未標示、`BREAKING CHANGE` 未大寫等
   - **符合規格但不符合專案慣例**：例如專案要求小寫 type、限制 type 清單
   - **符合規格**：可被工具解析
4. 給出修正後的完整訊息，並簡短說明改了哪幾條規則。
5. 需要對照原文時，附上 [references/sources.md](references/sources.md) 的連結。

### D. 判斷 SemVer 升級

只根據**已落地、且符合慣例**的提交來建議版本：

1. 任一提交含重大變更 → 建議 `MAJOR`
2. 否則任一提交為 `feat` → 建議 `MINOR`
3. 否則若有 `fix` → 建議 `PATCH`
4. 只有 `docs`、`chore`、`ci` 等其他 type，且無重大變更 → 規格不要求因這些 type 升級；若專案仍要發版，說明這是專案政策，不是規格推論
5. 提醒：SemVer 的 `0.y.z` 屬初始開發，公開 API 不應當成穩定；但 Conventional Commits FAQ 仍建議從一開始就依已發布產品的方式寫提交說明

## 規格規則（執行時必須遵守）

關鍵字 MUST / MUST NOT / SHOULD / MAY 依 RFC 2119 解釋。

1. 提交必須以 type 開頭。type 是名詞，後接可選 scope、可選 `!`，以及必要的冒號與空格。
2. 新增功能必須用 `feat`。
3. 修正 bug 必須用 `fix`。
4. scope 可選；若使用，必須是描述程式區塊的名詞，並放在括號內。
5. description 必須緊接在 type/scope 前綴的冒號與空格之後。
6. body 可選；若使用，必須在 description 後空一行才開始。
7. body 為自由格式，可有多段。
8. footer 可選；若使用，必須在 body 後空一行。每個 footer 為 token，後接 `: ` 或 ` #`，再接值。
9. footer token 的空白必須改成 `-`，例如 `Acked-by`。例外：`BREAKING CHANGE` 可含空白。
10. footer 的值可含空白與換行；解析在下一個合法 token/分隔符出現時結束。
11. 重大變更必須標在 type/scope 前綴，或寫在 footer。
12. 若寫在 footer，必須是大寫 `BREAKING CHANGE`，後接冒號、空格與說明。
13. 若標在前綴，必須在 `:` 前立刻放 `!`。使用 `!` 時，footer 的 `BREAKING CHANGE:` 可省略，此時 description 應當用來說明重大變更。
14. `feat`、`fix` 以外的 type 可以使用。
15. 實作解析時，除了必須大寫的 `BREAKING CHANGE`，其餘單位不得區分大小寫。
16. 作為 footer token 時，`BREAKING-CHANGE` 必須視為與 `BREAKING CHANGE` 同義。

補充：

- FAQ：type 大小寫皆可，但同一專案最好一致。預設建議小寫，因常見工具與 Angular 慣例如此。
- 其他 type 由規格允許，但不由規格強制，也沒有隱含 SemVer 效果。

## 檢查清單

產出或審查時逐項確認：

- [ ] 第一行符合 `type[(scope)][!]: description`
- [ ] 冒號後有一個空格
- [ ] description 非空
- [ ] 新功能用 `feat`，修 bug 用 `fix`
- [ ] 有 body 或 footer 時，description 後有空行
- [ ] 有 footer 時，footer 前有空行
- [ ] footer token 使用 `-` 而非空白（`BREAKING CHANGE` 除外）
- [ ] 重大變更已用 `!` 或 `BREAKING CHANGE:` / `BREAKING-CHANGE:` 標示
- [ ] 若只用 `!`，description 有說明重大變更
- [ ] 一次提交沒有硬塞多種互不相關的意圖
- [ ] 若專案有 commitlint 或貢獻指南，額外規則也通過

## 適用條件

- 適用於要建立明確、可被工具解析之提交歷史的專案
- 適用於要自動產生 CHANGELOG、推算 SemVer、觸發建置或發布流程的專案
- 初始開發階段也適用：FAQ 建議當作產品已發布來寫
- squash merge 流程也適用：一般貢獻者可以不寫慣例式提交，由維護者在合併時整理成合格訊息
- 團隊可擴充自己的 type，並隨時間調整；擴充規格本身建議用 SemVer 發布

## 例外與邊界

- **貢獻者不必全員遵守**：squash 工作流程下，維護者可在合併時改寫訊息。
- **寫錯 type**：若用了規格內但不正確的 type（例如該用 `feat` 卻用 `fix`），合併或發布前建議用 `git rebase -i` 修正；發布後的清理方式依專案工具與流程而定。
- **type 拼錯或不在規格內**（例如 `feet`）：最壞情況是該提交被依規格運作的工具略過。
- **revert**：規格沒有定義回退該如何影響版本。FAQ 建議使用 `revert` type，並在 footer 以 `Refs:` 列出被回退的 SHA。
- **`!` 與頁腳**：1.0.0 允許只用 `!`；舊的 beta 版曾要求同時保留 `BREAKING CHANGE`。以 1.0.0 為準。
- **其他 type 與版本**：`chore`、`docs` 等不會因為 type 本身觸發 PATCH/MINOR；只有重大變更會讓它們對應 MAJOR。
- **大小寫**：規格允許任意大小寫；commitlint conventional 設定常強制小寫 type。先看專案。
- **Angular / commitlint 的額外限制**：例如 header 最長 100、description 結尾不加句點、body 每行 100 字。這些是工具或 Angular 慣例，不是 Conventional Commits 1.0.0 正文。
- **SemVer `0.y.z`**：版本號規則與提交說明規則分開處理。提交說明仍建議寫清楚 feat / fix / breaking。

## 輸出格式

### 撰寫或修正時

```markdown
## 建議提交說明

（完整 message，放在程式碼區塊中）

## 判斷

- 主要意圖：
- type / scope：
- 是否重大變更：
- 建議 SemVer 影響：

## 檢查結果

- 規格：通過 / 未通過（列出未通過規則編號）
- 專案慣例：通過 / 未通過 / 未發現額外規則

## 資料來源

- https://www.conventionalcommits.org/en/v1.0.0/
```

### 只做審查時

列出：原文、是否符合規格、違規點、建議修正稿、來源連結。

## 範例

**新功能**

輸入：新增可用設定物件擴充其他設定。  
輸出：

```
feat: allow provided config object to extend other configs
```

**修 bug，含 body 與多個 footer**

```
fix: prevent racing of requests

Introduce a request id and a reference to latest request. Dismiss
incoming responses other than from latest request.

Remove timeouts which were used to mitigate the racing issue but are
obsolete now.

Reviewed-by: Z
Refs: #123
```

**重大變更，頁腳寫法**

```
feat: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending other config files
```

**重大變更，`!` 寫法**

```
feat(api)!: send an email to the customer when a product is shipped
```

**重大變更但不屬於新功能**

```
refactor(api)!: rename userName response field to username

BREAKING CHANGE: GET /v1/users now returns `username` instead of `userName`
```

**回退（FAQ 建議，非規格強制）**

```
revert: let us never again speak of the noodle incident

Refs: 676104e, a215868
```

## 資料來源

完整清單見 [references/sources.md](references/sources.md)。執行與核對時至少回到：

1. 規格正文：https://www.conventionalcommits.org/en/v1.0.0/
2. 繁中對照：https://www.conventionalcommits.org/zh-hant/v1.0.0/
3. 背景與工具：https://www.conventionalcommits.org/en/about/
4. SemVer：https://semver.org/
5. RFC 2119：https://www.rfc-editor.org/rfc/rfc2119
