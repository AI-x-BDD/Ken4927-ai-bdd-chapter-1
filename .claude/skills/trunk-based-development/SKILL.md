---
name: trunk-based-development
description: 依 trunkbaseddevelopment.com 指導 Trunk-Based Development（主幹式開發）：關鍵字、三種整合風格、日常步驟、規則、適用條件、例外與資料來源。當使用者提到主幹式開發、Trunk-Based Development、TBD、trunk、main、短壽命功能分支、從 trunk 發布、branch for release、feature flags、Branch by Abstraction、GitFlow、GitHub flow、merge hell、持續整合、持續交付、monorepo，或詢問分支策略、如何避免長期分支與合併地獄時，務必使用此技能。
---

# Trunk-Based Development（主幹式開發）

**驗證狀態：已驗證。** 本 skill 依 [trunkbaseddevelopment.com](https://trunkbaseddevelopment.com/) 及其站內相關頁面整理。學員已在本 repo 任務管理專案跑過六輪觀察：都在 `main` 上薄片整合，trunk 維持可執行。

技術術語維持原文（trunk、main、Pull Request、feature flags、Branch by Abstraction、CI、CD 等）。需要核對原文時，打開對應的 `references/` 檔，並附上該頁 URL。

## 何時使用

在下列情境讀取本 skill 並依流程執行：

- 解釋或導入主幹式開發
- 評估團隊目前的分支策略是否真的是 Trunk-Based Development
- 在 GitFlow、GitHub flow、Mainline、Cascade 與主幹式開發之間做選擇
- 規劃日常整合：直接提交 trunk、短壽命功能分支、或 patch review
- 處理未完成功能、大型重構、發布、hotfix、cherry-pick
- 診斷「分支叫 trunk 但其實沒在做主幹式開發」

## 先讀什麼

SKILL.md 已足夠完成一般諮詢。需要更深細節時再讀：

| 需求 | 讀這個 |
|---|---|
| 關鍵字、方法論、三種風格、適用條件 | [references/methodology.md](references/methodology.md) |
| 日常執行步驟、習慣、CI、審查、建置 | [references/practices.md](references/practices.md) |
| feature flags、Branch by Abstraction、發布與修補 | [references/techniques.md](references/techniques.md) |
| 規則、反模式、例外 | [references/rules.md](references/rules.md) |
| 核對原始頁面 | [references/sources.md](references/sources.md) |

## 核心定義

Trunk-Based Development 是一種原始碼分支模型：開發者在稱為 **trunk** 的單一共用分支上協作（Git 社群自 2020 年起多稱 **main**），並用已記載的技術抵抗「再開一條長壽命開發分支」的壓力。目標是避開 merge hell、不弄壞建置，並讓程式碼隨時可發布。

本站所說的 Developers，也包含同一可建置產物的 QA-automators，以及他們指揮的 coding agents。

它是 Continuous Integration 的關鍵促成條件，並進一步促成 Continuous Delivery。核心 CI 要求是：每位成員至少每 24 小時把變更整合進 trunk 一次。高吞吐團隊會一天整合多次。

## 執行流程

依序做完。每一步都要能對回來源頁。

### 1. 釐清情境

先問清楚（缺的就標「未知」，不要猜）：

- 團隊人數、同時寫入者數量（人 + coding agents）、尖峰提交頻率
- 目前分支模型（GitFlow、GitHub flow、長壽命功能分支、已自稱 trunk）
- 發布節奏（一天多次、每天、每週、每月、更久）
- 本機完整建置要多久、CI 是否已接上
- 是否有審查／合規要求（例如必須有具名人類核准）
- 是否 monorepo、是否需要同時維護多個正式版本

### 2. 檢查前提

沒有這些基礎，不要宣稱已在做主幹式開發。細節見 [references/methodology.md](references/methodology.md)。

- 穩固的開發基礎設施：開發者能在工作站（或 VM／容器）建置並跑起應用
- VCS 的 pull/update/sync 夠快：已是最新時應少於 3 秒；trunk 領先時不超過 15 秒
- 故事夠小：理想是數小時內完成並送審；超過兩天就會被推向長壽命分支
- 本機完整建置夠快：約 1 分鐘算快，10 分鐘以上算慢；30 分鐘會把提交頻率壓到一天兩三次
- 超過少數幾位開發者時，必須有 CI 守護 trunk

Waterfall、或迭代長到無法改變節奏時，仍可部分遵守「不弄壞建置」，但很難走到 Continuous Delivery。

### 3. 選擇整合風格

三種風格都算主幹式開發。依同時寫入者、提交頻率、建置速度、審查容量來選，不要只看人數。細節見 [references/methodology.md](references/methodology.md)。

| 風格 | 站上給的人數範圍（無 AI agents 時） | 重點 |
|---|---|---|
| 直接提交 trunk | 1–100 | 吞吐最高；必須極度確定不會弄壞建置 |
| 短壽命功能分支（Pull Request） | 2–1000 | 審查與 CI 在進 trunk 前完成；分支必須短命 |
| Coupled patch review（Gerrit 等） | 2–40000 | 變更在 VCS 外排隊，審查與建置通過才進 trunk |

無 agents 時，站上寫：Git 輕量分支普及後，超過約 15 人較適合短壽命功能分支。有 coding agents 時，改數「同時寫入者」與尖峰提交頻率。企業治理若要求具名人類核准，即使技術上可直推，仍可能保留 Pull Request。

### 4. 套用日常步驟

完整步驟見 [references/practices.md](references/practices.md)。最低限度：

1. 從 trunk clone / checkout
2. 一天多次 pull/update/sync，追上 HEAD
3. 做一小段不弄壞建置的變更
4. 在本機跑與 CI 相同的完整建置（編譯、單元測試、整合測試）
5. 通過後才提交／推送；若被別人搶先，再同步、再建置、再推
6. 完成審查（結對可算審查；或短壽命分支／PR；或 AI-led review，人類在上一層）
7. 審查用分支在合併後刪除；審查意見要保留
8. CI 監看 trunk（以及審查用短壽命分支），建置失敗要大聲通知

本機建置是閘門。把共用 CI 當個人建置、反覆 push 才知道過不過，是錯誤做法。

### 5. 處理未完成或大型變更

trunk 必須隨時可發布。未完成行為不得影響正式環境。

- 數小時到一兩天能完成：小提交、必要時用短壽命分支
- 需要數天、且會碰到許多人依賴的程式：用 **Branch by Abstraction**，見 [references/techniques.md](references/techniques.md)
- 功能尚未對使用者開放：用 **feature flags** 把行為關掉，程式仍進 trunk
- 跨語言、跨行程的大型汰換：用 **application strangulation**
- 禁止為了「先藏起來再一次合併」而開長壽命功能分支

### 6. 處理發布與修補

團隊只能二選一，見 [references/techniques.md](references/techniques.md)：

- **高發布節奏**：從 trunk 發布（release from trunk），缺陷用 fix forward
- **較低發布節奏**：在需要時才從 trunk 切 release branch（branch for release），在該分支硬化；開發者繼續全速提交 trunk

缺陷的正確方向：先在 trunk 重現並修好，再 cherry-pick 到 release branch。禁止在 release branch 修好再合回 trunk（除非 trunk 上真的無法重現，此時要承認回歸風險）。

### 7. 檢查是否做歪

對照 [references/rules.md](references/rules.md)。常見誤判：

- 分支名叫 trunk，但多人共用長壽命分支
- 「短壽命」分支活超過兩天，或超過一位開發者（結對或該開發者自己的 agents 除外）
- 發布前 code freeze，或把未完成提交從 trunk 撤回（unmerge）
- 在 release branch 修 bug 再合回 trunk
- 把 GitFlow 的 develop / release / hotfix 長壽命分支當成主幹式開發

### 8. 輸出並附來源

使用下方輸出格式。每個關鍵主張都附上 trunkbaseddevelopment.com 的頁面 URL，讓其他人能回到原文核對。不要捏造站上沒寫的數字或規則。

## 不可妥協的規則

1. 開發整合只發生在單一 trunk。長壽命開發分支不是主幹式開發。
2. 任何進入共用儲存庫的提交都不得弄壞建置，也不得讓系統失去上線能力。
3. 短壽命功能分支只活一兩天，只屬於一位開發者（或一對結對者，或一位開發者及其 agents），合併後刪除。
4. 短壽命分支可以從 trunk 同步進來；只有在收尾時才能合回 trunk。禁止合到別人的功能分支或 release branch。
5. 發布只從 trunk，或從 trunk 切出的 release branch。release branch 不做持續開發，結束後刪除，不合回 trunk。
6. 缺陷先修 trunk，再 cherry-pick 到仍在維護的 release branch。
7. 沒有 code freeze。靠近發布日時，多數開發者仍以同樣節奏提交 trunk。
8. 本機先跑完整建置，再讓別人看見變更。CI 是安全網，不是用來「試試看」。

## 輸出格式

回覆使用者時使用此結構：

```markdown
## 判斷
（目前情境適不適合、現況是不是主幹式開發、建議哪一種風格）

## 建議做法
（依執行流程給出可操作步驟）

## 規則與例外
（套用了哪些規則；若有例外，寫明條件）

## 資料來源
- 頁面標題 — URL
```

## 資料來源原則

- 主要來源是 Paul Hammant 維護的 https://trunkbaseddevelopment.com/ 及其站內頁面。
- 完整頁面清單與各頁用途見 [references/sources.md](references/sources.md)。
- 站外文獻僅在原站「References elsewhere」已列出時才轉引，並同時保留原站頁面。
- 本 skill 是整理與操作指引，不是原站全文翻譯。細節以原站為準。
