# 執行步驟與日常習慣

來源以 [sources.md](sources.md) 為準。

## 總覽步驟

來源：[Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/)、[Observed habits](https://trunkbaseddevelopment.com/observed-habits/)

1. 全隊從 trunk clone / checkout。
2. 一天多次 pull/update/sync，確認建置仍通過。
3. 完成一小段不弄壞建置的工作；提交粒度靠經驗，但通常要小。
4. 推送前在本機跑完整建置，證明沒弄壞任何東西。
5. 若推送前 trunk 已前進，再同步、再建置、再推。
6. 完成審查：結對可算審查；或把提交送到審查佇列／短壽命分支；agent 產出則走 AI-led review，人類在上一層。
7. 審查用分支在合併後刪除；審查意見保留供歷史與稽核。
8. CI 監看 trunk 與審查用短壽命分支，失敗要立刻、明顯地通知全隊。

隨時可發布的檢驗：若主管突然要求「對手已上線，我們現在就出貨」，最糟的回答是「再給我們一小時」。規則是永不弄壞建置，並隨時可發布。

## 直接提交 trunk 的步驟

來源：[Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/)

適合小團隊、彼此清楚對方在做什麼、建置快且相對完整、很少弄壞建置。

1. 同步到最新 trunk。
2. 做一個小而完整的變更。
3. 本機跑與 CI 相同的完整建置。
4. 通過才 push。
5. 若 push 被拒，rebase / 同步後重試。
6. 若進 trunk 後 CI 仍失敗：立刻 revert；很小的團隊（例如三四人）也可允許有人快速修好再提交。較大的直推團隊會鎖 trunk、revert、再跑 CI，綠了才解鎖。

1990 年代末 XP 團隊的簽入儀式仍有效：先更新、跑完整建置、綠了才簽入。沒有 AI 時，今天仍直推的團隊往往小於約 16 人，但仍有較大團隊這樣做。

文字上能自動合併，不代表語意正確。一個提交重新命名函式，另一個在別處新增呼叫，行號可能完全不重疊。只有建置與測試抓得到這類問題。

高提交頻率時需要 commit / merge queue：機器人把變更 rebase 到最新 HEAD、建置、再落地或退回。機器人是唯一寫入 trunk 的角色。這不是人類意義上的 Pull Request。

可選工具：站上提到 Claes Adamsson 的 `tbdflow`，用來把「fetch → rebase、推送前檢查」編成較安全的直推路徑。

## 短壽命功能分支的步驟

來源：[Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/)

1. 從 trunk 開一條只屬於自己的分支（或 fork）。
2. 在本機工作；分支可以暫時只存在本機。
3. 收尾前把分支更新到 trunk 的 HEAD。
4. 開 Pull Request，觸發審查與 CI。等待審查的時間算進分支壽命。
5. 審查通過且建置通過後合回 trunk。
6. 立刻刪除分支。下一個故事再開下一條。

合併方向：

- 允許：把 trunk 合進短壽命分支，讓它靠近 HEAD
- 允許：只在關閉該分支時合回 trunk
- 禁止：半成品提前合進 trunk（除非該提交本身就能上線）

兩人同時做短壽命分支時，合回前通常要先從 trunk 同步。可先嘗試合併，被擋再同步；或推送前先做一次投機同步。

本機更新 trunk 的常見手法：`git stash` → `git pull` → `git stash pop`；或 `git rebase`。團隊可訂政策，也可留給個人偏好。

一個 Agile story 不必等於一個巨大 PR。較好的做法是把重構、功能、再重構拆成多個短壽命分支，各自整合進 trunk。

## Patch review 的步驟

來源：[Styles and Trade-offs](https://trunkbaseddevelopment.com/styles/)、[Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/)

1. 在本機完成小變更並跑完整建置。
2. 把 patch / change set 送到審查系統，而不是直接寫入 trunk。
3. 審查者快速處理；建置自動化客觀驗證。
4. 通過後才整合進 trunk。
5. trunk 上的 CI 再驗證一次。

審查文化要快。Google 的 Mondrian 以幾乎競賽的速度把變更推到接受或拒絕。

## 本機建置與 CI

來源：[The Importance of a Local build](https://trunkbaseddevelopment.com/styles/)、[Fast, Green Builds](https://trunkbaseddevelopment.com/fast-green-builds/)、[Continuous Integration](https://trunkbaseddevelopment.com/continuous-integration/)

同一套建置跑兩次，角色不同：

1. **本機、推送前**：閘門。開發者自己判定變更是好的。
2. **CI、推送後或進 trunk 前**：抓住本機沒抓到的時序、環境差異，以及「文字合併成功但語意互撞」。

兩者都不能當對方的拐杖。靠 `git push` 才知道過不過，等於把品管交給 CI，失敗時拖慢所有人。

開發者簽入前跑的建置腳本，應與 CI 跑的是同一套。典型步驟：compile、test-compile、unit test、service test、functional test。

CI 守護：

- 超過三人的團隊需要 CI daemon
- 提交到「建置壞了」通知之間的時間愈短愈好
- 理想是每個提交單獨建置；小團隊批次兩三次提交通常還拆得開
- 較高標準：進 trunk 前就有人類同意（審查）與機器同意（CI）；進 trunk 後再跑一次，失敗則自動 revert
- 輻射顯示器（綠／紅）讓全隊立刻看見狀態

建置要快：

- 先 compile 與純單元測試（無線程、無 socket、無檔案 IO）
- 整合測試盡量少，能改成純單元測試就改
- 推送前可跑 smoke；完整全端與非功能測試放到較後的 pipeline
- 用 mocking / service virtualization 讓建置可斷網執行
- Test Impact Analysis：本機只跑受影響測試，CI 再跑全套
- Bazel / Buck / Nx 這類有向圖建置系統可略過未受影響步驟，並共用編譯快取
- 必要時平行化、分片

建置要綠：寫得好的測試，很少在產品其實壞掉時仍通過；產品其實是好的、測試卻失敗則很常見。經常無故變紅的建置會讓人學會忽略紅燈。flaky tests 要快修或隔離。

租用推送前算力（雲端、Codespaces、遠端執行）可以，但必須是開發者或其所屬 agent 私有，而且最好只是同一套本機腳本加一個開關。把共用 CI 當個人矩陣來反覆 push，是錯誤做法。

## 審查

來源：[Continuous Code Review](https://trunkbaseddevelopment.com/continuous-review/)

Continuous Code Review：團隊承諾快速處理隊友準備進入 trunk 的提交。審查不可堆積。

- 幾分鐘最好，數十分鐘可接受；超過一兩小時就開始傷害週期時間
- 有人剛做完手上工作、尚未開始新工作時，應先做審查
- 結對的第二雙眼睛，有些團隊算審查
- 拒絕理由必須客觀且事先公開；不可用「這個套件只有我能改」來擋
- 開源的非邀稿 PR 可以慢慢看，甚至不收；同事之間的 PR 不行

AI-led review：寫程式的 agent 不能審自己。獨立審查 agent 先讀每個變更，CI 同時跑 lint、靜態分析、測試、覆蓋率。人類改看意圖與決策、抽查、仲裁，並在漏網時改進審查指示與客觀檢查。

## 日常習慣清單

來源：[Observed habits](https://trunkbaseddevelopment.com/observed-habits/)

- **No Code Freeze**：靠近發布日，多數人仍全速提交 trunk。若有 release branch，被「凍結」的是那條因無人持續開發而穩定的分支。
- **Every Day is the same**：忽略會議的話，提交節奏與提交地點不因星期或月份而變。
- **Quick Reviews**：審查往前移，不要往後拖。
- **Chasing HEAD**：一天多次同步。
- **Running the build locally**：推送前自己跑建置。很小的團隊甚至可因此稍後才架 CI。
- **Facilitating commits**：大規模重新命名或搬移，先單獨送進 trunk，讓隊友較容易吸收。
- **Powering through broken builds**：trunk 偶發變紅時，同步到最後已知良好提交；修好前不要再往前。最好由系統自動 rollback。
- **Build Cop**：CI 批次或建置很慢時才需要；可能得鎖 trunk 並二分找出壞提交。能每個提交跑一次建置最好。
- **Shared Nothing**：工作站能斷網建置、測試、跑應用。對團隊外依賴做 wire mocking。非功能特性不必與正式環境一致。QA / UAT 環境要分開，避免共用服務。
- **Common code ownership**：一天多次提交需要廣泛所有權；代價是守標準、接受 CI 與快速人工審查。
- **Always Release Ready**：不只建置要過，還要能在短時間內上線，因此建置必須帶夠用的自動化測試。
- **Thin vertical slices**：故事由一人或一對在短時間、少量提交內完成，並貫穿各層，不必在專家之間傳來傳去。可用 INVEST。

## Git worktrees 與 coding agents

來源：[Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/)、[Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/)

worktree 適合：在不打斷自己工作的情況下查看同事 PR、對 release branch 做 cherry-pick、一邊跑長建置一邊繼續改、做 `git bisect`。

風險：一位開發者同時開很多分支。每條仍受兩天規則約束；每條都要各自對 trunk 同步並合回；不可把一條進行中的 worktree 分支合進另一條。合併後刪除 worktree。

多個 worktree 若都要拉起應用，會搶 port、本機資料庫、容器名稱。shared nothing 必須擴到「同一台機器能並排跑多份，只靠設定區分」。

Agents 直推時：本機分支只活數分鐘；只透過 trunk 會合；推送前本機建置；衝突時再同步重試。高頻率時加上 commit queue、Test Impact Analysis，以及改共用程式前先協調。

## 發布當下開發者在做什麼

來源：[Branch for release](https://trunkbaseddevelopment.com/branch-for-release/)、[Observed habits](https://trunkbaseddevelopment.com/observed-habits/)

開發者繼續以最高吞吐提交 trunk，不因切分支或接近發布而減速。全隊不以「在 release branch 上開發」為日常。少數人可靠近發布做缺陷修正：在 trunk 修好，再 cherry-pick 到 release branch。
