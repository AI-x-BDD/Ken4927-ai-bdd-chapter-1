# 配套技術：未完成工作、大型變更、發布與修補

來源以 [sources.md](sources.md) 為準。

## Feature flags

來源：[Feature flags](https://trunkbaseddevelopment.com/feature-flags/)

用開關大幅控制應用或服務的能力。Martin Fowler 稱 Feature Toggles；站上採用業界較常用的 Feature Flags。

用途：

- 未完成功能先進 trunk，正式環境保持關閉
- 對發布順序避險
- 同時開發連續發布（見下一節）
- A/B testing、beta、營運緊急關閉某整合

粒度可大可小：整個購買流程元件，或溫度單位這種小選項。旗標可以是新／舊二選一，也可以是加法。

實作要點：

- 盡量避免在業務路徑到處寫 if/else；用抽象，在啟動或設定處選擇實作
- 啟動時旗標不夠時，要能在執行期切換，且重啟後狀態仍在；叢集要用 Consul、Etcd 這類儲存
- Build flags 在建置期就決定能力，執行期無法再開
- CI 要守護合理的旗標排列組合：單元測試之後依組合扇出，或整條 pipeline 平行跑

技術債：旗標常被遺忘。確定狀態已固定後應刪除。站上建議發布後約一個月請業務允許清理，或在 README 寫「review for delete」日期。旗標若不能保持短命，就會重蹈 `#ifdef considered harmful` 的問題。

## Branch by Abstraction

來源：[Branch by Abstraction](https://trunkbaseddevelopment.com/branch-by-abstraction/)

用於「完成時間較長」的變更，例如預估五天、且許多人已依賴即將被改的程式。壓力會出現：想開一條可以暫時不穩定的分支。主幹式開發改在 trunk 上做。

規則：

1. 已依賴該程式的開發者不可被拖慢
2. 任何推到共用儲存庫的提交都不得危及上線能力

理想步驟（把舊程式換成新程式）：

1. 在即將被取代的程式外引入抽象，提交給所有人看。可拆多次提交，每次都不弄壞建置。
2. 為新程式寫第二個實作並提交；必要時先在 trunk 內保持關閉，避免他人依賴。可再調整抽象，仍不可弄壞建置。
3. 把開關撥到新實作，提交。
4. 移除舊實作。
5. 移除抽象。若測試仍受益於這個可 mock 的縫，抽象可以留下。

次要好處：遷移可暫停再恢復；取消專案的成本只比刪長壽命分支略高。

不是萬靈丹：若必須長期支援舊 API、舊發布，且客戶或分離的客戶端可自選升級時機，此技術不適用。

跨語言、跨行程的大型汰換，改看 application strangulation。

歷史：Stacy Curl 在 2007 年命名。在此之前，團隊不是開長分支，就是用「大家先休假一週」這種高難度編舞。

## Application strangulation

來源：[Application strangulation](https://trunkbaseddevelopment.com/strangulation/)

Martin Fowler 命名。在不完全重寫、且半成品仍可上線的前提下，做非常大的破壞性變更。

做法：在舊與新之間加路由。例如舊系統是 Perl，新系統是 Elixir/Phoenix，就用前方的 HTTP 伺服器依 URL 把已完成的里程碑導向新系統。URL、cookie、部署節奏必須對齊。最後讓新系統站到前面，舊系統流量變少，再刪舊程式。

與 Branch by Abstraction 的差別：strangulation 處理不相容語言（不在同一行程）；Branch by Abstraction 處理相同或相容語言（例如 Java → Java、Java → Scala）。

## 同時開發連續發布

來源：[Concurrent development of consecutive releases](https://trunkbaseddevelopment.com/concurrent-development-of-consecutive-releases/)

業務常要求固定節奏交出一系列重大功能，但各塊工作量不同，還可能依賴其他團隊或服務。一旦某塊延期，後續發布可能一起滑。

較好的答案往往是調整發布順序。若程式已依長壽命分支或晚期合併纏在一起，就會陷入選擇性 unmerge 或大量註解。

主幹式開發加上 feature flags、以抽象為基礎的可插拔元件、以及可切換的 CI pipeline，讓團隊能改發布順序，而吞吐量只受小影響。站上案例：2012 年某航空公司在合作夥伴無法如期完成時，靠切換旗標與新 pipeline 證明發布可以改順序。

站上同時強調：連續發布仍以「做完並出貨這一塊，再開始下一塊」為優。少數角色可提前一兩週準備，多數開發者應在上一塊進正式環境後才接下一塊。

## 從 trunk 發布

來源：[Release from trunk](https://trunkbaseddevelopment.com/release-from-trunk/)、[Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/)

發布節奏非常高的團隊不需要、也無法使用 release branch，必須從 trunk 發布。

特徵：

- 發布當下開發不減速
- 缺陷直接在 trunk 修，並盡快再發布（fix forward）
- 版號常改用提交編號或日期時間，而不是層層小數點

一天一次或更少的團隊，仍可能切分支，把 bug-fix cherry-pick 過去再發布。

不必因為「以後可能需要」就預先開分支。需要時可從過去的修訂再切，結果與當時就切相同。

## 為發布而分支

來源：[Branch for release](https://trunkbaseddevelopment.com/branch-for-release/)

若正式發布大約每月一次，中間還會有缺陷修正版，常見做法是在發布前幾天、需要時才從 trunk 切 release branch。該分支成為穩定處，因為開發者仍全速提交 trunk。

不相容政策：release branch 不接受持續開發工作。

高吞吐的 Continuous Delivery 團隊可以忽略本頁：正式環境出問題時走 roll-forward，修正進 trunk，再從 trunk 發布。

### 切分支

- 切分支本身是一次提交，現代 VCS 都算輕量
- 有些團隊先從 trunk 的 tag 發布，當時不切分支；真有缺陷再從該 tag 回溯切出
- 切點不必是目前 HEAD。可回到已知良好的 SHA，或最後一個不含不想要工作的提交
- 切點與 HEAD 之間被留下的好提交，若後來仍需要，用 cherry-pick 從 trunk 帶到 release branch，方向不可反過來
- 接近預定切點時，可加重使用 feature flags：未完成工作進 trunk 但保持關閉，這樣即使從 HEAD 切，也不會把未完成行為帶進發布

### 修正式環境缺陷

最佳實務：

1. 在 trunk 重現
2. 在 trunk 修好並補測試
3. 讓守護 trunk 的 CI 驗證
4. cherry-pick 到 release branch
5. 讓守護該 release branch 的 CI 再驗證

cherry-pick 只帶特定提交，會跳過切分支之後、該提交之前的其他提交。之後還能再 cherry-pick。

方向只能是 trunk → release branch。不要在 release branch 修好再期待合回 trunk，因為忙亂時很容易忘記，數週後下一次發布就回歸。

例外：trunk 上真的無法重現時，才在 release branch 修再合回，並承認回歸風險。

Google 的 Rachel Potvin：開發用分支極少；發布才用分支。release branch 是 trunk 的快照，加上可選的、先在 trunk 開發再拉進分支的 cherry-pick。

Go 語言團隊的公開 backport：修正先上 master；要進舊版才開 backport、審查、核准後才 cherry-pick。預設答案是不回補。

### Merge Meister

把 trunk 的提交 cherry-pick 到 release branch，由一位開發者（或 XP 的一對）擔任，且是兼職。執行前核對規則，例如哪位業務代表簽核。角色可每日輪替。用 wiki 或票證系統留下稽核軌跡。

### Patch release 與 tag

若已從 release branch 出貨，之後又有缺陷，且節奏允許：把 trunk 上的修正 cherry-pick 到同一條 release branch，再出點版本。

能從 trunk 的 tag 發布就更好，可完全避免分支。之後若需修正，再從該 tag 回溯切分支。

### 刪除 release branch

發布活動停止、且確定該版已不在正式環境後再刪，通常是後續 release branch 已上線之時。release branch 不合回 trunk。Git 刪除前，先從已發布提交打 tag，避免懸空提交被回收。

## 資料庫與相依

來源：[Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/)

schema 變更要能進版本控制，並處理既有資料。站上指向 Pramod Sadlage 與 Scott Ambler 的 *Refactoring Databases*，以及 *Continuous Delivery*。

共同程式：可以有細粒度寫入權限，但 trunk 的讀取不可有障礙——所有人都看得到全部。
