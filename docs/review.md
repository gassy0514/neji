# コードレビュー結果 — ねじはずし工房（工程5：レビュー）

## 前提

### 読込済み入力ファイル（全文確認済み）
すべて `/Volumes/RHSSD/02_開発/neji` 内のファイルを作業開始前に列挙・全文確認した。
- `.agents/agents/reviewer.md`
- `docs/brief.md`（依頼ブリーフ正本）
- `docs/requirements.md`（工程1承認済み・AC-01〜AC-34）
- `docs/design.md`（工程2承認済み）
- `docs/qa-log.md`（工程4・QA 2周目完了記録）
- `docs/gate-log.md`（ゲート1〜ゲート2判定経緯確認）
- 実装ファイル一式：
  - `index.html`（284行）
  - `style.css`（895行）
  - `js/geometry.js`（481行）
  - `js/logic.js`（542行）
  - `js/main.js`（1,317行）
  - `js/stages.js`（冒頭 `GENERATOR_META` および全40ステージに対する静的・Node スキャンで検証）
  - `tools/generate-stages.mjs`（931行）
  - `tests/geometry.test.mjs`（122行）
  - `tests/logic.test.mjs`（408行）
  - `tests/stages.test.mjs`（142行）
  - `tests/generator.test.mjs`（34行）
  - `README.md`（98行）

### 検証対象・制約
- 対象コミット：`33e7009`（`main`、`git status --short` クリーン）
- 使用コマンド：`ls`, `find`, `git status`, `git log`, `git diff`, `git show --stat`, `head`, `grep`, `node --test`, 読み取り専用の `node -e` 集計のみ。
- 単一ライター原則に従い、書き込みは `docs/review.md` のみ。ソースコード・他役成果物・`.agents/` は未編集。

## 決めたこと

- **総合判定**: **要修正**
- **判定理由**: セキュリティ・外部通信・XSS・ライセンス保持・単一モジュール共用・決定論的生成・`localStorage` 保護・`prefers-reduced-motion`・`README.md` 必須3項目・自動テスト（20/20 PASS）はすべて良好で問題なかった。一方で、QA 2周目で Low（Bug 7）と記録された **`style.css:366-370` の `.plate-path` における `pointer-events: none;` 未設定**について独立に定量検証したところ、全40ステージの外せるネジ **873本中 242本（27.7%）** でヒット円（`r=22`）の一部が非インタラクティブな上板に遮蔽されており、うち **53本では面積の40%以上（最大74.8%、初回面 S01 `s2` で 52.1%）** が無反応になる実害が確認された。副作用ゼロの1行修正で完全に解消可能であるため、独立レビュワーとして **必須指摘（1件）** と判定し、差し戻しとする。
- **任意指摘**: 8件（非ブロック。`docs/design.md` 由来事項、ドキュメント整合、防御的実装、アクセシビリティ補強提案など）。

## 決めていないこと（未決事項）

- **任意指摘の採用要否**：任意-1〜任意-8 の採否は、必須-1修正時または完了報告後の人間判断に委ねる。
- **詰みモーダルの実ブラウザ UI 検証**：QA 未決事項のとおり、ランダムプレイで自然詰みに到達できず実ブラウザスクリーンショット未取得（ロジック単体・詰み後 Undo 自動テスト・DOM配線確認は完了）。
- **ES-01（不可逆操作）**：GitHub リポジトリ作成・`git push`・GitHub Pages 公開は未実行。必須指摘解消・完了前判定通過後に人間の明示承認を待つ。

## サマリー

- レビュー周回数: **1 周目**
- 必須指摘件数: **1 件** / 任意指摘件数: **8 件**
- 概要: 全体アーキテクチャは極めてクリーンで、`js/geometry.js` 単一モジュール共用・UI 非依存 `js/logic.js`・決定論的 `GENERATOR_META`・`try/catch`＋型値域検証付き `localStorage`・XSS 排除・WebAudio 合成・`prefers-reduced-motion` の `!important` リセット・`README.md` 必須3項目・20件の自動テストがいずれも高い品質で揃っている。唯一の完了ブロック課題は、`style.css:366-370` の `.plate-path` が非インタラクティブであるにもかかわらず `pointer-events: none;` を持たないため、全40ステージの外せるネジの27.7%（最大74.8%面積）でタップ領域が無反応になっている点である。

---

## 必須指摘（修正必須）

### 必須-1: `.plate-path` に `pointer-events: none;` が未設定のため、外せるネジ242本のタップ領域が上板に遮蔽されている
- **場所**: `style.css:366-370`（関連：`js/main.js:697-737`）
- **観点**: Accessibility / 設計・要件一致（AC-27：タップ領域44px以上の実効性）
- **深刻度参考**: Medium（Should Fix：スマホ操作性への実害あり・1行で副作用ゼロ修正可能）
- **根拠・問題点**:
  - `js/main.js:697-733` では各板の `<g class="plate-group">`（`z` 昇順）の中に `<path class="plate-path">` と、その板に所属する外せるネジ（`isScrewCovered === false`）の `.screw-node`（透明ヒット円 `.screw-hit`, `r=22`）を配置している。
  - `style.css:366-370` の `.plate-path` には `pointer-events: none;` が設定されていない（直後の `.plate-path-highlight` には `:377` で設定済み）。
  - 読み取り専用 Node 計測（全40ステージ・外せるネジ総数 `873` 本、ヒット円 `r=22` 内の `2px` 格子サンプリング）の結果：
    - ヒット円の一部が上板に遮蔽されるネジ：**242本（27.7%）**
    - ヒット円面積の **25%以上** が遮蔽されるネジ：**118本**
    - ヒット円面積の **40%以上** が遮蔽されるネジ：**53本**
    - 主な重度例：S38 `s19`（**74.8%** 遮蔽）、S14 `s17`（**70.8%**）、S34 `s16`（**68.2%**）、S02 `s2`（**63.1%**）、S26 `s10`（**60.7%**）、S33 `s8`（**60.5%**）
    - 初回プレイ画面 S01 `s2`（`x=145.1, y=301.7`、`1px` 格子計測）：視覚円（`r=13`）の **27.4%**、ヒット円（`r=22`）の **52.1%** が上板に遮蔽。
  - 対照的に、板 `<path class="plate-path">` 自体にはクリック／タップイベントが一切割り当てられていない。また、覆われたネジの `.screw-hit` は最上層 `#layer-ghosts`（`js/main.js:735-737`）に配置され、全ネジ中心間距離は `SCREW_MIN_DIST = 44` 以上（`r=22` 円同士が重ならない）であるため、`.plate-path` をポインター透過しても他ネジの誤爆や覆われネジのタップ不能は発生しない。
- **影響**: QA の `getBoundingClientRect()` 矩形測定（`45.22px`）は満たしていても、実ユーザーのタップ／クリック（`elementFromPoint` 相当）では **外せるネジの約4本に1本（最大4分の3面積、初回面の `s2` でも半分以上）** が上板にイベントを奪われて無反応になる。特にスマホ縦画面での操作感を大きく損ねる。
- **必要な修正**: `style.css:366-370` に `pointer-events: none;` を1行追加する（副作用ゼロ・既存ロジック変更なし）。
  ```css
  .plate-path {
    stroke: #233038;
    stroke-width: 2;
    stroke-linejoin: round;
    pointer-events: none;
  }
  ```

---

## 任意指摘（改善提案・任意）

### 任意-1: SVG 盤面の `role="img"` により子要素 `<g role="button">` が支援技術から隠れる懸念
- **場所**: `index.html:100`（関連：`js/main.js:610-614`）
- **観点**: Accessibility
- **提案内容**: `<svg id="board-svg" role="img" aria-label="パズル盤面">` は `docs/design.md:614` の指定どおりだが、WAI-ARIA 仕様では `role="img"` の子孫は presentational 扱いとなり、スクリーンリーダーによっては内部のネジ `<g role="button" tabindex="0">` が操作要素として露出しない。将来的な改善として `role="group"`（または `role="region"`）へ変更すると支援技術との互換性が高まる。

### 任意-2: クリアモーダル「次のステージ」ボタン末尾矢印アイコンの設計書内矛盾（QA Bug 5）
- **場所**: `docs/design.md:158` vs `docs/design.md:249`（実装：`index.html:257-260`）
- **観点**: 設計・事実一致
- **提案内容**: 実装は `docs/design.md:249` の `次のステージ | arrow-right` に準拠しているが、同 `:158` には「ボタン末尾の無意識な `→` 付与を行わない」と記載されている。意図的アイコンであれば設計書 `:158` に例外注記を追加し、不要であれば `index.html:257-260` を整理すると文書と実装が一致する。

### 任意-3: 外せるネジの視覚円（`r=13`）が上板に部分的に潜って見える問題（QA Bug 7 視覚側）
- **場所**: `js/main.js:697-733`（生成側：`tools/generate-stages.mjs:662-677`）
- **観点**: Accessibility / UX
- **提案内容**: 必須-1 の `.plate-path { pointer-events: none; }` により**タップ領域遮蔽**は完全解消されるが、視覚円が上板に潜り込む見た目（全873本中168本［19.2%］で視覚円 `r=13` 重複、S01 `s2` で 27.4%）は描画順に由来するため残る。外せるネジをすべて最前面レイヤーに移すと重なり感・ゴーストとの区別が弱まるトレードオフがあるため、将来改善では「非覆われネジの中心が上板境界から一定距離以上離れる」生成制約の検討を推奨する。

### 任意-4: スマホ幅ヘッダー HUD 間隔の余白調整と参考幅 `360×740` タップ領域（QA Bug 4 / Bug 3）
- **場所**: `style.css:136-143`, `style.css:749-774`
- **観点**: Accessibility
- **提案内容**: `390×844` でヘッダー中央 `.hud-stats` の `gap: 8px` により数値がやや接近して見えるため、余裕があれば `gap: 10px〜12px` へ調整すると可読性が向上する。また参考確認幅 `360×740` の最小ネジタップ領域は `41.07px`（高さ制約による縮小）であり、主保証幅 `390×844`（`45.22px`）および PC 幅（`67.66px`）は問題ない。

### 任意-5: モーダルおよび画面切替時のキーボードフォーカス管理補強
- **場所**: `js/main.js:932-948`, `js/main.js:1291-1294`
- **観点**: Accessibility
- **提案内容**: 現行実装でもモーダル開時の主ボタンフォーカス・閉時の復元（`lastFocusedBeforeModal`）は `docs/design.md:623` どおり機能している。さらに `Escape` キーでの閉じ対応（詰み時は任意、ステージ選択戻る時等）やモーダル内 `Tab` フォーカストラップ、`showPlayView()` での `#btn-open-select` へのフォーカス復元を追加するとキーボード操作性がより高まる。

### 任意-6: `querySelector` セレクタ補間の防御的エスケープ
- **場所**: `js/main.js:766`, `js/main.js:885`
- **観点**: Architecture / Security（防御的コーディング）
- **提案内容**: 現状の `screwId` / `plateId` は静的 `js/stages.js` 由来の `"s0"` / `"p0"` のみで問題ないが、将来の ID 形式変更に備え `CSS.escape(screwId)` を使うか `dataset` 一致で検索するとより堅牢になる。

### 任意-7: `ownerZ` 解決処理の小重複整理と CLI 空文字引数ガード
- **場所**: `js/geometry.js:195-242`, `tools/generate-stages.mjs:166-203`
- **観点**: Architecture / 保守性
- **提案内容**: `getCoveringPlates` と `isScrewCovered` で `ownerZ` を求める約12行が重複しているためヘルパー関数 `resolveOwnerZ(screw, activePlates)` へ抽出できる。また `parseArgs` で `--seed ""` 等を渡した場合 `Number("") === 0` として受理されるため、`next.trim() !== ""` を確認するとより厳密になる（いずれも開発体験上の軽微改善）。

### 任意-8: 詰みモーダルの実ブラウザ UI 検証補完
- **場所**: `tests/logic.test.mjs:322-355`（QA 未決事項参照）
- **観点**: Testing
- **提案内容**: ロジック単体（AC-08）・詰み後 Undo 自動テスト・モーダル配線コード（`index.html:270-279`, `js/main.js:995-998, 1099-1105`）はいずれも問題ないが、自然プレイで未到達だった詰みモーダルの実ブラウザ表示を、将来的に決定的なテスト手順（または任意ステージ操作）で確認できると証跡の網羅性がさらに高まる。

---

## 観点別レビュー所見（指摘なしの観点を含む）

- **セキュリティ**: **指摘なし**（下記チェックリスト全件 PASS）。
- **パフォーマンス**: **指摘なし**（最大45ネジ・10板規模に対し十分軽量。`AudioContext` 単一再利用、`toastTimer` 解除、アニメ Promise の `finished` フラグ＋安全 `setTimeout` によりメモリリーク・永久入力ロックなし）。
- **アーキテクチャ・保守性**: `js/geometry.js` 単一モジュール共用・`js/logic.js` の DOM 非依存・`GENERATOR_META` の決定論性・不変状態遷移・イベント列設計は極めて良好。軽微提案のみ任意-6 / 任意-7 に記載。
- **テスト品質**: `node --test` 実行結果 **20 / 20 PASS**（`163.248375ms`）。AC-01〜AC-18 および QA 1周目で指摘された連鎖後・詰み後 Undo・レイアウト型ごとの板形状比率アサーションまで振る舞いベースで網羅済み。任意-8 のみ記載。
- **アクセシビリティ**: 必須-1（`.plate-path` の `pointer-events: none;` 未設定）を計上。その他 `prefers-reduced-motion: reduce`（`style.css:888-895` の `!important` リセットおよび `js/main.js:1001-1006`）、色覚多様性パレット＋単色 SVG 幾何記号切替、フォーカスリング（`:focus-visible`）、`aria-live="polite"` は適切に実装済み。任意-1, 3, 4, 5 に改善提案を記載。

---

## セキュリティ確認結果

- **シークレット露出チェック**: **PASS**（`API_KEY` / `SECRET` / `PASSWORD` / `TOKEN` / `PRIVATE KEY` 該当0件）
- **外部通信・外部素材・CDN なし**: **PASS**（`fetch` / `XMLHttpRequest` / `WebSocket` / `EventSource` / `sendBeacon` 0件。`http(s)://` 一致は `index.html:7` SVG data URI 名前空間、`js/main.js:19` `SVG_NS`、`README.md:47, 98` 説明例示 URL のみ。外部画像・外部音源・外部フォントなし）
- **XSS 対策・コード衛生**: **PASS**（`innerHTML` / `outerHTML` / `document.write` / `insertAdjacentHTML` / `eval` / `new Function` / `TODO` / `FIXME` / `console.log` / `console.debug` いずれも0件。`js/main.js` は `textContent` / `createElementNS` / `setAttribute` で安全描画）
- **入力検証**: **PASS**（`js/main.js:61-98` `sanitizeSave` で `version`, 整数値域, boolean を厳密検証＋全 `localStorage` 読み書きを `try/catch` 保護しメモリ保持フォールバック。`tools/generate-stages.mjs:154-207` で CLI 引数検証）
- **公開禁止情報・個人パス混入なし**: **PASS**（対象ソース・`js/stages.js`・`README.md` 内に `/Users/`, `/Volumes/`, `gassy0514` 等の個人パス・ユーザー名混入0件）
- **依存パッケージ脆弱性**: **PASS**（外部依存パッケージゼロ・vanilla ES Modules のみ）
- **ライセンス・出典表示の保持**: **PASS**（`.agents/skills/frontend-design/LICENSE.txt`［Apache License 2.0, 10,174 bytes］の実在、および `.agents/agents/*.md`・`.agents/skills/frontend-design/SKILL.md` の出典・MIT / Apache 2.0 表記保持を確認）
- **認証・認可**: **N/A**（スコープ外）
- **CORS / CSP / SQLi**: **N/A**（バックエンド・DB・外部 API なし）

---

## 設計・要件・事実一致チェック結果

- [x] `docs/design.md` の全実装ステップ（8ステップ）および設計委任15項目が意図どおり実装済み
- [x] 要件・設計にない無断スコープ追加なし（ランキング・広告・課金・アイテム・時間制限・物理演算・Canvas・実行時ランダム生成すべて0件）
- [x] `js/geometry.js` の単一モジュール共用（`js/logic.js`, `js/main.js`, `tools/generate-stages.mjs`, `tests/` から import、二重実装ゼロ）
- [x] `GENERATOR_META` の決定論性（`seed`, `trials`, `band`, `limit`, `totalTries` のみで `elapsedMs`・時刻不含）
- [x] `localStorage` の `try/catch` フォールバック・型値域検証
- [x] `prefers-reduced-motion: reduce` の `!important` リセット（`style.css:888-895`）
- [x] `README.md` 必須3項目（ローカル起動 `35-47行`・ステージ再生成／シード変更 `59-88行`・GitHub Pages 有効化 `90-98行`）
- [x] `docs/brief.md` の事実と一致・公開禁止情報混入なし
- [ ] **未達（必須-1）**: 外せるネジ242本のタップ領域が非インタラクティブな `.plate-path` に遮蔽されている（`style.css:366-370`）

---

## 差分確認・参考ログ要約

- `git status --short`: クリーン（レビュー開始前）
- `git log --oneline -n 5`: `33e7009`（QA 2周目）← `824ba60`（QA 1周目差し戻し修正）← `82ea20e` ← `762c877` ← `43b345c`
- `node --test`: `tests 20 / pass 20 / fail 0 / duration_ms 163.248375`
- `grep` DOM 非依存チェック（`js/logic.js`, `js/geometry.js`）: `NO_DOM_REFS`
- `grep` `js/stages.js` 衛生チェック: `STAGES_CLEAN`

---

# コードレビュー結果 — ねじはずし工房（工程5：レビュー 2周目）

## 前提

- **対象コミット**: `8232280`（`main`、必須-1修正コミット `1b4edc4`＋QA 差分再確認コミット `8232280` を含む）
- **読込・確認済み入力**:
  - `git diff 44e0c21..HEAD -- ':!docs'` および `git show --stat 1b4edc4`
  - `style.css:360-390`
  - `docs/qa-log.md:355-388`（QA 差分再確認結果・`qa_hittest_r3.json` 引用）
  - `node --test` 再実行結果
- **制約遵守**: 既存の1周目記録は保持したまま `docs/review.md` 末尾へ追記のみ実施。ソースコード・他役成果物は未編集。

## 決めたこと

- **総合判定**: **承認**
- **判定理由**: 1周目唯一の必須指摘（**必須-1**：`style.css:366-370` `.plate-path` の `pointer-events: none;` 未設定）がコミット `1b4edc4` にて最小差分1行（`style.css:370`）で解消され、実ブラウザヒットテスト（`135 / 135 = 100%`・`missedCount: 0`）および `node --test`（`20 / 20 PASS`）で完全解消と無リグレッションを確認したため、必須指摘 **0件** として **承認** する。任意-1〜任意-8 は非ブロック残件として引き継ぐ。

## 決めていないこと（未決事項）

- **任意指摘（任意-1〜任意-8）の対応判断**：完了報告時の残件として人間判断に委ねる（非ブロック）。
- **詰みモーダルの実ブラウザ UI 検証**：QA 未決事項のとおり、ランダムプレイ未到達のため未取得（単体・Undo 自動テスト・配線確認は済み）。
- **ES-01（不可逆操作）**：GitHub リポジトリ作成・`git push`・GitHub Pages 公開は完了前判定通過後、人間の明示承認待ち。

## サマリー（2周目）

- レビュー周回数: **2 周目**
- 必須指摘件数: **0 件**（1周目必須-1：**解消済み**） / 任意指摘件数: **8 件**（非ブロック残件）
- 概要: 1周目からのコード差分は `style.css:370` の `pointer-events: none;` 1行追加のみで意図どおり最小限。実ブラウザヒットテスト100%命中と自動テスト20/20 PASS により、すべてのセキュリティ・設計・要件・品質ゲートを満たしたことを確認した。

## 1周目必須指摘の解消確認

| ID | 場所 | 1周目状況 | 2周目確認結果・証跡 | 判定 |
|---|---|---|---|---|
| **必須-1** | `style.css:366-371`（`style.css:370`） | `.plate-path` に `pointer-events: none;` 未設定のため外せるネジ242/873本のヒット円が上板に遮蔽 | `git diff 44e0c21..HEAD -- ':!docs'` で `style.css:370` への `pointer-events: none;` **1行追加のみ**であることを実測確認。`docs/qa-log.md:373-378`（`qa_hittest_r3.json`）で `platePathPointerEvents: "none"`, `hitMatched: 135 / 135 (100%)`, `missedCount: 0`, `scrollNoOverflow: true` を確認。`node --test` **20 / 20 PASS**（`207.313ms`）。 | **解消（クローズ）** |

## 任意指摘（非ブロック残件・変更なし）

1周目記録の **任意-1〜任意-8** をそのまま非ブロック残件として維持する（`docs/review.md` 1周目節を参照）。
- 任意-1：`index.html:100` SVG 親の `role="img"` と子 `role="button"` の ARIA 互換性（`docs/design.md:614` 由来）
- 任意-2：`docs/design.md:158` vs `:249`（`index.html:257-260`）の「次のステージ」ボタン末尾矢印アイコン記述矛盾（QA Bug 5）
- 任意-3：外せるネジの視覚円 `r=13` の上板への部分潜り込み（168/873本、QA Bug 7 視覚側）
- 任意-4：スマホ幅ヘッダー HUD 間隔（QA Bug 4）および参考幅 `360×740` タップ領域 `41.07px`（QA Bug 3）
- 任意-5：モーダル `Tab` フォーカストラップ／`Escape` 閉じ・一覧戻り時フォーカス復元補強
- 任意-6：`js/main.js:766, 885` の `querySelector` セレクタ補間の防御的エスケープ
- 任意-7：`js/geometry.js:195-242` の `ownerZ` 解決重複整理と `tools/generate-stages.mjs:166-203` の空文字 CLI 引数ガード
- 任意-8：詰みモーダルの実ブラウザ UI スクリーンショット補完

## セキュリティ確認結果（2周目）

- 1周目からのコード変更は `style.css:370` の `pointer-events: none;` 1行のみであり、1周目全件 PASS 結果から退行なし。
  - シークレット露出チェック: **PASS**
  - 外部通信・外部素材・CDN なし: **PASS**
  - XSS 対策・コード衛生: **PASS**
  - 入力検証: **PASS**
  - 公開禁止情報・個人パス混入なし: **PASS**
  - 依存パッケージ脆弱性: **PASS**
  - ライセンス・出典表示の保持: **PASS**

## 設計・要件・事実一致チェック結果（2周目）

- [x] `docs/design.md` の全ステップ実装済み
- [x] 設計の意図との一致・無断スコープ追加なし（`git diff 44e0c21..HEAD -- ':!docs'` が `style.css:370` 1行のみ）
- [x] `docs/brief.md` の事実と一致・公開禁止情報混入なし
- [x] **必須-1 解消確認済み**（`135 / 135 = 100%` ヒット、`node --test` 20/20 PASS）


---

# コードレビュー結果 — ねじはずし工房（v2 仕様改訂 / 工程5：レビュー 1周目）

## 前提

### 読込済み入力ファイル（全文確認済み）
すべて `/Volumes/RHSSD/02_開発/neji` 内のファイルを作業開始前に列挙・全文確認した。
- `.agents/agents/reviewer.md`
- `docs/brief.md`（依頼ブリーフ正本・v2 改訂依頼264〜270行含む）
- `docs/requirements.md`（v2 承認済み・AC-01〜AC-42）
- `docs/design.md`（v2 承認済み・1〜11章）
- `docs/qa-log.md`（v2 QA 1周目・2周目完了記録まで）
- v2 変更／新規ファイル一式：
  - `js/physics.js`（943行・新規）
  - `js/geometry.js`（782行）
  - `js/logic.js`（633行）
  - `js/main.js`（1,611行）
  - `js/stages.js`（冒頭 `GENERATOR_META` および全40ステージに対する読み取り専用 Node 検証）
  - `tools/generate-stages.mjs`（1,043行）
  - `index.html`（351行）
  - `style.css`（1,317行）
  - `tests/physics.test.mjs`（236行・新規）
  - `tests/geometry.test.mjs`（176行）
  - `tests/logic.test.mjs`（404行）
  - `tests/stages.test.mjs`（208行）
  - `tests/generator.test.mjs`（37行）
  - `README.md`（112行）

### 検証対象・制約
- 対象コミット：`e809ffb`（`main`、レビュー開始前 `git status --short` クリーン）。`origin/main` は `704696e`（v1）。
- 使用コマンド：`find`, `ls`, `git status`, `git log`, `git diff --stat`, `grep`, `node --test`（一時ディレクトリ不使用4ファイル）, 読み取り専用 `node --input-type=module -e` 検証のみ。`/tmp` 等へのファイル作成も一切行っていない。
- 注記：`tests/generator.test.mjs` は `os.tmpdir()` に一時フォルダを作成するため本レビュー内では未実行（`docs/qa-log.md:454, 681-691` の `29 / 29 PASS` 証跡およびコード精読で確認）。
- 単一ライター原則に従い、既存 v1 レビュー記録（1〜236行目）を保持したまま `docs/review.md` 末尾への追記のみ実施。ソースコード・他役成果物・`.agents/` は未編集。

## 決めたこと

- **総合判定**: **承認**
- **判定理由**:
  1. v2 設計（`docs/design.md`）・要件（`docs/requirements.md` AC-01〜AC-42）・改訂依頼 v2（`docs/brief.md:264-270`）との一致を確認し、無断スコープ追加（実広告・課金・ガチャ・ランキング・アイテム・時間制限・外部物理エンジン・Canvas・外部素材）は 0 件だった。
  2. `js/geometry.js` および `js/physics.js` は DOM / 時刻 / `Math.random` 非依存の単一モジュールとして生成・本体・テストから共用され、二重実装はない。
  3. 読み取り専用 Node 全件検証（全40ステージ・計 `1,290` 手＋全手 Undo 復元＋計800回ランダムプレイアウト）で `badPoseCount: 0`（NaN/Infinity なし）, `freeStateCount: 0`, `asymIgnoreCount: 0`, `undoMismatchCount: 0`, `realFloatingHits: 0` を確認した。
  4. QA 1周目 High 指摘（Bug v2-1：初期バッジ表示・コントラスト違反）が `style.css:114-118`（`[hidden] { display: none !important; }`）と `index.html:99-100` で最小・確実に修正されていること、および `.plate-path { pointer-events: none; }`（`style.css:686`）・`<svg role="group">`（`index.html:125`）・`prefers-reduced-motion: reduce` `!important`（`style.css:1310-1317`）の実装を確認した。
  5. セキュリティチェック全件 PASS・外部通信/CDN/XSS/公開禁止情報/TODO/FIXME/`console.log` すべて 0 件・`LICENSE.txt` 保持を確認した。
  - 以上より **必須指摘 0 件 / 任意指摘 8 件** として **承認** する。

## 決めていないこと（未決事項）

- **任意指摘（任意-v2-1〜任意-v2-8）の採否**：非ブロック残件として、必要に応じた次期改善時に人間判断に委ねる。
- **クロスブラウザ（Safari / Firefox / 実機 iOS・Android）および WebAudio 実聴確認**：QA 未決事項のとおり、隔離ヘッドレス Chrome 外での確認は人間による最終確認事項とする。
- **承認済み ES-01（再コミット＆`git push`）**：ユーザーから改訂依頼 v2（`docs/brief.md:264-267`）にて明示承認済み。完了前判定（`approver`）通過後に差分・対象ブランチを確認したうえで指揮者が実行する。

## サマリー（v2 レビュー 1周目）

- レビュー周回数: **1 周目**（v2 仕様改訂）
- 必須指摘件数: **0 件** / 任意指摘件数: **8 件**
- 概要: v2 の核である決定論的2D剛体物理エンジン（`js/physics.js`）と動的覆い判定・完全 Undo・物理込みステージ再生成・ロイヤルコバルト×ゴールド真鍮リッチ UI は、いずれも設計書どおり高水準で実装されている。NaN/Infinity・`free` 残存・非対称 `ignorePlateIds`・Undo ズレはいずれも 0 件で、必須セキュリティ・コード衛生・アクセシビリティ基準も満たしている。完了をブロックする問題はなく、潜在エッジケース・防御的コーディング・軽微テスト整理・UI 視認性補強を任意指摘 8 件として記録する。

---

## 必須指摘（修正必須）

- **指摘なし（0 件）**

---

## 任意指摘（改善提案・任意）

### 任意-v2-1: `js/physics.js` の `wakeDependents` が1段伝播のため、2段積み板で支え板が再着地した際の潜在エッジケース
- **場所**: `js/physics.js:574-590`（呼び出し元：`js/physics.js:685, 730`）
- **観点**: Architecture / 物理エッジケース堅牢性
- **提案内容**: `settlePhysics` 冒頭（`js/physics.js:511-536`）の `wakeQueue` は BFS で多段伝播するが、シミュレーションループ内の `wakeDependents(supportId)` は1段下のみを起床させている。人工的な5板構成（すでに `hanging` の支え板がさらに傾き、その上の `mid` が `fallen` せず再着地した場合）で上段 `top` が `resting` のまま静止するケースを再現した（`top.ty` 不変・`chainDroppedPlateIds` 未登録）。なお、**同梱40ステージ全件の解順再生および800回のランダムプレイアウトでは発生 0 件（`realFloatingHits: 0`）** であり実害は確認されていない。将来の堅牢化として、`wakeDependents` を `wakeQueue` 同様にキュー伝播（多段起床）へ統一すると構造的な一貫性が高まる。

### 任意-v2-2: モーダル内 `Tab` フォーカストラップおよび一覧戻り時のフォーカス復元未実装
- **場所**: `js/main.js:1181-1197`, `js/main.js:1585-1588`（関連：`docs/design.md:352` vs `:767`）
- **観点**: Accessibility / 設計書微整合
- **提案内容**: `docs/design.md:352` の変更内容欄には「モーダル内フォーカストラップ補助」と記載されている一方、同 `:767` および実装は `role="dialog"`, `aria-modal="true"`, 開閉時のフォーカス移動／復元（`lastFocusedBeforeModal`）までとなっている。将来的な改善として、モーダル表示中の `Tab` / `Shift+Tab` ループ制御と、`showPlayView()` で `dom.btnOpenSelect.focus()` を呼ぶ復元処理を追加するとキーボード操作性がさらに向上する。

### 任意-v2-3: `spawnParticles` に `finished` 完了ガードがない
- **場所**: `js/main.js:1014-1036`
- **観点**: Performance / コード一貫性
- **提案内容**: `animateFlyingScrew`（`js/main.js:1070-1116`）および `animatePhysicsFrames`（`js/main.js:1152-1178`）には `finished` フラグによる `rAF` / `setTimeout` 二重完了防止があるが、`spawnParticles` にはない。`setTimeout` 側で `group.remove()` した直後にも残り数フレームだけ非表示要素の属性更新が走る可能性がある（メモリリークや動作不良はなし）。`finished` フラグを追加すると他アニメーション関数と一貫する。

### 任意-v2-4: `querySelector` セレクタ補間の防御的エスケープ
- **場所**: `js/main.js:966`, `js/main.js:1129`
- **観点**: Security / Architecture（防御的コーディング・v1 任意-6 継続）
- **提案内容**: 現状の `screwId` / `plateId` は静的 `js/stages.js` 由来の `"s0"` / `"p0"` のみで問題ないが、将来の ID 形式変更に備え `CSS.escape(...)` を使うか `dataset` 比較で検索するとより堅牢になる。

### 任意-v2-5: `getCoveringPlates` / `isScrewCovered` の `ownerZ` 解決重複と CLI 空白引数ガード
- **場所**: `js/geometry.js:488-543`, `tools/generate-stages.mjs:183, 193, 199, 209, 223`
- **観点**: Architecture / 保守性（v1 任意-7 継続）
- **提案内容**: `getCoveringPlates` と `isScrewCovered` で `ownerZ` 解決処理が重複しているためヘルパー関数 `resolveOwnerZ(screw, activePlates)` へ抽出できる。また `parseArgs` の空文字チェックは `next === ""` のみのため、`"   "`（空白のみ）を渡した場合 `Number("   ") === 0` として受理される。`next.trim() === ""` を確認するとより厳密になる。

### 任意-v2-6: `tests/geometry.test.mjs` で異なる形状の `massProps` を渡している箇所の整理
- **場所**: `tests/geometry.test.mjs:129-130`
- **観点**: Testing / 可読性
- **提案内容**: `const worldPolys = getPlateWorldPolygons(rect, pose, lMass);` では `rect`（12頂点単一ポリゴン）に対して `lPlate` の `lMass`（2矩形）を渡している。`getPlateWorldPolygons` が第3引数 `massProps` を優先する実装のテストとして意図的とも読めるが、`getPlateWorldPolygons(lPlate, pose, lMass)` とするかテストコメントで意図を明記すると読解性が上がる。

### 任意-v2-7: UI 視認性・極小端末タップ領域の微調整候補（QA Bug v2-2〜v2-5 整合）
- **場所**: `style.css:397-410`, `style.css:994-997`, `style.css:1112-1139`
- **観点**: Accessibility
- **提案内容**:
  - クリアモーダル獲得星（`#FFD24C`）vs アイボリー背景（`#FFF8E7`）＝ `1.36:1`（QA Bug v2-2）：濃い真鍮色の細い `stroke` を添えると輪郭がより際立つ。
  - 進捗バー 1〜54% 中間域の `#FFFFFF` vs `#22D3EE` ＝ `1.81:1`（QA Bug v2-3、`text-shadow` 補助あり・`>= 55%` は `9.02:1`）。
  - 参考幅 `360×740` での最小ネジタップ領域 `39.60px`（QA Bug v2-4、主保証 `390×844` は `44.98px`・`1280×800` は `67.66px` で合格）。
  - 中心点は上板外だが視覚円外周が隣接上板とわずかに重なる箇所（QA Bug v2-5、`style.css:686` `.plate-path { pointer-events: none; }` かつ `hitTest 144/144 (100%)` で操作遮蔽ゼロ）。

### 任意-v2-8: アニメーション中の記号切替時の1フレーム再描画ちらつき防止
- **場所**: `js/main.js:1481-1485`, `js/main.js:1593`
- **観点**: UX / パフォーマンス
- **提案内容**: `handleToggleSymbols` は `isAnimating` 中も押下可能で `renderAll()` を呼ぶため、物理フレーム再生中に記号切替すると一時的に `viewState.platePoses`（移動前ポーズ）で板 DOM が再生成され、次の `rAF` でフレーム位置へ戻る1フレームちらつきが生じ得る（クラッシュや状態不整合はなし）。`handleUndo` 等と同様に `if (isAnimating) return;` とするか、次回描画まで遅延反映してもよい。

---

## 観点別レビュー所見（指摘なしの観点を含む）

- **セキュリティ**: **指摘なし**（下記セキュリティチェックリスト全件 PASS）。
- **パフォーマンス**: 大規模ゲームではないため全40面・最大45ネジ/10板で極めて高速（`node --test` の40面全物理込み再生が `282ms`）。`AudioContext` 単一再利用、`toastTimer` クリア、物理 `recordFrames: false` 高速モード、`MAX_UI_FRAMES = 24` 間引きも適切。軽微な一貫性改善のみ任意-v2-3, v2-8 に記載。
- **アーキテクチャ・保守性**: `js/geometry.js`・`js/physics.js` の単一モジュール共用（二重実装なし）、UI/DOM/時刻/`Math.random` 非依存（`grep` 0件）、`js/logic.js` の不変状態遷移・イベント列＋フレーム列設計、`clonePoses` と `settlePhysics` 末尾の `"free"` 強制確定ガード、双方向 `ignorePlateIds` による初期重なり非爆発、Undo 完全復元（全40面・1,290手で不一致0件）はいずれも非常に高品質。軽微提案のみ任意-v2-1, v2-4, v2-5 に記載。
- **テスト品質**: `tests/geometry.test.mjs`, `tests/physics.test.mjs`, `tests/logic.test.mjs`, `tests/stages.test.mjs` の計 **28 / 28 PASS**（`352.28ms`、`tests/generator.test.mjs` を含めた QA 実行結果は `29 / 29 PASS`）。`fixed` / `hanging`（支点誤差・衝突停止） / `resting` / 傾き滑り / `fallen` / 連鎖落下 / 動的覆い両方向 / `ignorePlateIds` / `free` 非残存 / 決定論性 / 完全 Undo / 全40面物理込み可解性 / 物理指標閾値まで網羅されている。任意-v2-6 のみ記載。
- **アクセシビリティ**: `.plate-path { pointer-events: none; }`（`style.css:686`）、`<svg id="board-svg" role="group" aria-label="パズル盤面">`（`index.html:125`）、`[hidden] { display: none !important; }`（`style.css:114-118`）、`prefers-reduced-motion: reduce` `!important`（`style.css:1310-1317`）、7色色覚多様性パレット＋単色 SVG 幾何記号切替、`:focus-visible` フォーカスリング、`aria-live="polite"` を確認。軽微改善提案のみ任意-v2-2, v2-7 に記載。

---

## セキュリティ確認結果（v2）

- **シークレット露出チェック**: **PASS**（`API_KEY` / `SECRET` / `PASSWORD` / `TOKEN` / `PRIVATE KEY` 該当 0 件）
- **外部通信・外部素材・CDN なし**: **PASS**（`fetch` / `XMLHttpRequest` / `WebSocket` / `EventSource` / `sendBeacon` / `@import` / `@font-face` いずれも 0 件。`http(s)://` 一致は `index.html:7` SVG data URI、`js/main.js:20` `SVG_NS`、`README.md:61, 112` 例示 URL のみ。`url(...)` はすべて SVG 内部 `#pattern-*` / `#grad-screw-*` / `#plate-shadow-*` 参照のみ）
- **XSS 対策・コード衛生**: **PASS**（`innerHTML` / `outerHTML` / `document.write` / `insertAdjacentHTML` / `eval` / `new Function` / `TODO` / `FIXME` / `console.log` / `console.debug` いずれも 0 件。`js/main.js` は `textContent` / `createElementNS` / `setAttribute` で安全描画）
- **入力検証**: **PASS**（`js/main.js:70-107` `sanitizeSave` の型・値域検証＋`111-139` 全 `localStorage` 読み書き `try/catch` フォールバック、`tools/generate-stages.mjs:170-238` CLI 引数検証）
- **公開禁止情報・個人パス混入なし**: **PASS**（対象ソース・`js/stages.js`・`README.md` 内に `/Users/`, `/Volumes/`, `gassy0514` 等 0 件）
- **依存パッケージ脆弱性**: **PASS**（外部依存パッケージ 0 件・vanilla ES Modules のみ）
- **ライセンス・出典表示の保持**: **PASS**（`.agents/skills/frontend-design/LICENSE.txt`［Apache License 2.0, `10,174` bytes］の実在、および `.agents/agents/*.md`・`.agents/skills/frontend-design/SKILL.md` の出典・MIT / Apache 2.0 表記保持を確認）
- **認証・認可 / CORS / CSP / SQLi**: **N/A**（バックエンド・DB・外部 API・アカウント機能なし）

---

## 設計・要件・事実一致チェック結果（v2）

- [x] `docs/design.md`（v2）の全8実装ステップが意図どおり実装済み
- [x] 要件・設計にない無断スコープ追加なし（`<canvas>` / `matter.js` / `box2d` / `planck` / 広告 / 課金 / ガチャ / ランキング / 時間制限 すべて 0 件）
- [x] 単一モジュール共用（`js/geometry.js`, `js/physics.js` を生成・本体・テストで import 共用、二重実装なし）
- [x] `js/geometry.js`, `js/physics.js`, `js/logic.js` が DOM / 時刻 / `Math.random` 非依存
- [x] `js/physics.js` の決定論性・ループ上限（`MAX_PHYSICS_STEPS = 180`）・速度クランプ・`free` 非残存ガード・双方向 `ignorePlateIds` 安全性・Undo 完全復元（40面・1,290手 `badPoseCount: 0, freeStateCount: 0, asymIgnoreCount: 0, undoMismatchCount: 0`）
- [x] `GENERATOR_META` に時刻・`elapsedMs` 不含（`seed: 20261229, trials: 25, band: "all", limit: null, totalTries: 278`）
- [x] レイアウト型3系統分散（`shelf_cascade: 13`, `pendulum_gate: 14`, `bars_weave: 13`）・板形状3種のみ（`nonBarRot: 0`, `badPlateCounts: 0`）・素材5種（`darkWood:53, lightWood:58, midWood:52, slate:46, metal:57`）・`chainDropCount > 0` が 31/40 面
- [x] `style.css:114-118` `[hidden] { display: none !important; }`（QA Bug v2-1 解消）・`style.css:686` `.plate-path { pointer-events: none; }`・`index.html:125` `<svg role="group">`・`style.css:1310-1317` `prefers-reduced-motion` `!important`
- [x] `README.md` 必須3項目（ローカル起動・物理対応ステージ再生成＆テスト・GitHub Pages 有効化）記載済み
- [x] `docs/brief.md`（改訂依頼 v2 含む）の事実と一致・公開禁止情報混入なし

---

## 検証コマンド・参考ログ要約（v2）

- `git status --short`: クリーン（レビュー開始前）
- `git log --oneline -n 10`: `e809ffb`（v2 QA 2周目）← `8af6f2d`（Bug v2-1 修正）← `fa099af`（v2 QA 1周目）← `e941469`（v2 実装）← `7c746f7`（v2 設計）← `63dd2de`（v2 要件）← `23c9c10`（v2 ブリーフ）← `704696e`（v1 `origin/main`）
- `node --test tests/geometry.test.mjs tests/physics.test.mjs tests/logic.test.mjs tests/stages.test.mjs`: `tests 28 / pass 28 / fail 0 / duration_ms 352.279625`
- `grep` 純粋モジュール隔離（`js/geometry.js`, `js/physics.js`, `js/logic.js`）: `DOM_AND_TIME_CLEAN`
- 読み取り専用 Node 全40面物理＋全手 Undo 検証: `{"totalSteps":1290,"badPoseCount":0,"freeStateCount":0,"asymIgnoreCount":0,"undoMismatchCount":0}`
- 読み取り専用 Node 浮遊プレート検証（解順40面＋ランダム各20回）: `realFloatingHits: 0`

---

# コードレビュー結果 — ねじはずし工房（v3 UX 改善 / 工程5：レビュー 1周目）

## 前提

### 読込済み入力ファイル（列挙・全文確認済み）
すべて `/Volumes/RHSSD/02_開発/neji` 内のファイルを作業開始前に列挙・全文確認した。
- `.agents/agents/reviewer.md`
- `docs/design.md`（v3 承認済み・920行）
- `docs/requirements.md`（v3 承認済み・449行、AC-01〜AC-42）
- `docs/brief.md`（正本・277行、末尾「改訂依頼 v3（2026-12-29）」272〜277行含む）
- `docs/qa-log.md`（v3 QA 1周目含む・939行）
- `docs/review.md`（既存 v1/v2 レビュー記録・398行）
- 差分確認対象（`git diff 218ee10..HEAD -- ':!docs'`、変更4ファイル）：
  - `index.html`（351行、2行変更）
  - `style.css`（1,319行、14行変更）
  - `js/main.js`（1,910行、535行変更）
  - `README.md`（113行、5行変更）

### 検証対象・制約
- 対象コミット：`b4391f2`（`HEAD -> main`、`origin/main` `218ee10` より ahead 7 / ローカルコミット停止・未 push、レビュー開始前作業ツリークリーン）。
- 使用コマンド：`git status`, `git log`, `git diff`, `grep`, `ls`, `node --test`（一時ファイル不使用の4ファイル：`tests/geometry.test.mjs`, `tests/physics.test.mjs`, `tests/logic.test.mjs`, `tests/stages.test.mjs`）。
- `/tmp` を含む一切の一時ファイルを作成していない（`tests/generator.test.mjs` は `os.tmpdir()` を使用するため本レビューでは未実行、`docs/qa-log.md:766, 777` の `29 / 29 PASS` 証跡で補完確認）。
- 単一ライター原則に従い、既存 v1/v2 レビュー記録（1〜398行）を保持したまま `docs/review.md` 末尾への追記のみ実施。ソースコード・他役成果物は未編集。

## 決めたこと

- **総合判定**: **要修正**
- **判定理由**:
  1. v3 改訂の主軸である覆われネジ完全非表示（`#layer-ghosts`/`.screw-ghost` 廃止・DOM 非生成）、非ブロッキング独立落下（`#layer-falling` 分離・視覚専用クローン）、`isAnimating` 廃止と `animGen` トークン導入、飛翔×非落下物理の同時並行開始、RAF 進捗 `p` の `[0, 1]` クランプ＆`applyFrame` ガード、全 `finished` 二重実行防止、`finally` ガード、セキュリティ・衛生・アクセシビリティ・不変範囲維持はすべて良好に実装されている。
  2. 一方で、**`cancelAllAnimationsAndFx()`（`js/main.js:1347-1360`）および `showStageSelectView()`（`js/main.js:1875-1882`）において、`docs/design.md:771-772` が明記している `flushPendingAnimation()` 相当の `viewState` 確定同期・再描画が欠落している**。このため、演出中（特に `screwToBox` / `screwToBuffer` の飛翔 `300ms` 中や物理フレーム再生中）にステージ選択を開いて「プレイへ戻る」と、`gameState` と `viewState` が乖離したまま古い盤面・箱数・空き穴・未露出状態が表示され続ける（クリア／詰み確定タップ直後の離脱時はモーダル非表示＋操作不能状態になる）。
  3. 上記は明確な設計書不一致かつ実操作で再現する状態不整合バグ（最小2行で修正可能）であるため、独立レビュワーとして **必須指摘 1 件** と判定し、差し戻しとする。
- **任意指摘**: v3 新規 4 件（＋v2 継続 4 系統の参照整理、非ブロック）。

## 決めていないこと（未決事項）

- **クリア／詰み確定タップ直後にステージ選択へ遷移→「プレイへ戻る」した場合の期待挙動**：`viewState` 同期（必須-1）後も、キャンセル時に `updateClearRecord` / モーダル表示を抑止している設計上、「プレイへ戻る」時は最終盤面（`remaining: 0`・戻す／やり直す操作可能・モーダルなし）となる。必要であれば `showPlayView()` でのモーダル再提示要否を設計者／人間に確認する（必須-1 は `viewState` 同期のみでも解消可）。
- **任意指摘（任意-v3-1〜任意-v3-4 および v2 継続残件）の採否**：非ブロック残件として人間判断に委ねる。
- **ES-01（`git push` 可否）**：v3 改訂依頼には `git push` の明示指示がないため、修正・完了前判定通過後もローカルコミットのみで停止し、ユーザー承認を待つ。

## サマリー（v3 レビュー 1周目）

- レビュー周回数: **1 周目**（v3 UX 改善）
- 必須指摘件数: **1 件** / 任意指摘件数: **4 件**（新規。v2 継続任意残件は別途参照記載）
- 概要: 変更は設計どおり `index.html`, `style.css`, `js/main.js`, `README.md` の4ファイルに限定され、コア・ステージ・テスト一式は無変更で `node --test`（非 tmp 4スイート）28 / 28 PASS を確認した。セキュリティ・XSS・外部通信・個人パス・ライセンス保持・アクセシビリティ（`prefers-reduced-motion: reduce !important`, `.plate-path { pointer-events: none; }`, `[hidden] { display: none !important; }`）および非ブロッキング演出の `finished` ガード／RAF `p` クランプはいずれも高水準である。唯一の完了ブロック課題は、`showStageSelectView()` / `cancelAllAnimationsAndFx()` が `viewState` を `gameState` へ確定同期・再描画しない設計逸脱（必須-1）である。

---

## 必須指摘（修正必須）

### 必須-v3-1: `showStageSelectView()` / `cancelAllAnimationsAndFx()` に `viewState` の確定同期・再描画が欠落している
- **場所**: `js/main.js:1347-1360`, `js/main.js:1875-1887`（設計根拠：`docs/design.md:771-772`）
- **観点**: Architecture / 設計・要件一致（AC-35：演出中のステージ選択即時応答と状態整合性）
- **深刻度参考**: Medium（Should Fix：演出中離脱→復帰で `gameState` と `viewState` が恒久的に乖離）
- **根拠・問題点**:
  - `docs/design.md:771-772` では、`cancelAllAnimationsAndFx()`（Undo / やり直し / ステージ選択 / ステージロード時）の仕様として以下を明記している：
    > 「`flushPendingAnimation()` の内容に加え、`activeFallingCleanups` と `activeFxCleanups` の全クリーンアップ関数を実行し、`dom.layerFalling.textContent = ""`・`dom.layerFx.textContent = ""` で過渡演出を即時全クリアする。」
  - しかし実装の `cancelAllAnimationsAndFx()`（`js/main.js:1347-1360`）は `animGen += 1`、ボックス演出フラグ・`activeSequence` リセット、クリーンアップ実行、両レイヤー消去のみを行い、`viewState = cloneDisplayState(gameState); renderAll();` を実行していない。
  - `handleUndo()`（`:1748-1750`）・`handleRestart()`（`:1760-1762`）・`loadStage()`（`:1803-1808`）は直後に `gameState` と `viewState` を差し替えて `renderAll()` を呼ぶため問題にならないが、`showStageSelectView()`（`:1875-1882`）は `viewState` 同期と `renderAll()` を呼ばず、`showPlayView()`（`:1884-1887`）も `hidden` 切替のみを行う。
  - 一方 `playEventSequence()` は `gen !== animGen` で途中脱出し、`handleScrewTap()` の `finally`（`:1726-1732`）も `gen === animGen` が偽のためスキップされる。
- **影響**:
  - 再現手順：①ネジをタップ（`screwToBox` / `screwToBuffer` / `plateSwing` / 箱完成・連鎖が発生）→ ②演出完了前（例：`300ms` 以内）に「ステージ選択（`<`）」ボタンを押下 → ③「プレイへ戻る」ボタンを押下。
  - 結果：次の操作を行うまで、`viewState` が演出途中の古い状態（例：箱カウントが1本少ない、空き穴のネジが未反映、ぶら下がり前の板ポーズで露出済みネジが非表示、箱完成途中の空箱、`comboCount` / `lastPhysicsTag` が古い等）のまま表示され続け、`gameState` と画面表示が不一致になる。
  - また、最終ネジ（`clear`）または詰み（`deadlock`）タップの直後 `300ms` 以内にステージ選択へ離脱した場合、`updateClearRecord` やモーダル表示がキャンセルされる点は意図通りだが、「プレイへ戻る」とモーダルなしで `status !== "playing"` の盤面だけが残る（`戻す` / `やり直す` は有効）。
- **必要な修正**:
  - `showStageSelectView()`（`js/main.js:1875-1882`）にて、`cancelAllAnimationsAndFx()` の直後に `viewState` を `gameState` へ確定同期して再描画する（`handleUndo` / `handleRestart` / `loadStage` での不要な二重描画を避ける最小修正）：
    ```js
    function showStageSelectView() {
      cancelAllAnimationsAndFx();
      viewState = cloneDisplayState(gameState);
      renderAll();
      closeModals();
      renderStageGrid();
      dom.playView.hidden = true;
      dom.stageSelectView.hidden = false;
      dom.btnBackPlay.focus();
    }
    ```
  - 代替として、`docs/design.md:771-772` との文面完全一致を取るなら `cancelAllAnimationsAndFx(syncView = false)` のようにオプション化し、`showStageSelectView()` から `cancelAllAnimationsAndFx(true)` を呼んでもよい。また、クリア／詰み後の途中離脱→「プレイへ戻る」時のモーダル表示有無については未決事項欄のとおり整理する。

---

## 任意指摘（改善提案・任意）

### 任意-v3-1: `physicsPromise.then` で開始した新規露出ネジの `.is-revealed` 出現アニメが `finally` の `renderAll()` で途中切断される
- **場所**: `js/main.js:921-922`, `js/main.js:931`, `js/main.js:1490-1498`, `js/main.js:1726-1732`
- **観点**: UX / パフォーマンス
- **提案内容**: `startNonFallPhysics` の `.then()` が `renderAll()` を呼ぶと新規露出ネジに `.is-revealed`（`160ms` の `screw-reveal` アニメ）が付与され、`prevVisibleScrewIds` へ登録される。直後に飛翔完了→`finally` の `renderAll()` が走ると（例：`dPhysics = 260ms < dFly = 300ms` なら `40ms` 後、`dPhysics > dFly` なら直後のマイクロタスクで）、`prevVisibleScrewIds` に既登録のため DOM が `.is-revealed` なしで再生成され、出現アニメが途中切断される。操作性・視認性（opacity:1/scale:1 確定）に実害はないが、将来改善で `finally` 時の板再描画をスキップ（未変更時）するか、`revealedAt` タイムスタンプ等でクラスを維持すると `160ms` 出現演出が滑らかに完走する。

### 任意-v3-2: `waitMs()` のタイマーおよび `animatePhysicsFrames()` の RAF / タイマーがキャンセル集合へ未登録
- **場所**: `js/main.js:282-286`, `js/main.js:1260-1336`, `js/main.js:1347-1360`
- **観点**: Performance / コード一貫性
- **提案内容**: `spawnFallingPlateAnim`・`spawnFlyingScrewFx`・`spawnParticles`・`spawnPopup` はすべて `activeFallingCleanups` / `activeFxCleanups` に登録されキャンセル時に即時停止するが、`animatePhysicsFrames`（最大 `576ms + 80ms`）と `waitMs`（最大 `300ms`）のタイマーは未登録である。いずれも `gen !== animGen` ガードにより誤動作・メモリリークは起きず短時間で自己消滅するため問題はないが、将来的にキャンセル処理を統合すると即座にタイマーも停止でき一貫性が高まる。

### 任意-v3-3: `handleUndo()` の `undo(gameState)` が `null` を返した際の防御順序
- **場所**: `js/main.js:1736-1743`
- **観点**: Architecture（防御的コーディング）
- **提案内容**: 通常は `gameState.history.length === 0` のときボタンが `disabled` かつ `activeSequence === false` であるため到達しないが、将来プログラム呼び出しされた場合に `cancelAllAnimationsAndFx()` だけ先行実行して `return` しないよう、冒頭で `if (gameState.history.length === 0)` を判定する（または `cancelAllAnimationsAndFx()` の前に `const previous = undo(gameState);` を評価する）とより堅牢になる。

### 任意-v3-4: `README.md:5` の見出し表記 `## 特徴（v2）` の更新（QA `Bug v3-1` 整合）
- **場所**: `README.md:5`（関連：`README.md:12-13, 39`）
- **観点**: 設計・事実一致（ドキュメント整備）
- **提案内容**: 本文12〜13行目および39行目には v3 変更内容（覆われたネジ完全非表示・落下中即タップ可）が反映済みだが、見出しのみ `## 特徴（v2）` のまま残っている。`## 特徴` または `## 特徴（v3）` に合わせると一貫性が整う。

> **v2 継続の任意指摘（非ブロック・変更なし）**：`任意-v2-1`（`js/physics.js` `wakeDependents` 多段伝播）、`任意-v2-2`（モーダル `Tab` フォーカストラップ／一覧戻りフォーカス復元）、`任意-v2-4`（`js/main.js:965, 1273` `querySelector` の `CSS.escape` 防御）、`任意-v2-5`（`js/geometry.js` `ownerZ` 解決重複・CLI 空白引数）、`任意-v2-6`（`tests/geometry.test.mjs:129-130` コメント整理）、`任意-v2-7`（QA `Bug v2-2`〜`v2-5` 視覚・極小幅微調整）、`任意-v2-8`（演出中記号切替の1フレームちらつき）。※なお v2 の `任意-v2-3`（`spawnParticles` の `finished` ガード欠如）は **v3 で解消済み**（`js/main.js:1015-1035`）。

---

## 重点観点別レビュー所見（指摘なしの観点を含む）

1. **設計一致（v3 コア構造）**:
   - `#layer-ghosts` / `layerGhosts` / `.screw-ghost` / `isAnimating` の全廃止を `grep` 0 hits で確認。
   - `#layer-falling`（`index.html:234`：`#layer-plates` 直後・`#layer-hinges` 直前、`pointer-events="none"`、`style.css:700` `.falling-layer { pointer-events: none; }`）を確認。
   - `renderBoard()`（`js/main.js:917-919`）で `isScrewCovered === true` のネジはノード生成自体をスキップし、`aria-label`・記号・色の事前漏洩ゼロを確認。
   - `spawnFallingPlateAnim`（`js/main.js:1084-1184`）は視覚専用クローン（ネジ要素・`role="button"`・`data-screw-id`・イベントリスナーなし）のみを生成。
   - 飛翔×非落下物理の同時並行開始（`js/main.js:1557-1560, 1586-1589`）、同一ネジ連打ガード（`:1698`）、確定後追加入力ガード（`:1695`）を確認。
   - 不一致箇所のみ **必須-v3-1**（`showStageSelectView` / `cancelAllAnimationsAndFx` の `viewState` 同期欠落）に計上。
2. **非ブロッキング並行演出・競合・リーク**:
   - `spawnParticles`（`:1015-1052`）・`spawnPopup`（`:1067-1081`）・`spawnFallingPlateAnim`（`:1125-1183`）・`spawnFlyingScrewFx`（`:1201-1256`）・`animatePhysicsFrames`（`:1295-1335`）すべてに `finished` 二重実行防止ガード・`cancelAnimationFrame`/`clearTimeout` 解除・安全タイムアウト（バックグラウンドタブ対策）を確認。
   - 4箇所の RAF すべてで進捗 `p` を `Math.max(0, Math.min(1, ...))` にクランプ（`:1036, 1171, 1224, 1323`）し、`applyFrame` に `if (!frame || !frame.poses) return;` ガード（`:1265`）を確認。
   - `activeFallingCleanups` / `activeFxCleanups` のイテレーションは `Array.from(...)` で安全コピー（`:1352, 1355`）。
   - `playEventSequence` の全 `await` 直後に `if (gen !== animGen) return;` があり、キャンセル時の遅延クリア／詰みモーダル表示および `updateClearRecord`（`:1671`）実行は完全に防止される。`handleScrewTap` の `finally` にも `if (gen === animGen)` ガード（`:1726`）あり。
   - 軽微改善のみ任意-v3-1〜v3-3 に記載。
3. **セキュリティ・コード衛生**: **指摘なし**（下記チェックリスト全件 PASS）。
4. **アクセシビリティ**: **指摘なし**（`prefers-reduced-motion: reduce` 4宣言 `!important`［`style.css:1312-1319`］、JS `isReducedMotion()` による落下クローン・出現アニメ・パーティクル・ポップアップ省略、`.plate-path { pointer-events: none; }`［`style.css:686`］、`.falling-layer` / `.fx-layer` `pointer-events: none`［`style.css:700-701`］、`[hidden] { display: none !important; }`［`style.css:114-118`］、`.screw-hit` を `.screw-visual` の兄弟に配置して出現アニメ初フレームから即タップ可能を確認）。
5. **テスト品質・不変範囲**: **指摘なし**（変更は4ファイルのみ、`js/physics.js` / `js/geometry.js` / `js/logic.js` / `js/stages.js` / `tools/generate-stages.mjs` / `tests/*` は完全無変更。`node --test` 非 tmp 4ファイル **28 / 28 PASS**［`401.031ms`］、`AC-04` の防御的 `blocked (covered)` ガード・`AC-11` 動的覆い判定・全40ステージ検証もすべて維持）。

---

## セキュリティ確認結果（v3）

- **シークレット露出チェック**: **PASS**（`API_KEY` / `SECRET` / `PASSWORD` / `TOKEN` / `PRIVATE KEY` 該当 0 件）
- **外部通信・外部素材・CDN なし**: **PASS**（`fetch` / `XMLHttpRequest` / `WebSocket` / `EventSource` / `sendBeacon` / `@import` / `@font-face` / `<canvas` / 外部物理エンジン すべて 0 件。`http(s)://` は `index.html:7` SVG data URI、`js/main.js:20` `SVG_NS`、`README.md:62, 113` 例示 URL のみ）
- **XSS 対策・コード衛生**: **PASS**（`innerHTML` / `outerHTML` / `document.write` / `insertAdjacentHTML` / `eval` / `new Function` / `TODO` / `FIXME` / `console.log` / `console.debug` すべて 0 件。`js/main.js` は `textContent` / `createElementNS` / `setAttribute` で安全描画）
- **入力検証**: **PASS**（`js/main.js:70-139` の `sanitizeSave` / `try/catch`・メモリフォールバック維持）
- **公開禁止情報・個人パス混入なし**: **PASS**（`/Users/`, `/Volumes/`, `gassy0514` 等 0 件）
- **依存パッケージ脆弱性**: **PASS**（外部依存パッケージ 0 件）
- **ライセンス・出典表示の保持**: **PASS**（`.agents/skills/frontend-design/LICENSE.txt`［`10,174` bytes］の実在を確認）
- **認証・認可 / CORS / CSP / SQLi**: **N/A**（バックエンド・DB・アカウント機能なし）

---

## 設計・要件・事実一致チェック結果（v3）

- [x] 変更範囲が `index.html`, `style.css`, `js/main.js`, `README.md` の4ファイルに限定され、v3 不変ファイル無変更
- [x] `#layer-ghosts` / `.screw-ghost` / `isAnimating` 完全廃止（`grep` 0 hits）および `#layer-falling` 新設
- [x] 覆われたネジ（`isScrewCovered === true`）の DOM 非生成・`aria-label`/記号/色の事前漏洩ゼロ
- [x] 飛翔×非落下物理の同時並行開始・RAF 進捗 `p` `[0, 1]` クランプ・`applyFrame` ガード・`finished` 二重実行防止・`finally` ガード・キャンセル時の遅延モーダル/記録更新防止
- [x] `prefers-reduced-motion: reduce !important`・`.plate-path { pointer-events: none; }`・`[hidden] { display: none !important; }`
- [x] `docs/brief.md` 改訂依頼 v3 の事実と一致・ローカルコミット停止（`ahead 7` / 未 push）・公開禁止情報混入なし
- [ ] **未達（必須-v3-1）**: `showStageSelectView()` / `cancelAllAnimationsAndFx()` における `viewState` の確定同期・再描画（`docs/design.md:771-772`）

---

## 検証コマンド・参考ログ要約（v3）

- `git status -sb`: `## main...origin/main [ahead 7]`（レビュー開始前クリーン）
- `git diff --stat 218ee10..HEAD -- ':!docs'`: `README.md | 5 +-`, `index.html | 2 +-`, `js/main.js | 535 ++++++++++---`, `style.css | 14 +-`（4 files changed, 429 insertions, 127 deletions）
- 旧シンボル不在 `grep`: 0 hits
- セキュリティ・衛生・個人パス `grep`: 0 hits
- `node --test tests/geometry.test.mjs tests/physics.test.mjs tests/logic.test.mjs tests/stages.test.mjs`: `tests 28 / pass 28 / fail 0 / duration_ms 401.031`
- ライセンスファイル確認: `.agents/skills/frontend-design/LICENSE.txt` (`10174` bytes)

---

# コードレビュー結果 — ねじはずし工房（v3 UX 改善 / 工程5：レビュー 2周目）

## 前提

### 読込・確認済み入力
- 差分確認：`git diff fb7df93..HEAD -- ':!docs'` および `git diff --stat fb7df93..HEAD -- ':!docs'`
- 実装箇所：`js/main.js:1870-1895`（特に `:1875-1885` `showStageSelectView()`）
- QA 証跡：`docs/qa-log.md:944-981`（v3 QA 差分再確認結果：`node --check js/main.js` `SYNTAX OK`、`node --test` `29 / 29 PASS`、`468.670708ms`）
- 制約遵守：既存 v1/v2/v3 1周目レビュー記録を保持したまま `docs/review.md` 末尾への追記のみ実施。ソースコード・他役成果物は未編集、`/tmp` 等にも一時ファイルを作成していない。

### 対象コミット
- `991f658`（`HEAD -> main`、必須-v3-1 修正コミット `7ac7dd8`＋QA 差分再確認コミット `991f658` を含む、`origin/main` `218ee10` より ahead 10 / 未 push）

## 決めたこと

- **総合判定**: **承認**
- **判定理由**:
  1. v3 レビュー 1周目唯一の必須指摘（**必須-v3-1**：`showStageSelectView()` / `cancelAllAnimationsAndFx()` における `viewState` 確定同期・再描画欠落）が、コミット `7ac7dd8` にて `js/main.js:1877-1879` の最小3行追加（`prevVisibleScrewIds = null;`, `viewState = cloneDisplayState(gameState);`, `renderAll();`）で的確に解消されていることを確認した。
  2. `prevVisibleScrewIds = null;` により復帰時の誤出現アニメも抑止され、`handleUndo` / `handleRestart` / `loadStage` 側への不要な二重描画や副作用もゼロである。
  3. 構文チェック（`node --check js/main.js` 終了コード `0`）および QA 差分再確認（`docs/qa-log.md:980`：`node --test` **29 / 29 PASS**・退行なし）を確認した。
  - 以上より、必須指摘 **0 件** として **承認** する。任意指摘（v3 新規 4 件＋v2 継続残件）は非ブロック残件として引き継ぐ。

## 決めていないこと（未決事項）

- **クリア／詰み確定タップ直後にステージ選択へ遷移→「プレイへ戻る」した場合のモーダル再提示要否**：`viewState` 同期（必須-v3-1）により盤面整合性は解消済み。キャンセル時に遅延モーダル／`updateClearRecord` 実行を抑止する現行挙動を維持するか、復帰時にモーダル再提示するかは人間・設計者判断事項とする（非ブロック）。
- **任意指摘（任意-v3-1〜任意-v3-4 および v2 継続残件）の採否**：非ブロック残件として人間判断に委ねる。
- **ES-01（`git push` 可否）**：v3 改訂依頼には `git push` の明示指示がないため、完了前判定通過後もローカルコミットのみで停止し、ユーザー承認を待つ。

## サマリー（v3 レビュー 2周目）

- レビュー周回数: **2 周目**（v3 UX 改善）
- 必須指摘件数: **0 件**（1周目必須-v3-1：**解消済み**） / 任意指摘件数: **4 件**（新規・非ブロック。v2 継続残件も非ブロック）
- 概要: 1周目からのコード差分は `js/main.js:1877-1879` の3行追加のみで意図どおり最小限。演出中ステージ選択→「プレイへ戻る」時の `viewState` 乖離が解消され、セキュリティ・コード衛生・アクセシビリティ・テスト全件 PASS のいずれも退行なしであることを確認した。

---

## 1周目必須指摘の解消確認

| ID | 場所 | 1周目状況 | 2周目確認結果・証跡 | 判定 |
|---|---|---|---|---|
| **必須-v3-1** | `js/main.js:1875-1885`（追加行 `:1877-1879`） | `showStageSelectView()` / `cancelAllAnimationsAndFx()` に `viewState` 確定同期・再描画が欠落し、演出中離脱→復帰で `gameState` と画面表示が乖離 | `git diff fb7df93..HEAD -- ':!docs'` で `js/main.js:1877-1879` の **3行追加のみ**（`prevVisibleScrewIds = null;`, `viewState = cloneDisplayState(gameState);`, `renderAll();`）を実測確認。`node --check js/main.js` 終了コード `0`、`docs/qa-log.md:980` にて `node --test` **29 / 29 PASS**（`468.670708ms`・退行なし）を確認。 | **解消（クローズ）** |

## 任意指摘（非ブロック残件・変更なし）

1周目記録の以下をそのまま非ブロック残件として維持する（詳細は v3 レビュー 1周目節を参照）。
- **任意-v3-1**：`physicsPromise.then` で付与した `.is-revealed`（`160ms`）が直後の `finally` の `renderAll()` で途中切断される（`js/main.js:921-922, 931, 1490-1498, 1726-1732`）
- **任意-v3-2**：`waitMs()` と `animatePhysicsFrames()` のタイマー/RAF がキャンセル集合未登録（`gen !== animGen` ガードで安全・リークなし）
- **任意-v3-3**：`handleUndo()` で `undo(gameState)` が `null` を返した際の防御順序（`js/main.js:1736-1743`）
- **任意-v3-4**：`README.md:5` の見出し `## 特徴（v2）` の更新（QA `Bug v3-1` 整合）
- **v2 継続残件**：`任意-v2-1, v2-2, v2-4, v2-5, v2-6, v2-7, v2-8`（`任意-v2-3` は v3 で解消済み）

## セキュリティ確認結果（v3 レビュー 2周目）

- 1周目からのコード変更は `js/main.js:1877-1879` の3行（内部状態コピーと既存 `renderAll()` 呼び出し）のみであり、1周目の全件 PASS 結果から退行なし。
  - シークレット露出チェック: **PASS**
  - 外部通信・外部素材・CDN なし: **PASS**
  - XSS 対策・コード衛生: **PASS**
  - 入力検証: **PASS**
  - 公開禁止情報・個人パス混入なし: **PASS**
  - 依存パッケージ脆弱性: **PASS**
  - ライセンス・出典表示の保持: **PASS**

## 設計・要件・事実一致チェック結果（v3 レビュー 2周目）

- [x] 変更差分が `js/main.js:1877-1879` の3行追加のみ（無断スコープ追加なし・不変ファイル無変更）
- [x] **必須-v3-1 解消確認済み**（`showStageSelectView()` での `viewState` 確定同期・`renderAll()`・誤出現アニメ抑止）
- [x] `node --check js/main.js` OK・QA 差分再確認 `node --test` `29 / 29 PASS`
- [x] `docs/brief.md` 改訂依頼 v3 の事実と一致・ローカルコミット停止（`ahead 10` / 未 push）・公開禁止情報混入なし
