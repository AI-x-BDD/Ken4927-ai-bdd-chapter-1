# 方法論、關鍵字與適用條件

來源以 [sources.md](sources.md) 為準。本檔整理方法論本身，供執行 skill 時查閱。

## 關鍵字

| 關鍵字 | 在本方法論中的意思 |
|---|---|
| Trunk-Based Development | 開發者在單一共用分支協作，並抵抗長壽命開發分支 |
| trunk / main | 團隊聚焦開發的那一條分支；Git 自 2020 年起多稱 main |
| merge hell | 長壽命分支累積差異後，合併變得困難、易錯、耗時 |
| Continuous Integration (CI) | 頻繁整合到共用程式線並加以驗證；與主幹式開發高度重疊 |
| Continuous Delivery (CD) | 把已驗證建置自動部署到 QA / UAT；建立在 CI 之上 |
| Continuous Deployment | 自動部署到正式環境，可能每個提交都上線 |
| short-lived feature branch | 為審查與合併前建置而存在的短命分支，活一兩天後刪除 |
| Pull Request / Merge Request | 把短壽命分支送審、送 CI 的常見入口 |
| patch review | 變更先放在 VCS 外的審查系統（Gerrit、Mondrian 等），通過才進 trunk |
| feature flags / feature toggles | 用開關控制行為，讓未完成或未要上線的程式仍可進 trunk |
| Branch by Abstraction | 在 trunk 上以抽象層逐步替換實作，避免為大型變更開長分支 |
| application strangulation | 在行程外逐步把流量從舊系統導向新系統 |
| branch for release | 發布節奏較慢時，需要時才從 trunk 切出 release branch |
| release from trunk | 高節奏團隊直接從 trunk 發布，缺陷用 fix forward |
| cherry-pick | 只把特定提交從 trunk 帶到 release branch |
| fix forward / roll forward | 在 trunk 修好再發布，不靠回退舊版本當常態 |
| chasing HEAD | 一天多次從 trunk 同步，跟上隊友提交 |
| don’t break the build | 每次提交都必須讓建置保持通過 |
| always release ready | 隨時能在短時間內從 trunk 穩定出貨 |
| facilitating commit | 先把大規模搬移、重新命名等讓隊友好吸收的變更單獨送進 trunk |
| shared nothing | 開發者工作站能在斷網下建置、測試、跑起應用 |
| common code ownership | 開發者可改自己原先未參與的程式，但要守標準並接受快速審查 |
| thin vertical slice | 故事盡量切成能短時間完成、貫穿各層的薄片 |
| merge queue / commit queue | 把進入 trunk 的變更序列化，並對「即將成為的 trunk」做驗證 |
| monorepo | 多個應用／服務／函式庫共用一個 trunk，並在原始碼層級相依 |
| distance | 尚未進入共用分支的程式，與可部署整合之間的距離 |
| build cop | 建置變慢或 CI 批次處理時，協助鎖定、二分、回退的角色 |
| AI-led review | 由獨立審查 agent 先讀變更，人類負責意圖、抽查與仲裁 |
| Test Impact Analysis | 依覆蓋率地圖只跑受變更影響的測試，讓本機建置保持快速 |

## 一句話與目標

來源：[Introduction](https://trunkbaseddevelopment.com/)

開發者在稱為 trunk 的單一分支出協作，用已記載技術抵抗其他長壽命開發分支，從而避開 merge hell、不弄壞建置。

Frank Compagner 的說法被站上引用：分支會在開發者之間製造距離，而這正是要避免的。這裡的距離指的是：尚未進入共用分支的程式，可能在合併時弄壞未預期之處、難以合併、直到合併才發現重複工作，或出現「建置仍過、但不相容／不受歡迎」的問題。主幹式開發把這段距離縮到最短。

來源：[Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/)

## 它在交付體系中的位置

來源：[Context](https://trunkbaseddevelopment.com/context/)

由下而上：

1. 穩固的開發基礎設施（VCS、能建置與執行的工作站；現代常包含 Infrastructure as Code）
2. **Trunk-Based Development**（原始碼工作流，以及個別貢獻者對該工作流的義務）
3. Continuous Integration（再加上機器對損壞與不相容發出早期警告）
4. Continuous Delivery
5. Lean Experiments（在前三層穩固後才最有效）

DevOps 包住這些層：至少是把開發最佳實務擴到維運。

站上區分：個人實踐 Trunk-Based Development，團隊實踐 CI。

來源：[Continuous Integration](https://trunkbaseddevelopment.com/continuous-integration/)

## 三種風格

來源：[Styles and Trade-offs](https://trunkbaseddevelopment.com/styles/)

### 1. 直接提交 trunk

傳統做法：在本機完成整合步驟後，直接 commit/push 到共用 trunk。適合極高吞吐，但依賴開發者極度確定不會弄壞建置。若弄壞，就手動或自動 revert，並希望沒有人已把壞提交拉到工作站；或工程上只讓人拉「已知通過」的提交。

建置時間與提交頻率必須匹配。例如建置 10 秒、每五分鐘一個提交，狀況良好；建置五分鐘、每十秒一個提交，就該換風格。

細節：[Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/)

### 2. 短壽命功能分支

Git / Mercurial 讓分支變便宜；GitHub Pull Request 讓審查成為預設。團隊可以走 PR，同時仍做主幹式開發——前提是分支短命、審查被優先處理、合併前有建置驗證。

代價：必須說服同事在你需要的時間內完成審查。若審查與建置都慢，故事會被拉成多日，反而遠離 Continuous Delivery。

細節：[Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/)

### 3. Coupled patch review

Google 在 2000 年代碰到「太多人直推同一 monorepo trunk」的上限後，做出後來稱為 Mondrian 的系統：變更先被審查、建置結果被彙整，通過才進 trunk。後續公開工具包括 Gerrit、Rietveld、Phabricator。這些不是分支，變更放在原始碼控制之外。

掛在非 trunk 分支或 patch 系統上的自動化，**還不是** Continuous Integration 本身。CI 指的是對共用整合點的驗證。

### 如何選擇

站上給的無 agents 人數範圍：

- 直推 trunk：1–100 位活躍提交者
- 短壽命功能分支：2–1000
- patch review：2–40000

這些數字有實務爭論。有人認為直推上限是 100，只熟悉 PR 的人可能說 10 甚至 2。Git 輕量分支普及後，站上另寫：無 agents 時，超過約 15 人較適合短壽命功能分支。

有 coding agents 時，人數不再等於提交者數量。要看同時寫入者、尖峰提交頻率，以及審查與建置能不能跟上。

權衡清單（站上原文要點）：

- 建置是否每次都得建「全部」（Bazel 這類系統可以不必）
- VCS 是否有 push/pull 瓶頸
- 建置中位時間相對於提交頻率
- CI 是否跟得上提交／PR
- 開發者會不會把自動建置當拐杖
- 後續提交是否足以修正問題
- 是否擅長把重構提交與功能提交分開，以及做 baby commits
- 團隊能否接受「先進 trunk 再審查回饋」
- 每位開發者同時跑幾個 coding agents
- 審查是人類主導，還是 AI-led、人類在上
- 是否有 commit / merge queue 序列化進入 trunk 的推送

## 與其他分支模型的關係

來源：[Alternative branching models](https://trunkbaseddevelopment.com/alternative-branching-models/)

- **GitHub flow**：很接近以 PR 為中心的主幹式開發，但關鍵差別是發布位置。GitHub flow 常在合回 main 之前就從功能分支發布；主幹式開發從 trunk 或從 trunk 切出的 release branch 發布。PR 若等上好幾天，只是換了名字的長壽命功能分支。
- **GitFlow**：與主幹式開發不相容。多條長壽命分支、多人同時在不同分支上活動。
- **同一儲存庫多個 trunk**：陷阱多，站上建議不要。鎖定同步發布時，一個 trunk 加多模組較好。
- **Mainline**（ClearCase 推廣的模型）：與主幹式開發正相反。團隊在專案分支開發，完成後再大規模合回 mainline。
- **Cascade**：每個發布有自己的分支，下游每天從上游合併。與主幹式開發不相容。

Wingerd 與 Seiwald 1998 年的原則被站上反覆引用：只在必要時分支、政策不相容時才分支、盡晚分支、用分支取代 freeze。

## 適用條件

來源：[Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/)、[Context](https://trunkbaseddevelopment.com/context/)、[VCS features](https://trunkbaseddevelopment.com/vcs-features/)

較適合、或導入前應具備：

- 短迭代的 Agile / XP；或 Continuous Delivery 的連續流動
- 故事可在數小時到一兩天內完成並送審
- 本機與 CI 建置快且可信
- VCS 同步夠快
- 超過少數開發者時有 CI
- 共同程式所有權，或至少有客觀、公開的貢獻規則，且審查公平、優先
- 資料庫 schema 變更能納入版本控制，並以演進方式處理既有資料
- 需要時能使用 feature flags 與 Branch by Abstraction

較不適合、或只能做到一半：

- Waterfall：離「不弄壞建置」很遠，站上建議改採短迭代方法如 XP
- 迭代長達四週以上且無法改變：仍可受益於 CI，但走不到 Continuous Delivery / Deployment
- 舊 VCS 同步要 30–45 分鐘：實務上無法做主幹式開發
- 建置 30 分鐘以上：提交頻率會掉到一天兩三次，並把團隊推向其他分支模型、拆儲存庫、放慢發布

VCS 選擇：只要支援 atomic commits（CVS 之後的系統大致都有），技術上都能做主幹式開發。差別在生產力與治理。Git / Mercurial 可以做；重點是團隊把哪一條當長期最有價值的程式線，而不是工具預設目錄叫不叫 trunk。

來源：[VCS choices](https://trunkbaseddevelopment.com/vcs-choices/)

## Monorepo

來源：[Monorepos](https://trunkbaseddevelopment.com/monorepos/)、[Expanding Contracting Monorepos](https://trunkbaseddevelopment.com/expanding-contracting-monorepos/)

Monorepo 是主幹式開發的一種實作：組織把應用、服務、函式庫放進同一個 trunk，並以 atomic commit 一起提交。Google、Facebook 是著名例子。

目標包括：一次同步取得盡可能多的相依、鎖定升級讓各團隊版本一致、允許跨模組 atomic commit、讓所有人盯著 HEAD。

注意：

- monorepo 不要求所有東西鎖定同步部署；它決定「下次發布會帶什麼」，不決定「何時發布」
- 目錄結構若無法全庫統一，不要做 monorepo
- 若改採多儲存庫，切割粒度不應細過「發布節奏不同的應用／服務」
- checkout 太大時，用 sparse checkout / expanding-contracting，只取出目前意圖需要的子集

## Coding agents

來源：[Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/)、[Styles](https://trunkbaseddevelopment.com/styles/)、[Game Changers](https://trunkbaseddevelopment.com/game-changers/)

Agents 改變的是規模，不是原則：小變更、常整合進同一個 trunk、用快速建置驗證。一位開發者同時跑多個 agents，等於多個同時寫入者。距離會被放大，所以更需要 merge / commit queue，以及跟得上寫入速度的審查。

站上目前仍把三種既有風格視為進入 trunk 的路徑。agent 的 worktree 類似人類的本機分支與 stash：可以很多、可以很快，但仍須短命，並經由 trunk 會合。

Agents 較能處理分歧合併，但這不是允許長壽命分支的理由。合併成本下降之後，分歧仍會隱藏整合問題、延遲回饋、堆高審查。

## 歷史位置（精簡）

來源：[Introduction](https://trunkbaseddevelopment.com/)、[Game Changers](https://trunkbaseddevelopment.com/game-changers/)

trunk 一詞來自樹：最粗、最長的是主幹，旁支較短。此模型自 1990 年代中期起被部分團隊採用，戰術上可追溯到 1980 年代。Google、Facebook 以大規模實踐聞名。站上主張：這不該再是爭議做法，《Continuous Delivery》《DevOps Handbook》等著作都提倡此模型。
