# 規則、反模式、適用條件與例外

來源以 [sources.md](sources.md) 為準。執行時先套規則，再檢查是否落入例外。

## 核心規則

來源：[Introduction](https://trunkbaseddevelopment.com/)、[Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/)、[You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/)

1. 團隊在單一 trunk 上協作，並抵抗其他長壽命開發分支。
2. 每位成員至少每 24 小時整合進 trunk 一次；高吞吐團隊一天多次。
3. 永不弄壞建置；隨時可發布。
4. 推送前本機跑完整建置。
5. 發布只從 trunk，或只從 trunk 切出的 release branch。
6. 短壽命功能分支必須短、必須少人、合併後必須刪除。
7. 沒有 code freeze；靠近發布日，多數人的一天看起來仍相同。
8. 未完成工作若已進 trunk，必須用 feature flags 或抽象隱藏，不可事後 unmerge。
9. 缺陷先修 trunk，再 cherry-pick 到 release branch。
10. 分支名叫 trunk，不代表正在做主幹式開發。

## 短壽命功能分支的契約

來源：[Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/)

允許：

- 從 trunk 同步進短壽命分支
- 收尾時合回 trunk，並立刻刪除分支
- 為審查而讓他人看見該分支

禁止（一旦做了，就打破主幹式開發契約）：

1. 半成品提前合進 trunk（該提交本身不能上線時）
2. 合到別人的短壽命功能分支（中途或完成都算）
3. 合到任何 release branch
4. 第 2 點的變形：直接從／向開發者本機 clone 合併
5. 其他開發者（或其 coding agents）加入你的短壽命分支——結對夥伴除外

壽命：只活一兩天。超過兩天，就有變成長期功能分支的風險。等待審查的時間算進壽命。

人數：維持一位開發者；結對則兩位。有 agents 時，單位是「一位開發者及其 agents」。兩位開發者的 agents 聚在同一分支，等於兩個單位。

一位開發者同時只應有一條進行中的短壽命功能分支。多個 worktree 是橫向擴散的長壽命分支。

缺陷修正也走同一套短壽命變更分支，只是習慣上仍叫 feature branches。

## Release branch 規則

來源：[Branch for release](https://trunkbaseddevelopment.com/branch-for-release/)、[You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/)

- 只在必要時、盡晚切
- 切出後不做持續開發
- 硬化不是全隊活動
- 只接受從 trunk 來的 cherry-pick
- 不可把 trunk 在切分支後的提交整批 merge 上去；把切分支後每個提交都 cherry-pick 上去，效果相同，也是錯的
- 不可從一條 release branch merge 到另一條；若同時有兩條，各自從 trunk cherry-pick
- 不可為一系列重大發布保留同一條 release branch
- 結束後刪除，不合回 trunk
- cherry-pick 應隨時間減少到零，活動回到較新的 release branch

## 反模式：這樣做就是做錯了

來源：[You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/)

| 反模式 | 為何錯 | 應改成 |
|---|---|---|
| 只是把分支取名 trunk | 名稱不是模型 | 看分支壽命、人數、是否刪除 |
| 在 release branch 修 bug 再合回 trunk | 容易忘記，下次從 trunk 切分支就回歸 | 先修 trunk，再 cherry-pick 出去 |
| 切分支後仍把 trunk 整批 merge 進 release branch | 等於切錯天，或被日期壓力推著走 | 只 cherry-pick 必要修正 |
| 「短壽命」分支活超過一兩天 | 合併變難，距離變長 | 拆小、加快審查、合併後刪除 |
| 多人共用「短壽命」分支 | 會變得像正在開發的 release branch | 一人（或一對／一位開發者加其 agents） |
| 從別人的功能分支拉程式，而不是從 trunk | 審查還沒完成就產生隱藏依賴 | 只從 trunk 同步 |
| 靠近發布就減速或 code freeze | 主幹式開發要求每天相同 | 未完成行為用旗標隱藏 |
| 把未完成提交從 trunk 撤回（unmerge） | 代表不該在未隱藏時合併 | 小步提交，或旗標／抽象 |
| 長期保留同一條 release branch | 發布分支應隨該版生命週期結束 | 下一版從 trunk 重切 |
| release branch 之間互相 merge | 破壞「只從 trunk 出去」 | 各自從 trunk cherry-pick |
| 發布結束把 release branch 整批合回 trunk | 若沒在分支上修 bug，根本不必合 | 確認不再出貨後刪除 |
| 反覆 push 到 PR 只為看 CI 過不過 | 把共用 CI 當個人建置 | 本機建置，必要時用私有租用算力 |
| 每次發布後提交版號遞增 | 無開發價值、易衝突、常迫使 freeze | 版號是發布的屬性，由 tag、分支名、建置號或 `git describe` 提供 |

## 適用條件

來源：[Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/)、[Context](https://trunkbaseddevelopment.com/context/)、[Observed habits](https://trunkbaseddevelopment.com/observed-habits/)

導入或評估時逐項核對：

- 開發者能在自己的環境建置並執行應用
- 同步 trunk 夠快
- 故事夠小
- 建置夠快且通常為綠
- 有足夠自動化測試支撐「隨時可發布」
- 需要時有 CI
- 審查夠快，不會把短壽命分支拖成長期分支
- 團隊接受共同程式所有權，或至少接受客觀貢獻規則
- 資料庫變更可演進
- 大型變更有 flags / Branch by Abstraction / strangulation 可用

建置時間直接決定一天能提交幾次。VCS 同步若慢到數十分鐘，主幹式開發做不起來。

## 例外與但書

來源：[Introduction](https://trunkbaseddevelopment.com/) 的 Caveats，以及各專頁。

1. **很小的團隊可以直推 trunk。** 不一定要走 Pull Request。
2. **短壽命功能分支可以用於審查與合併前建置。** 它們不用於產生成品或發布。人數與提交頻率決定要不要用。
3. **可以有 release branch。** 條件是：需要時才切、只做硬化、發布後刪除。這不是開發分支。
4. **也可以完全沒有 release branch。** 從 trunk 發布並 fix forward，適合高吞吐團隊。
5. **可以從 tag 發布，之後再回溯切分支。**
6. **切點可以早於 HEAD。**
7. **trunk 無法重現缺陷時，才在 release branch 修再合回。** 這是例外，並帶回歸風險。
8. **結對可算審查。** 有些公司仍要求更多人審。
9. **開源非邀稿貢獻可以不立刻處理。** 這不適用於隊友之間的持續審查。
10. **企業治理可要求具名人類核准。** 即使提交頻率允許直推，仍可能保留 PR 或 patch review。
11. **Branch by Abstraction 不適用於必須長期並行支援舊 API 的情況。**
12. **長迭代或無法改變的發布節奏：** 仍可部分遵守不弄壞建置，但到不了 Continuous Delivery。
13. **GitHub flow 很像，但發布點不同。** 不可只因都用 PR 就視為相同。
14. **coding agents 的本機 worktree 可以存在。** 它們必須短命，且只透過 trunk 會合。
15. **monorepo 不是必要條件。** 多儲存庫可以，但切割不應細過獨立發布的應用／服務。目錄無法統一時不要做 monorepo。
16. **很小的直推團隊在建置壞掉時，可以快速向前修，而不只 revert。** 站上把這寫成很小團隊（約三四人）的可能做法。
17. **連續發布可以改順序。** 前提是 flags、抽象與 pipeline 已就位；否則會付出 unmerge 代價。

## 人數與風格的例外說明

來源：[Styles](https://trunkbaseddevelopment.com/styles/)、[Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/)、[Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/)

站上同時出現多組數字，不要把它們收成單一門檻：

- 風格頁：直推 1–100、短壽命分支 2–1000、patch review 2–40000
- 短壽命分支頁：無 agents 時，直推上限從過去約 100 人，降到約 15 人；16 人以上較適合短壽命分支
- 直推頁：無 agents 時，今天仍直推的團隊往往小於約 16 人，但仍有較大團隊

有 agents 後改看同時寫入者與尖峰提交頻率。AI-native 的新創可能人很少，提交頻率卻接近大型 monorepo。

## 與 CI 名詞的例外

來源：[Continuous Integration](https://trunkbaseddevelopment.com/continuous-integration/)

許多人把「有一台機器監看儲存庫」就叫 CI。站上回到原始意圖：聚焦單一共用整合點，頻繁整合。其他分支模型也能架 CI 伺服器，但那被稱為語意擴散後的用法。本 skill 把「提交到強制的單一共用分支」稱為 Trunk-Based Development。

掛在功能分支或 patch 系統上的建置驗證很有價值，但還不是 CI 本身。
