# Ken4927-ai-bdd-chapter-1

## 關於這個 repo

我在這個 repo 研究三個主題

- 慣例式提交 [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- 主幹式開發 [Trunk Based Development](https://trunkbaseddevelopment.com/)
- 雙鑽石原則 [Design Council — Double Diamond](https://www.designcouncil.org.uk/resources/framework-for-innovation/)

並用 [Anthropic](https://github.com/anthropics/skills) 官方提供了一個叫做 skill-creator 這個 Skill，來分別創建這三個 skills

## 結構說明

| 路徑 | 內容 |
|---|---|
| `.claude/skills/` | Claude Code 格式的 skills |
| `.agents/skills/` | Codex／.agents 格式的 skills |
| `observations/` | 每一輪開發的觀察紀錄 |
| `VERSION` | template 版本 |

`observations/` 依開發輪次分資料夾，例如 `001-增加任務管理/`、`006-語系下拉與日文/`。每一輪通常有：

- `01-user-prompt.md`：當時使用者給的原文
- `02-checklist.md`：四條驗證的勾選結果
- `03-principles.md`：原則遵循與優化
- `04-working-log.md`：功能完成後的當下記錄（從 `002` 起才有）

## 道館作業

本 repo 用於繳交 `立刻組合三支很有幫助的 Skills - git/TBD/雙菱形流程`：

1. 我依《AI x BDD》課程平台道館頁列出的題目與完成條件，完成該館要求的 skills。
2. ~~我錄製了一支 1 分鐘內的 demo 影片，呈現 skill 的實際執行過程。~~
3. 我在《AI x BDD》課程平台的道館頁貼上本 repo 連結與影片連結，完成繳交。

## Skills 與設計想法

以下說明這個 repo 收錄的 skills，以及我設計時的考量。

### `git-conventional-commit`

- **用途**：依 Conventional Commits 1.0.0 撰寫、檢查、修正 Git 提交說明，並依提交歷史判斷 SemVer 升級。
- **使用時機**：準備 `git commit`、審查既有 commit message、整理 CHANGELOG 素材，或需要判斷 MAJOR / MINOR / PATCH 時。
- **設計想法**：希望提交說明能讓人與工具用同一套規則解讀：這次改了什麼、影響哪一層版本。因此把規格 16 條規則、檢查清單與來源連結寫進 skill，讓 AI 先看實際 diff，再產出可被解析的訊息；一次提交只表達一種意圖。
- **驗證狀態**：已驗證。在本 repo 任務管理專案跑過六輪觀察，提交都符合 Conventional Commits。

### `trunk-based-development`

- **用途**：依 trunkbaseddevelopment.com 說明主幹式開發的整合風格、日常步驟、規則與例外，並協助判斷目前做法是否符合 Trunk-Based Development。
- **使用時機**：討論分支策略、導入或評估主幹式開發、處理未完成功能／發布／hotfix，或出現 merge hell、長期分支時。
- **設計想法**：把三種整合風格、不可妥協的規則與常見誤判寫進 skill，讓判斷建立在實際整合節奏與規則上，並要求關鍵主張附上原站連結，方便回到原文核對。
- **驗證狀態**：已驗證。六輪都在 `main` 上薄片整合，trunk 維持可執行。

### `double-diamond-principle`

- **用途**：依 Design Council 的 Double Diamond 與 Framework for Innovation，把挑戰拆成 Discover、Define、Develop、Deliver，並套用四項設計原則與方法庫。
- **使用時機**：問題還不清楚、需要先釐清真正挑戰再做方案，或要診斷專案目前卡在哪一個階段時。即使沒點名雙鑽石，只要任務是先把問題搞清楚再收斂解法，也適用。
- **設計想法**：問題陳述常常只是假設。「先理解問題、再發展方案」寫成可執行步驟：先定位階段，再依發散與收斂推進，並標出該回跳的點。方法是可調整的框架，可依任務調整。
- **驗證狀態**：已驗證。第二到六輪有先確認範圍、比較做法再小範圍測試；第一輪未先確認使用者。確認步驟當時寫在 user prompt，skill 本文尚未內建。

## 三支 Skills 如何一起用在專案中

這三支 skill 管的是同一件事的不同時刻。雙鑽石先把問題搞清楚，主幹式開發把工作切小、隨時合回 `main`，慣例式提交把每一次提交寫清楚。

實際開發時：

1. **先開雙鑽石。** 需求還只是一句話時，先問清楚誰在用、這次要做什麼、這次不做什麼。範圍定下來後，再提出幾種做法讓人挑。
2. **再依主幹式開發切薄片。** 選好做法後，把工作拆成夠小的一片一片。每做完一片，先跑測試、確認程式還能用，再直接提交到 `main`。
3. **每一片用慣例式提交收尾。** 一次提交只做一件事，訊息寫成 `feat(ui): ...` 這種格式，之後看歷史就知道這次改了什麼。

以「語系改成帶國旗的下拉，並加上日文」這一輪為例：

- 雙鑽石：先確認仍是自己用、繼續用現有任務管理；比較過幾種下拉與國旗做法後，選定自訂下拉加 SVG 國旗。
- 主幹式開發：拆成三片——先加日文詞庫、再把按鈕換成下拉、最後加上國旗。三片都直接進 `main`，中間任務新增、完成、刪除一直可用。
- 慣例式提交：三片分別提交為 `feat(i18n): 新增日文介面詞庫並加入語系切換`、`feat(ui): 把語系切換改成下拉選單`、`feat(ui): 在語系下拉顯示國旗`。

![三支 Skills 如何一起用在專案中](./assets/three-skills-together.svg)

## 實際結果與優化空間

實際跑過六輪後，核對結果如下。第 1、4 點到現在仍成立。第 2、3、5 點在第一輪成立；從第二輪起，是因為 user prompt 另外寫了確認、commit 與回報，AI 才照做。三支 skill 本身還沒把這些步驟寫進去。

### 1. 每次都要先手動啟用 3 支 skill

- **實際結果**：六輪開發的 user prompt 開頭，都先依序啟用 3 支 skill。skill 沒有互相串起來；只寫「請幫我開發」時，主幹式開發與慣例式提交不一定會自己跟上。
- **優化空間**：看能否在 skill 或其他方式直接啟用，而不用寫在 user prompt。

### 2. 技術堆疊沒有先確認

- **實際結果**：第一輪「增加任務管理」是全新專案。AI 自己比較過 CLI、本機網頁、後端，選定本機網頁加 `localStorage`，沒有先問要哪一種載體。從第二輪起，prompt 要求先確認載體，才有問 Vite + React、Tailwind 這類選擇。
- **優化空間**：安排一個步驟，提出技術可能性，並讓人有機會提出改變；確認後 AI 再動工。

### 3. AI 會自己假設，而不會確認

- **實際結果**：第一輪把「個人本機待辦」當成事實，沒有先問使用情境。從第二輪起，prompt 要求 brief 仍是假設時先問兩三個問題，AI 才停下來確認。
- **優化空間**：把這一步寫進 skill。開發前若 brief 仍是假設，至少用兩三個問題確認。

### 4. 每次都要提醒才會 commit

- **實際結果**：六輪都要在 user prompt 中提示「開發好，就馬上 commit」，才會 commit。`git-conventional-commit` 目前寫的是：使用者明確要求提交時，才執行 `git commit`。
- **優化空間**：看能否在 skill 或其他方式，讓每個 slice 都自動 commit。

### 5. 全完成後不會依 slice 匯報簡短結果

- **實際結果**：第一輪全部做完後有回報，但是完整長報告，沒有依每個 slice 簡短指出 Double Diamond、測試結果、branch 與整合狀態，以及實際 commit message。從第二輪起，prompt 要求回報後，最終回覆才依序列出各片。
- **優化空間**：把這一步寫進 skill。功能都完成後，依每個 slice 簡短指出這次如何使用 Double Diamond、測試結果、branch 與整合狀態，以及實際使用的 commit message。


## 交流

這些 skills 歡迎直接取用，或依你的專案調整。如果有使用上的問題或改進建議，歡迎開 issue 與我討論。

---

## 官方宣告（以下區塊請保留）

本 repo 為[水球軟體學院](https://world.waterballsa.tw)《AI x BDD：規格驅動全自動化開發術》課程的學員產出，用於公告課程中道館作業的展示，並依[官方 Template](https://github.com/AI-x-BDD/aixbdd-skill-homework-template) 建立。

《AI x BDD：規格驅動全自動化開發術》課程四大特色：

1. **【軟工方法論＋結果導向】**
   只談 AI coding 不談軟工方法論，是不學無術！課程中強調結果導向的開發方法：只要訂好驗收標準，就可以 One-Shot 開發到位！
2. **【最完整的 SDD 概念與實作】**
   市面上最完整的 SDD 課程，一次教你 Skills、SDD、TDD、BDD 的知識與實踐，輕鬆實踐高效可靠全自動開發。
3. **【企業級實戰導入】**
   用企業級實踐導入高規格，不只學會工具，更知道如何舉一反三完全客製化企業專案需求。
4. **【課程教學方式與物超所值】**
   這是一堂理論、實務跟實戰三者兼具的 SDD 線上課程，用工作坊級別的學習體驗，不是只是教概念，而是直接帶著做！

[了解更多課程內容說明](https://waterballs.tw/Ghl6O)

## 開源專案：AI x BDD

水球老師把這套 AI x BDD 的方法論做成開源 pipeline skill：把產品迭代寫成 Gherkin，再一路帶到 RED → GREEN → REFACTOR。

覺得有幫助，歡迎給它一顆 Star：

[![Star Waterball-Software-Academy/aixbdd](https://img.shields.io/github/stars/Waterball-Software-Academy/aixbdd?style=social)](https://github.com/Waterball-Software-Academy/aixbdd)

## 相關問題洽詢管道

1. [水球軟體學院 LINE 官方帳號](https://lin.ee/STIsOLZ)
2. 客服信箱：[support@waterballsa.tw](mailto:support@waterballsa.tw)
3. [水球軟體學院（社群）Discord](https://discord.gg/Ymjz7NmZXn)

---

© 2026 水球球特務有限公司版權所有，侵害必究。
