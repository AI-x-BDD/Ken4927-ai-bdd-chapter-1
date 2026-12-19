# 資料來源

本 skill 的主要來源是 Paul Hammant 維護的 Trunk-Based Development 網站。整理日期：2026-12-19。細節以原站為準；本 skill 是操作指引，不是全文翻譯。

核對時請直接打開下列 URL。

## 本站頁面（已讀）

| 頁面 | URL | 本 skill 主要取用 |
|---|---|---|
| Introduction | https://trunkbaseddevelopment.com/ | 定義、主張、但書、歷史 |
| Context | https://trunkbaseddevelopment.com/context/ | 前提、與 CI / CD / Lean 的層級 |
| Five-minute overview | https://trunkbaseddevelopment.com/5-min-overview/ | 距離、日常實務、審查、安全網、coding agents |
| Deciding factors | https://trunkbaseddevelopment.com/deciding-factors/ | 發布節奏、故事大小、建置時間、VCS、資料庫、共同程式 |
| VCS features | https://trunkbaseddevelopment.com/vcs-features/ | 同步速度、合併、審查、CI、治理 |
| VCS choices | https://trunkbaseddevelopment.com/vcs-choices/ | Git 等工具能否做主幹式開發 |
| Feature flags | https://trunkbaseddevelopment.com/feature-flags/ | 旗標粒度、實作、CI、技術債 |
| Branch by Abstraction | https://trunkbaseddevelopment.com/branch-by-abstraction/ | 規則、步驟、適用限制 |
| Branch for release | https://trunkbaseddevelopment.com/branch-for-release/ | 切分支、cherry-pick、Merge Meister、刪除 |
| Release from trunk | https://trunkbaseddevelopment.com/release-from-trunk/ | 高節奏從 trunk 發布、fix forward |
| Styles and Trade-offs | https://trunkbaseddevelopment.com/styles/ | 三種風格、本機建置、如何選擇 |
| Continuous Integration | https://trunkbaseddevelopment.com/continuous-integration/ | CI 定義、本機與機器人、進 trunk 前驗證 |
| Committing straight to the trunk | https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/ | 直推步驟、風險、agents 直推 |
| Short-Lived Feature Branches | https://trunkbaseddevelopment.com/short-lived-feature-branches/ | 壽命、人數、合併方向、契約、worktrees |
| Fast, Green Builds | https://trunkbaseddevelopment.com/fast-green-builds/ | 快與綠、TIA、租用算力 |
| Continuous Code Review | https://trunkbaseddevelopment.com/continuous-review/ | 快速審查、PR、AI-led review |
| Continuous Delivery | https://trunkbaseddevelopment.com/continuous-delivery/ | CD 與 Continuous Deployment 的位置 |
| Concurrent development of consecutive releases | https://trunkbaseddevelopment.com/concurrent-development-of-consecutive-releases/ | 改發布順序、flags 避險 |
| Application strangulation | https://trunkbaseddevelopment.com/strangulation/ | 跨語言大型汰換 |
| Observed habits | https://trunkbaseddevelopment.com/observed-habits/ | 日常習慣清單 |
| You're doing it wrong | https://trunkbaseddevelopment.com/youre-doing-it-wrong/ | 反模式 |
| Alternative branching models | https://trunkbaseddevelopment.com/alternative-branching-models/ | GitHub flow、GitFlow、Mainline、Cascade |
| Monorepos | https://trunkbaseddevelopment.com/monorepos/ | monorepo 目標與限制 |
| Expanding Contracting Monorepos | https://trunkbaseddevelopment.com/expanding-contracting-monorepos/ | sparse checkout |
| Game Changers | https://trunkbaseddevelopment.com/game-changers/ | 歷史推力、merge queue、coding agents |
| Publications | https://trunkbaseddevelopment.com/publications/ | 站上列出的相關著作與 DevOps 報告 |
| Book | https://trunkbaseddevelopment.com/book/ | 本站內容的免費書籍版 |
| Key to branch diagrams | https://trunkbaseddevelopment.com/key/ | 圖例頁（內容以圖為主） |
| Contributions | https://trunkbaseddevelopment.com/contributions/ | 貢獻者說明 |
| Sitemap | https://trunkbaseddevelopment.com/sitemap.xml | 站內頁面清單 |

`https://trunkbaseddevelopment.com/categories/` 與 `https://trunkbaseddevelopment.com/tags/` 在 sitemap 中，擷取時回 404，未納入內容。

## 原站轉引、本 skill 有用到的站外來源

只列原站已引用、且本 skill 有用到的項目。核對時先回原站該頁，再追這些連結。

| 來源 | 出處頁 |
|---|---|
| Martin Fowler, FeatureBranch（2009） | https://trunkbaseddevelopment.com/5-min-overview/ |
| Martin Fowler, Continuous Integration（2000 / 2006） | https://trunkbaseddevelopment.com/continuous-integration/ |
| Martin Fowler, Feature Toggle / Feature Toggles | https://trunkbaseddevelopment.com/feature-flags/ |
| Martin Fowler, BranchByAbstraction | https://trunkbaseddevelopment.com/branch-by-abstraction/ |
| Martin Fowler, Application Strangulation | https://trunkbaseddevelopment.com/strangulation/ |
| Stacy Curl, Introducing Branch By Abstraction（2007） | https://trunkbaseddevelopment.com/branch-by-abstraction/ |
| Laura Wingerd & Christopher Seiwald, High-Level SCM Best Practices（1998） | https://trunkbaseddevelopment.com/branch-for-release/ 、https://trunkbaseddevelopment.com/alternative-branching-models/ |
| Jez Humble & Dave Farley, Continuous Delivery | https://trunkbaseddevelopment.com/continuous-delivery/ 、https://trunkbaseddevelopment.com/publications/ |
| Vincent Driessen, GitFlow | https://trunkbaseddevelopment.com/alternative-branching-models/ |
| GitHub Flow | https://trunkbaseddevelopment.com/alternative-branching-models/ |
| Rachel Potvin, Why Google Stores Billions of Lines of Code in a Single Repository | https://trunkbaseddevelopment.com/branch-for-release/ 、https://trunkbaseddevelopment.com/game-changers/ |
| Puppet / DORA State of DevOps Reports（2015–2017）提及 Trunk-Based Development | https://trunkbaseddevelopment.com/publications/ |

## 使用方式

- 向使用者解釋規則時，至少附上對應的 trunkbaseddevelopment.com URL。
- 若使用者要看完整論證、圖或歷史，請他打開原頁，不要只依賴本 skill 的摘要。
- 原站會更新。若摘要與原站衝突，以原站為準，並更新本 skill。
