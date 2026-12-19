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
| `VERSION` | template 版本 |

## 道館作業

本 repo 用於繳交 `立刻組合三支很有幫助的 Skills - git/TBD/雙菱形流程`：

1. 我依《AI x BDD》課程平台道館頁列出的題目與完成條件，完成該館要求的 skills。
2. 我錄製了一支 1 分鐘內的 demo 影片，呈現 skill 的實際執行過程。
3. 我在《AI x BDD》課程平台的道館頁貼上本 repo 連結與影片連結，完成繳交。

## Skills 與設計想法

以下說明這個 repo 收錄的 skills，以及我設計時的考量。

### `git-conventional-commit`

- **用途**：依 Conventional Commits 1.0.0 撰寫、檢查、修正 Git 提交說明，並依提交歷史判斷 SemVer 升級。
- **使用時機**：準備 `git commit`、審查既有 commit message、整理 CHANGELOG 素材，或需要判斷 MAJOR / MINOR / PATCH 時。
- **設計想法**：希望提交說明能讓人與工具用同一套規則解讀：這次改了什麼、影響哪一層版本。因此把規格 16 條規則、檢查清單與來源連結寫進 skill，讓 AI 先看實際 diff，再產出可被解析的訊息；一次提交只表達一種意圖。
- **驗證狀態**：未驗證。內容依官方規格整理，尚未在實際專案中完整驗證。

### `trunk-based-development`

- **用途**：依 trunkbaseddevelopment.com 說明主幹式開發的整合風格、日常步驟、規則與例外，並協助判斷目前做法是否符合 Trunk-Based Development。
- **使用時機**：討論分支策略、導入或評估主幹式開發、處理未完成功能／發布／hotfix，或出現 merge hell、長期分支時。
- **設計想法**：把三種整合風格、不可妥協的規則與常見誤判寫進 skill，讓判斷建立在實際整合節奏與規則上，並要求關鍵主張附上原站連結，方便回到原文核對。
- **驗證狀態**：未驗證。內容依 trunkbaseddevelopment.com 整理，尚未在真實專案中實際驗證。

### `double-diamond-principle`

- **用途**：依 Design Council 的 Double Diamond 與 Framework for Innovation，把挑戰拆成 Discover、Define、Develop、Deliver，並套用四項設計原則與方法庫。
- **使用時機**：問題還不清楚、需要先釐清真正挑戰再做方案，或要診斷專案目前卡在哪一個階段時。即使沒點名雙鑽石，只要任務是先把問題搞清楚再收斂解法，也適用。
- **設計想法**：問題陳述常常只是假設。「先理解問題、再發展方案」寫成可執行步驟：先定位階段，再依發散與收斂推進，並標出該回跳的點。方法是可調整的框架，可依任務調整。
- **驗證狀態**：未驗證。內容依 Design Council 公開資料整理，尚未在真實專案中實際跑過。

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
