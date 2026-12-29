# 設計書 — ねじはずし工房（v3）

> 工程2（設計改訂）の成果物。工程3（実装）・工程4（検証）・工程5（レビュー）の唯一の設計正本とする。
> **改訂履歴**：
> - v1（2026-12-27）：初回設計（物理演算なし・作業台ブルーグレー簡素 UI・AC-01〜AC-34）
> - v2（2026-12-29）：承認済み `docs/requirements.md`（v2）に基づく全面改訂（決定論的2D剛体物理モジュール `js/physics.js`、動的覆い判定、完全 Undo、広告ゲーム風・情報量多めのリッチ UI 刷新、物理対応3系統レイアウト＆インメモリ実測閾値、AC-01〜AC-42 完全展開、v1 残件 Bug 5 解消）
> - **v3（2026-12-29）**：承認済み `docs/requirements.md`（v3）に基づく UX 改善改訂（覆われたネジの半透明ゴースト表示廃止・DOM 非生成による完全非表示化、全面入力ロック廃止・`#layer-falling` 独立背景落下＋`animGen` トークン＆`flushPendingAnimation()` による演出中の次ネジ即タップ対応、AC-04/11/28/29/35/37/39/42 同期、`git push` 未承認によるローカルコミット停止）

## 前提

### 読込済み入力ファイル
作業開始前に列挙し全文を確認したファイル（すべて `/Volumes/RHSSD/02_開発/neji` 内）：
- `.agents/agents/architect.md`
- `.agents/skills/frontend-design/SKILL.md`
- `.agents/skills/multi-agent-development/SKILL.md`
- `docs/requirements.md`（v3 承認済み・449行）
- `docs/brief.md`（依頼ブリーフ正本・277行、末尾「改訂依頼 v3（2026-12-29）」272〜277行目）
- `docs/gate-log.md`（v1〜v2 全記録＋v3 ゲート1自動承認記録・734行）
- `docs/design.md`（v2 現行版・860行）
- 参照（読み取り専用・現行実装照合）：`index.html`（100〜170, 215〜260行 / 全351行）、`style.css`（650〜1317行 / 全1,317行）、`js/main.js`（1〜110, 290〜520, 680〜1611行 / 全1,611行）

### 確定済み前提（`docs/requirements.md` v3・`docs/brief.md` より）
- 正式タイトル：**「ねじはずし工房」**。既存ゲームの名称・見た目をコピーしないオリジナル作品。
- ユーザー明示指定（最優先）：
  1. **広告ゲーム風・情報量多めのリッチ UI**（v2 継続：枠・ボタン・箱・盤面が無駄にリッチなモバイル広告ゲーム風。実広告・課金・ガチャ等は導入しない）。
  2. **板の重力・物理挙動**（v2 継続：残り1本でそのネジを支点に回転・ぶら下がり、残り0本で SVG `+y`＝数学 `-y` 方向へ落下、下方の初期非重複プレートへの乗っかり・連鎖落下・盤面外消失）。
  3. **v3 UX 改善2点（`docs/brief.md:272-277`・ES-06 承認）**：
     - 落下・演出中の操作待ち解消（全面入力ロック廃止・落下離脱プレート下の露出ネジを即座にタップ可能にし、演出中の別ネジタップにも破綻なく即応答する）。
     - 覆われたネジの完全非表示化（半透明ゴースト表示を廃止し、プレートを外して露出するまで隠れたネジがわからないようにする）。
- **v3 不変範囲**：`js/physics.js`（943行）・`js/stages.js`（15,215行：既存40ステージ同梱データ）・`tools/generate-stages.mjs`（1,043行）のコア仕様・データは変更しない（ステージ再生成不要）。また `js/geometry.js`（782行）および `js/logic.js`（633行、防御的 `blocked` ガード含む）のコア仕様も維持する。
- **v3 ES-01 注意（`git push` 未承認）**：改訂依頼 v3 には `git push` の明示指示が含まれていない（v2 での承認は v2 完了時点で消化済み）。**v3 完了前判定通過後はローカルコミットのみで停止し、`git push` の可否をユーザーへ確認する**。
- 技術構成：vanilla HTML / CSS / JS（ES Modules）のみ。ビルド工程・フレームワーク・外部素材・CDN・外部フォント・外部音源・Canvas・**外部物理エンジンライブラリ**・実行時ランダム生成なし。
- 描画は SVG（インライン Lucide SVG 含む）、効果音は WebAudio 合成、データ保存は `localStorage` のみ（`try/catch` 保護＋メモリフォールバック）。外部 API・個人情報収集なし。
- 単一モジュール共用：幾何・動的覆い判定は **`js/geometry.js`**、2D剛体物理は **`js/physics.js`** に単一実装し、生成スクリプト・ゲーム本体・自動テストで共用する（二重実装禁止）。
- `js/physics.js`・`js/logic.js`・`js/geometry.js` は DOM / ブラウザ API 非依存とし、`node --test` で直接実行可能にする。
- 全40ステージ（5帯構成）、全ステージでネジ数は3の倍数・空き穴は5個・各板2〜6本・ネジ1本＝板1枚・初期板形状3種（角丸長方形・棒状・L字、初期回転は棒状のみ）。
- 削除対象ファイルはなし（ES-02）。

## 決めたこと

`docs/requirements.md:76-89` の設計委任14項目（特に v3 新規項目5：非ブロッキング演出・確定同期・覆われネジ非表示制御、および項目1からのゴースト削除）、ゲート1（v3）申し送り事項、および v2 までの確定済み不変仕様を、以下の通り客観的な数値・規則としてすべて確定した。

1. **新リッチカラーパレット HEX 値と WCAG コントラスト比（v2 維持・ゴースト項目廃止）**：`frontend-design` の「ブリーフの明示指定は常に優先」規定に基づき、AI 定番ルック（クリーム＋テラコッタ、黒＋蛍光1点）を避けたオリジナル「**ロイヤルコバルト工房・ゴールド真鍮リッチテーマ**」（名前付きベース6色＋3Dキャンディボタン・状態バッジ・板素材5色・色覚多様性配慮7色ネジ）を確定。`node -e` 実測で **全53ペア FAIL=0（通常文字／記号最低 `4.95:1`、UI・境界最低 `3.68:1`）**（1.2節）。v3 では半透明ゴースト表現を廃止する。
2. **リッチ UI 装飾要素と1画面無スクロール収まり（v2 維持）**：3D ベベル・艶グラデーション・ゴールド真鍮二重枠・コーナーリベット（`pointer-events: none`）・ステージリボン＆エンブレム・進捗バー・リアルタイム星予報ゲージ・コンボ／物理状態バッジ（`SWING`/`DROP`/`REST`/`FALL`/`COMBO`）・光沢ドームネジ＋空きネジ穴・支点ヒンジリング・パーティクル／ポップアップ演出を設計。`390×844` 実測予算 **`804px <= 844px`（余裕 `40px`）**、`viewBox="0 0 360 450"` 内側 `368×462px` で最小タップ領域 **`44.98px × 44.98px >= 44px`**（1.2節）。
3. **2D 剛体物理パラメータ（`js/physics.js`、v2 維持・v3 不変）**：固定タイムステップ `PHYSICS_DT = 1 / 60` 秒、重力加速度 `GRAVITY = 980` px/s²（SVG `+y` 方向＝画面下）、密度 `PLATE_DENSITY = 0.001`、振り子角減衰 `HANG_ANGULAR_DAMPING = 0.90`、並進減衰 `FREE_LINEAR_DAMPING_X = 0.992` / `FREE_LINEAR_DAMPING_Y = 0.994`、落下角減衰 `FREE_ANGULAR_DAMPING = 0.96`、速度クランプ `MAX_LINEAR_SPEED_X = 600`、`MAX_LINEAR_SPEED_Y = 900`、`MAX_HANG_OMEGA = 10` rad/s、`MAX_FREE_OMEGA = 8` rad/s、`MAX_PHYSICS_STEPS = 180`（最大3.0秒相当）、盤面外消失ライン `FALLEN_Y = BOARD_HEIGHT + FALLEN_MARGIN`（`450 + 40 = 490`）（3.1節）。
4. **衝突・乗っかり・滑り・連鎖落下の細則（v2 維持・v3 不変）**：初期配置（全板 `fixed`）で `depth > 0.5px` で重なっている板ペアは **`ignorePlateIds`** に登録し初期非衝突とする（織り重なり板の初手爆発防止）。凸多角形分解（`roundedRect` 12角形、`bar` 10頂点半円カプセル、`lShape` 非重複2矩形）＋面積重み付き重心・慣性モーメント＋SAT 衝突解決（反発 `RESTITUTION = 0.10`、摩擦 `FRICTION = 0.55`、支持判定 `normal.y < -0.35`、位置補正 `slop = 0.15, percent = 0.85`）。支えプレートが `fallen`/`free` または `fixed → hanging`（残り1本化）に遷移したら休眠解除して連鎖落下（3.3〜3.4節・4.2節）。
5. **非ブロッキング演出・確定同期・覆われネジ完全非表示（v3 改訂）**：
   - **Undo 時の静止状態保証（v2 維持）**：`logic.js` の Undo スナップショットには `settlePhysics` 完了後の静止状態（`fixed` / `hanging` / `resting` / `fallen`）のみを保存し、一時状態 `"free"` は残さない。
   - **覆われネジ完全非表示（v3 新規）**：`#layer-ghosts` および `.screw-ghost` を廃止（DOM 非存在）。`renderBoard()` で `isScrewCovered(screw, activePlates, viewState.platePoses) === true` のネジはノード生成自体をスキップし、`aria-label`・記号・色の事前漏洩をゼロにする。`false` 遷移時に初めて描画・操作可能化（内側 `.screw-visual` のみに短い出現アニメ `160ms`、`.screw-hit` は初フレームから即操作可）。`js/logic.js` の `blocked (covered)` ガードは防御的仕様・単体テスト互換のため維持。
   - **非ブロッキング落下（v3 新規）**：`#layer-plates` の直後に **`#layer-falling`（`pointer-events: none`）** を新設。`state === "fallen"` へ遷移した板は `#layer-plates` から即時除去して下層ネジを即露出・操作可能にしつつ、視覚専用クローンを `#layer-falling` に配置して独立自己完結 RAF＋安全タイマー（`finally` 相当の `finish()` 除去）で落下継続させる。飛翔ネジ・パーティクル・ポップアップも `#layer-fx` 内で独立自己完結並行再生する。
   - **`animGen` トークン＋`flushPendingAnimation()`（v3 新規）**：従来の全面入力ロック（`isAnimating`）を廃止。先行演出（箱完成・箱補充・連鎖移動・`hanging`/`resting` 再生）中に別の有効なネジがタップされた場合、`animGen` インクリメントで先行待機ループを即時打ち切り、`viewState` を最新 `gameState` へ同期確定（`#layer-falling` / `#layer-fx` は保持）して新タップを即時処理する。同一ネジ連打・`gameState.status !== "playing"` 確定後の追加入力はガードし、`Undo` / `やり直し` / `ステージ選択` は演出中から即時応答（`#layer-falling` / `#layer-fx` も全クリア）、`ヒント` は同期確定のうえ即時応答する（3.5〜3.6節・6.1〜6.2節・7.1〜7.2節）。
6. **物理対応レイアウト型3系統と分散方針**：`shelf_cascade`（棚受け・落下乗っかり型）・`pendulum_gate`（1本支点・ぶら下がり開閉型）・`bars_weave`（複合・棒織り重ね物理型）の3系統を定義し、各帯で `LAYOUTS[(acceptedIndex + bandId - 1) % 3]` で均等分散（全40面で 13 / 14 / 13 前後）（5.2節）。
7. **物理指標・難易度指標の採用閾値（インメモリ実測根拠付き）**：`node --input-type=module -e` で全5帯×3系統レイアウト、通し実行（`minDead=0`：`39/40`・8,500msガード停止）および B5 単独強化（`minDead=0.04`：`5/5`）を実測し、Band 1〜5 の採用閾値を確定（5.3〜5.4節）。
8. **素朴戦略シミュレーション実行パラメータ**：PRNG `mulberry32`、シード `stageSeed ^ 0x5A5A5A5A`、候補あたり **`N = 25` 回**（物理シミュレーション込みの生成性能最適化のため v1 の 50 回から最適化）、最大ステップ `screwCount + 2`、連鎖ガード `50` 回（5.1節）。
9. **星1〜3評価閾値・コンボ表示規則**：空き穴使用回数 `bufferUsedCount` 基準で **`0回 = 星3`、`1〜3回 = 星2`、`4回以上 = 星1`**（リアルタイム星予報ゲージ・クリアモーダルで `calcStars(bufferUsedCount)` を共用）。コンボカウントは「同一手または連続手で箱投入（`screwToBox` / `bufferToBox`）または `boxComplete` が継続した回数」を `comboCount` として表示し、空き穴行き（`screwToBuffer`）で `0` にリセットする（6.1〜6.2節）。
10. **色に対応する記号セットと保存仕様**：7色重複なしの単色 SVG 幾何記号（0:`●`, 1:`▲`, 2:`◆`, 3:`■`, 4:`★`, 5:`✚`, 6:`▼`）。記号切替状態 `showSymbols: boolean`（初期値 `false`）を `localStorage`（キー `neji_kobo_save_v1`）に `muted`・進行状況・自己ベストと併せて保存する（1.2節・7.4節）。
11. **SVG `viewBox` 寸法と幾何パラメータ**：`viewBox="0 0 360 450"`、`BOARD_MARGIN = 8`、`SCREW_VISUAL_RADIUS = 13`、`SCREW_HIT_RADIUS = 22`、`SCREW_MIN_DIST = 44`、`SCREW_EDGE_MARGIN = 18`、`MIN_VISIBLE_RATIO = 0.15`（`10×10` 格子）。`390×844` で `44.98px >= 44px`、PC `1280×720` で `61.40px`、PC `1280×800` で `69.23px`（1.2節・4.1節）。
12. **色偏り上限・生成スクリプト CLI 仕様**：総組数 `G = totalScrews / 3`、色数 `C` に対し各色の組数は `floor(G / C)` または `ceil(G / C)`（**組数差 `<= 1`、本数差 `<= 3`**）。CLI：`node tools/generate-stages.mjs [--seed <uint32>] [--out <path>] [--trials <int>] [--band <1-5|all>] [--limit <int>]`（デフォルト：`--seed 20261229 --out js/stages.js --trials 25 --band all`）。`GENERATOR_META` には時刻・`elapsedMs` を含めずバイト完全一致再現性を保証（5.6節）。
13. **補助モジュール分割・ヒントタイブレーク・自己ベスト更新・ステージ40挙動**：`js/` 構成は要件どおり基本5ファイル（`geometry.js`, `physics.js`, `logic.js`, `stages.js`, `main.js`）で過度な分割をしない。ヒント優先1（箱入り）＝「その1本で板が `free` 落下する（残り1本）」→「その1本で板が `hanging` 化する（残り2本）」→残りネジ最少→`screw.id` 昇順。優先2（空き穴行き）＝残りネジ最少→`plate.z` 降順→`plate.id` 昇順→`screw.id` 昇順。初期解放 `unlockedMax = 1`、クリア時 `unlockedMax = Math.max(unlockedMax, Math.min(40, k + 1))`、`bestMoves = Math.min`、`bestStars = Math.max`。ステージ40クリア時の「次のステージ」ボタンは `disabled` かつ `aria-disabled="true"`、ラベル「全ステージ完了」（6.3節・7.5節）。
14. **WebAudio 効果音レシピと振動パターン**：外部音源ゼロ、合成8種（ネジ回転・箱入り・箱完成・板ぶら下がり・板衝突/乗っかり・板落下消失・ブロック拒否・クリア）＋コンボ音程シフト（半音上昇）と `navigator.vibrate` 短時間パターンを確定（7.3節）。
15. **v1 設計残件（Bug 5 等）の解消**：
    - **Bug 5（`arrow-right` 矛盾）解消**：「本文・通常操作ボタン末尾への無意識な `→` 付与はしないが、クリアモーダルの『次のステージ』ボタンのみ進行方向を示す Lucide `arrow-right` アイコン（`aria-hidden="true"`）を意図的に配置する」に統一。
    - **任意-1（SVG ARIA）解消**：`<svg id="board-svg">` のロールを `role="img"` から **`role="group"`**（`aria-label="パズル盤面"`）に変更し、子の `role="button"`（各ネジ）との ARIA 互換性を確保。
    - **`.plate-path { pointer-events: none; }` 必須化**：板・ベベル・空き穴・ヒンジリング等の装飾要素すべてに `pointer-events: none;` を付与し、回転・重なり後の板パスによるネジタップ遮蔽を完全に防止。

## 決めていないこと（未決事項）

### 工程2→工程3の進行を止める解消必須の未決事項（ES-05）
- **なし（0件）**。要件書（v3）の設計委任14項目・ゲート1（v3）申し送り事項・v2 までの確定済み不変仕様はすべて本書で客観値・規則として確定済み。

### 完了前判定通過後に確認・停止する運用事項（ES-01・工程2→3は非ブロック）
- **`git push` 未承認・ローカルコミット停止**：改訂依頼 v3（`docs/brief.md:272-277`）には `git push` の明示指示が含まれていない（v2 での承認は v2 完了時点で消化済み）。v3 実装・QA・レビュー・完了前判定の自動承認を通過した後は**ローカルコミットのみで停止**し、`git push` の可否をユーザーへ確認する。新規リポジトリ作成・履歴改変・GitHub Pages 設定変更等の他不可逆操作も対象外。

---

## 概要

「ねじはずし工房」v3 は、v2 で確立したビルド不要の vanilla HTML / CSS / ES Modules 構成・決定論的2D剛体物理エンジン `js/physics.js`・物理込み検証済み40ステージデータ `js/stages.js`・ロイヤルコバルト×ゴールド真鍮リッチ UI をそのまま維持しつつ、①**覆われたネジの半透明ゴースト表示廃止（DOM 非存在・事前漏洩ゼロ）**、②**全面入力ロック廃止（`#layer-falling` 背景落下分離＋`animGen` トークン＆`flushPendingAnimation()` による演出中の次ネジ即タップ対応）** の2点を最小変更で実現する UX 改善設計である。

---

## 1. 画面構成・デザインシステム（`frontend-design` 2パス方式）

### 1.1 題材の特定
- **対象（題材）**：モバイル広告ゲームのように派手で情報量が多く、手応えのある木・金属プレートを重力でぶら下げ・落として分解するオリジナルパズルゲーム「ねじはずし工房」。
- **読者（利用者）**：スマホ縦画面（`390×844` 最優先）および PC ブラウザで、ログイン・インストール不要で爽快な物理挙動と派手な手触りを楽しみたい一般プレイヤー（色覚多様性のある利用者・動きや音を抑えたい利用者を含む）。
- **画面の主な役割**：
  1. **プレイ画面（主役）**：1画面無スクロールで「ステージリボン・数値HUD・進捗バー・リアルタイム星予報ゲージ・コンボ/物理状態バッジ」「ゴールド枠の収集箱2個＋予告3個」「リベット付き金属二重枠の物理 SVG 盤面」「空き穴5個」「3Dキャンディ操作ボタン」を一目で操作させる。
  2. **ステージ選択画面**：全40ステージをリッチなエンブレムタイルで一覧し、クリア済み／解放済み／未解放・自己ベスト（最少手数・星）を表示する。
  3. **モーダル（クリア／詰み）**：金枠・リボン・光沢星評価で結果を盛り上げ、次の1手へ迷わず遷移させる。

### 1.2 パス1：設計計画

#### Color（ロイヤルコバルト×ゴールド真鍮・名前付きベース6色＋装飾・7色ネジ）
`frontend-design` の規定（「ブリーフの明示指定は常に優先される」）に従い、v1 の静かな作業台グレーから、**高彩度・高コントラストなモバイル広告ゲーム風ロイヤルコバルト＆ゴールド真鍮パレット**へ全面刷新する（AI 定番ルックのクリーム＋テラコッタ、黒＋蛍光1点は不使用）。

##### ベースパレット（6色・名前付きトークン）
| トークン名（CSS変数） | 名称 | HEX | 用途 |
|---|---|---|---|
| `--color-cobalt-deep` | ロイヤルコバルト濃 | `#102B5E` | ページ外側背景グラデーション暗側、情報バー地、スロット影地 |
| `--color-cobalt-mid` | サファイアコバルト | `#1B4794` | ページ背景グラデーション明側、ヘッダー／パネル背景 |
| `--color-board-navy` | 盤面ディープネイビー | `#16365A` | SVG 盤面背景（格子線入り作業マット、板が強く映える地） |
| `--color-ivory` | 艶アイボリー | `#FFF8E7` | 箱トレー内側、ステージ選択カード面、モーダル本文面 |
| `--color-brass-gold` | 輝く真鍮ゴールド | `#FFD24C` | 二重枠ハイライト、星予報塗り、リボン縁、支点ヒンジリング、主要見出し強調 |
| `--color-iron-ink` | ディープインク | `#162033` | アイボリー・ゴールド上の主文字、暗い板縁、暗い空きネジ穴 |

##### リッチ装飾・3Dボタン・状態・板素材トークン
| トークン名 | HEX | 用途 |
|---|---|---|
| `--color-gold-rim` | `#E0A82E` | 二重枠ミッドトーン、コーナーリベットベース |
| `--color-brass-deep` | `#7A4A00` | アイボリー面上の強調テキスト・真鍮枠シャドウ |
| `--color-steel-muted` | `#354B6B` | アイボリー面上の補助ラベル |
| `--color-ice-text` | `#DCEBFF` | コバルト背景上の補助テキスト・数値ラベル |
| `--color-ruby-ribbon` | `#C61F32` | ステージ番号リボン背景（文字 `#FFFFFF`） |
| `--color-candy-green` | `#0E7C3A` | プライマリ3Dボタン（次へ／開始）、下影 `#074D23` |
| `--color-candy-blue` | `#1258C4` | Undo 3Dボタン（戻す）、下影 `#0A357A` |
| `--color-candy-amber` | `#FFBE24` | ヒント 3Dボタン（文字 `#162033`）、下影 `#A36A00` |
| `--color-candy-red` | `#B8252F` | やり直し 3Dボタン、下影 `#751218` |
| `--color-progress-cyan` | `#22D3EE` | 進捗バー塗り（ラベル文字 `#162033`） |
| `--color-badge-swing` | `#0E5EB8` | 物理状態バッジ `SWING`（文字 `#FFFFFF`） |
| `--color-badge-drop` | `#FFBE24` | 物理状態バッジ `DROP`（文字 `#162033`） |
| `--color-badge-rest` | `#0D6E52` | 物理状態バッジ `REST`（文字 `#FFFFFF`） |
| `--color-badge-fall` | `#B32028` | 物理状態バッジ `FALL` / 詰み（文字 `#FFFFFF`） |
| `--color-badge-combo` | `#7E22A3` | コンボバッジ `COMBO ×N`（文字 `#FFFFFF`） |
| `--plate-light-wood` | `#D4A974` | 板素材：ブナ／ヒノキ（木目 SVG `<pattern>`） |
| `--plate-mid-wood` | `#B27E4C` | 板素材：ケヤキ／オーク（木目 SVG `<pattern>`） |
| `--plate-dark-wood` | `#6E4B2E` | 板素材：ウォルナット（暗板。外縁 `#FFE29E` 必須） |
| `--plate-metal` | `#9DB0BD` | 板素材：ブラッシュアルミ（ヘアライン `<pattern>`） |
| `--plate-slate` | `#5A6E7D` | 板素材：スレート鋼（ヘアライン `<pattern>`。外縁 `#FFE29E` 必須） |
| `--plate-rim-light` | `#FFE29E` | 全板共通の外側ベベルハイライト（`boardNavy` 上で `9.73:1` 分離） |

##### 色覚多様性配慮 7色ネジ・箱パレット＋記号セット（SVG単色プリミティブ描画）
| 色ID | 識別名 | 日本語名 | 塗り (`fill`) | 記号・文字色 (`fg`) | 濃い縁取り (`rim`) | 記号（単色 SVG） |
|---|---|---|---|---|---|---|
| `0` | `red` | 朱赤 | `#D62B2B` | `#FFFFFF` | `#731212` | `●`（塗り円） |
| `1` | `blue` | 藍青 | `#0066CC` | `#FFFFFF` | `#003875` | `▲`（上三角） |
| `2` | `amber` | 山吹 | `#F5B400` | `#162033` | `#6E4A00` | `◆`（ひし形） |
| `3` | `teal` | 青磁 | `#007A5E` | `#FFFFFF` | `#004636` | `■`（正方形） |
| `4` | `violet` | 菫 | `#7B3FA3` | `#FFFFFF` | `#451F61` | `★`（五芒星） |
| `5` | `pink` | 紅梅 | `#C42B75` | `#FFFFFF` | `#6E1340` | `✚`（太十字） |
| `6` | `slate` | 鉄灰 | `#34495E` | `#FFFFFF` | `#162033` | `▼`（下三角） |

> 7色ドームネジ表現：各ネジ頭は放射グラデーション（ハイライト→ベース色→縁暗色）＋左上白楕円スペキュラ光沢＋十字/マイナスの薄い溝線（記号 OFF 時のみ薄表示）＋濃い `rim` 縁取りで「ツヤツヤの立体ネジ」を純 SVG で実現する。記号 ON 時は溝線を非表示にして単色記号を中央に高コントラスト描画する。

##### WCAG コントラスト比算出表（`node --input-type=module -e` 実測値・全53ペア FAIL=0）
| ペア（前景 vs 背景） | HEX ペア | 実測コントラスト比 | 基準 | 判定 |
|---|---|---:|---|---|
| `ironInk` on `ivory` | `#162033` vs `#FFF8E7` | **15.39:1** | >= 4.5:1 | PASS |
| `steelMuted` on `ivory` | `#354B6B` vs `#FFF8E7` | **8.37:1** | >= 4.5:1 | PASS |
| `brassDeep` on `ivory` | `#7A4A00` vs `#FFF8E7` | **7.07:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `cobaltDeep` | `#FFFFFF` vs `#102B5E` | **13.73:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `cobaltMid` | `#FFFFFF` vs `#1B4794` | **8.84:1** | >= 4.5:1 | PASS |
| `iceText` on `cobaltDeep` | `#DCEBFF` vs `#102B5E` | **11.36:1** | >= 4.5:1 | PASS |
| `iceText` on `cobaltMid` | `#DCEBFF` vs `#1B4794` | **7.31:1** | >= 4.5:1 | PASS |
| `brassGold` on `cobaltDeep` | `#FFD24C` vs `#102B5E` | **9.53:1** | >= 4.5:1 | PASS |
| `brassGold` on `cobaltMid` | `#FFD24C` vs `#1B4794` | **6.14:1** | >= 4.5:1 | PASS |
| `ironInk` on `brassGold` | `#162033` vs `#FFD24C` | **11.31:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `rubyRibbon` | `#FFFFFF` vs `#C61F32` | **5.76:1** | >= 4.5:1 | PASS |
| `brassGold` on `boardNavy` | `#FFD24C` vs `#16365A` | **8.53:1** | >= 3.0:1 (UI/境界) | PASS |
| `goldRim` on `boardNavy` | `#E0A82E` vs `#16365A` | **5.74:1** | >= 3.0:1 (UI/境界) | PASS |
| `goldRim` on `cobaltMid` | `#E0A82E` vs `#1B4794` | **4.13:1** | >= 3.0:1 (UI/境界) | PASS |
| `goldRim` on `cobaltDeep` | `#E0A82E` vs `#102B5E` | **6.42:1** | >= 3.0:1 (UI/境界) | PASS |
| `#FFFFFF` on `candyGreen` | `#FFFFFF` vs `#0E7C3A` | **5.30:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `candyBlue` | `#FFFFFF` vs `#1258C4` | **6.52:1** | >= 4.5:1 | PASS |
| `ironInk` on `candyAmber` | `#162033` vs `#FFBE24` | **9.81:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `candyRed` | `#FFFFFF` vs `#B8252F` | **6.28:1** | >= 4.5:1 | PASS |
| `ironInk` on `progressCyan` | `#162033` vs `#22D3EE` | **9.02:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `badgeSwing` | `#FFFFFF` vs `#0E5EB8` | **6.34:1** | >= 4.5:1 | PASS |
| `ironInk` on `badgeDrop` | `#162033` vs `#FFBE24` | **9.81:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `badgeRest` | `#FFFFFF` vs `#0D6E52` | **6.23:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `badgeFall` | `#FFFFFF` vs `#B32028` | **6.66:1** | >= 4.5:1 | PASS |
| `#FFFFFF` on `badgeCombo` | `#FFFFFF` vs `#7E22A3` | **7.94:1** | >= 4.5:1 | PASS |
| `screw0 red` 記号 | `#FFFFFF` vs `#D62B2B` | **4.95:1** | >= 4.5:1 | PASS |
| `screw1 blue` 記号 | `#FFFFFF` vs `#0066CC` | **5.57:1** | >= 4.5:1 | PASS |
| `screw2 amber` 記号 | `#162033` vs `#F5B400` | **8.86:1** | >= 4.5:1 | PASS |
| `screw3 teal` 記号 | `#FFFFFF` vs `#007A5E` | **5.32:1** | >= 4.5:1 | PASS |
| `screw4 violet` 記号 | `#FFFFFF` vs `#7B3FA3` | **6.81:1** | >= 4.5:1 | PASS |
| `screw5 pink` 記号 | `#FFFFFF` vs `#C42B75` | **5.32:1** | >= 4.5:1 | PASS |
| `screw6 slate` 記号 | `#FFFFFF` vs `#34495E` | **9.29:1** | >= 4.5:1 | PASS |
| `rim0` vs `lightWood` | `#731212` vs `#D4A974` | **5.33:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim1` vs `lightWood` | `#003875` vs `#D4A974` | **5.34:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim2` vs `lightWood` | `#6E4A00` vs `#D4A974` | **3.68:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim3` vs `lightWood` | `#004636` vs `#D4A974` | **5.04:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim4` vs `lightWood` | `#451F61` vs `#D4A974` | **6.00:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim5` vs `lightWood` | `#6E1340` vs `#D4A974` | **5.31:1** | >= 3.0:1 (UI/境界) | PASS |
| `rim6` vs `lightWood` | `#162033` vs `#D4A974` | **7.55:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimLight` vs `boardNavy` | `#FFE29E` vs `#16365A` | **9.73:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimLight` vs `darkWood` | `#FFE29E` vs `#6E4B2E` | **6.14:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimLight` vs `slate` | `#FFE29E` vs `#5A6E7D` | **4.20:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimDark` vs `lightWood` | `#162033` vs `#D4A974` | **7.55:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimDark` vs `midWood` | `#162033` vs `#B27E4C` | **4.64:1** | >= 3.0:1 (UI/境界) | PASS |
| `plateRimDark` vs `metal` | `#162033` vs `#9DB0BD` | **7.28:1** | >= 3.0:1 (UI/境界) | PASS |
| `screwHoleDark` vs `lightWood` | `#162033` vs `#D4A974` | **7.55:1** | >= 3.0:1 (UI/境界) | PASS |
| `screwHoleDark` vs `midWood` | `#162033` vs `#B27E4C` | **4.64:1** | >= 3.0:1 (UI/境界) | PASS |
| `screwHoleDark` vs `metal` | `#162033` vs `#9DB0BD` | **7.28:1** | >= 3.0:1 (UI/境界) | PASS |
| `screwHoleRim` vs `darkWood` | `#FFE29E` vs `#6E4B2E` | **6.14:1** | >= 3.0:1 (UI/境界) | PASS |
| `screwHoleRim` vs `slate` | `#FFE29E` vs `#5A6E7D` | **4.20:1** | >= 3.0:1 (UI/境界) | PASS |
| `hingeRing` vs `boardNavy` | `#FFD24C` vs `#16365A` | **8.53:1** | >= 3.0:1 (UI/境界) | PASS |
| `hingeRing` vs `darkWood` | `#FFD24C` vs `#6E4B2E` | **5.38:1** | >= 3.0:1 (UI/境界) | PASS |
| `hingeRing` vs `slate` | `#FFD24C` vs `#5A6E7D` | **3.68:1** | >= 3.0:1 (UI/境界) | PASS |

- 集計：**全53ペア / 不合格 0件**
- 通常文字／記号の最低コントラスト比：**`4.95:1`**（`>= 4.5:1`）
- UI要素・境界・縁・穴の最低コントラスト比：**`3.68:1`**（`>= 3.0:1`）
- すべての板に外側真鍮ベベル縁 `#FFE29E`（vs `boardNavy` = **`9.73:1`**）を付与するため、暗い板（`darkWood`, `slate`）も背景と鮮明に分離される。

#### Type（書体・階梯・強調表現）
- **書体**：外部フォント・CDN 不使用。1書体ファミリー（太めゴシック系システムフォント）：
  `"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic UI", "BIZ UDPGothic", "Noto Sans JP", system-ui, -apple-system, sans-serif`
- **数値**：`font-variant-numeric: tabular-nums;` をステージ番号・残り本数・手数・進捗・自己ベスト・コンボに適用。
- **サイズ階梯**：
  - モーダル見出し / タイトルバナー：`20px` / `line-height: 1.2` / `font-weight: 900`（軽いテキスト影 `0 2px 0 rgba(16,43,94,.45)`）
  - ステージリボン・主要数値バッジ：`14px〜15px` / `line-height: 1.1` / `font-weight: 800`
  - 3D キャンディボタン：`13px〜14px` / `line-height: 1.1` / `font-weight: 800`
  - 情報ゲージ／補助ラベル：`10px〜11px` / `line-height: 1.15` / `font-weight: 700`
- **ライティング規律**：日本語ラベルを基本とし、物理状態バッジのみモバイルゲーム風の短い英字ラベル（`SWING` / `DROP` / `REST` / `FALL`）＋日本語 `aria-label`（例：「ぶら下がり」「落下」「乗っかり」「消失」）を併記する。通常ボタン末尾への無意識な `→` 付与はしない（例外としてクリアモーダル「次のステージ」ボタンのみ進行方向を示す Lucide `arrow-right` アイコンを意図的に配置）。

#### Layout（1文コンセプト・ASCII ワイヤーフレーム・`390×844` 無スクロール予算）
- **1文コンセプト**：「ロイヤルコバルトの艶やかな盤面に、ゴールド真鍮の二重枠とコーナーリベット、リボン・進捗バー・星予報ゲージ・状態バッジを所狭しと配し、3Dキャンディボタンで豪快にネジと重力プレートを操るリッチ工房ビュー。」
- **揃え方針**：ヘッダーは両端＋中央リボン配置、テレメトリ帯（進捗・星予報・バッジ）は横3分割整列、箱トレーは左2箱＋右予告3個、盤面と空き穴は中央揃え、操作バーは3等分フル幅。
- **角丸・影・ベベル階層**：
  - 外枠二重ボーダー（合計 `5px`）：`border: 3px solid #FFD24C; box-shadow: inset 0 0 0 2px #7A4A00, 0 4px 0 #0B1D3F, 0 8px 16px rgba(7,16,38,.45);`
  - コーナーリベット：擬似要素／SVG 円（直径 `6〜8px`、放射グラデーション金、`pointer-events: none`）
  - 3D キャンディボタン：上面光沢 `linear-gradient(180deg, rgba(255,255,255,.32) 0%, transparent 48%)` ＋下厚影 `box-shadow: 0 4px 0 <下影色>, 0 6px 10px rgba(7,16,38,.38);`、`:active` で `transform: translateY(3px); box-shadow: 0 1px 0 <下影色>;`
  - ヒント・モーダル：高エレベーション `0 16px 36px rgba(6,15,34,.55)`＋金二重枠＋上部リボン見出し。

##### スマホ縦画面（`390×844`）ワイヤーフレーム（1カラム・無スクロール・情報量リッチ）
```text
┌────────────────────────────────────────┐  0px  (pad-top: 6px)
│ [<] [◆リボン S01◆] 残12 手0 ★12 [記][音]│  46px  (header: 3Dアイコン+リボン+HUD)
├────────────────────────────────────────┤  +6px gap
│ [進捗 ████░░ 4/12] [★予報 ★★★] [SWING] │  34px  (telemetry-strip: ゲージ+バッジ)
├────────────────────────────────────────┤  +6px gap
│ ╔[箱1:●1/3]═[箱2:▲0/3]═次:[◆][■][★]══╗ │  76px  (box-area: 金二重枠トレー)
├────────────────────────────────────────┤  +6px gap
│ ╔◉══════════════════════════════════◉╗ │
│ ║  木・金属の板＋光沢ドームネジ       ║ │
│ ║  支点ヒンジリング・空きネジ穴       ║ │ 472px  (board-area: リベット二重枠5px)
│ ║  露出ネジ・背景落下・パーティクル   ║ │        (SVG viewBox 360x450)
│ ╚◉══════════════════════════════════◉╝ │
├────────────────────────────────────────┤  +6px gap
│ [  理由メッセージ / コンボ / ヒント  ] │  22px  (toast-slot: 固定高ガタつき防止)
├────────────────────────────────────────┤  +6px gap
│   (○)   (○)   (○)   (○)   (○)          │  54px  (buffer-area: 金属くぼみ穴5個)
├────────────────────────────────────────┤  +6px gap
│ [青: 戻す]   [金: ヒント]   [赤: やり直]│  48px  (action-bar: 3Dキャンディボタン)
└────────────────────────────────────────┘  +10px (pad-bottom: max(10px, safe-area))
```

**高さ配分・タップ領域の厳密検算（`node -e` 実測確認済み）**：
- `padding-top`: `6px`（`max(6px, env(safe-area-inset-top))`）
- `header`: `46px`（`margin/padding` 詰め・HUD 数値ピルに適切な `gap: 4px` で Bug 4 解消）
- `telemetry-strip`: `34px`（進捗バー＋星予報ゲージ＋コンボ/物理状態バッジ）
- `box-area`: `76px`（箱2個＋予告3個）
- `board-area`: `472px`（上下各 `5px` のゴールド真鍮二重枠含む → 内側高 **`462px`**）
- `toast-slot`: `22px`（固定高さ）
- `buffer-area`: `54px`
- `action-bar`: `48px`（各ボタン `min-height: 44px` 以上）
- `gap`（6箇所 × `6px`）: `36px`
- `padding-bottom`: `10px`（`max(10px, env(safe-area-inset-bottom))`）
- **合計**：`6 + 46 + 6 + 34 + 6 + 76 + 6 + 472 + 6 + 22 + 6 + 54 + 6 + 48 + 10 = 804px <= 844px`（余裕 **`40px`**）
- **盤面実描画・タップ領域計算（`390×844` 主保証基準）**：
  - 外側左右パディング：`6px × 2 = 12px`、盤面二重枠：`5px × 2 = 10px` → SVG 内側幅 **`368px`**、内側高 **`462px`**
  - `scale = Math.min(368 / 360, 462 / 450) = Math.min(1.0222, 1.0267) = 1.0222 px / SVG単位`
  - **ネジのタップ領域実描画サイズ**：`44 × 1.0222 = 44.98px × 44.98px >= 44px` ✅
- **小型端末・参考 `360×740`**：`@media (max-width: 389px)` にて左右パディング・枠線を `0px`、ヘッダー等を詰め、`overflow: hidden` ＋ `board-area { flex: 1 1 0; min-height: 0; }` で無スクロール維持（内側 `360×440px`、`scale = 0.9778`、ヒット円 `43.02px`。主保証は **`390×844` 以上**と明記）。
- **補助 CSS**：`height: 100svh; height: 100dvh; overflow: hidden;`。

##### PC 幅（`1280×800` / `1280×720`）ワイヤーフレーム（2カラム・無スクロール）
`min-width: 900px` で左情報・操作カラム（`360px`）＋右大盤面（`flex: 1`、最大幅 `1180px` 中央揃え）：
```text
┌──────────────────────────────────────────────────────────────────────┐
│ [ねじはずし工房] [◆リボン S01◆] 残12 手0 ベスト:12 ★3  [記][音][一覧] │ 56px
├────────────────────────────┬─────────────────────────────────────────┤
│ [進捗 ████░░░░ 4/12]       │  ╔◉══════════════════════════════════◉╗ │
│ [★予報 ★★★] [SWING][×2]   │  ║                                   ║ │
│                            │  ║        SVG 盤面 (360×450)         ║ │ 628〜
│ ╔いま集めている箱════════╗ │  ║        (1280×720: 61.40px/hit)    ║ │ 708px
│ ║ [箱1:●1/3]  [箱2:▲0/3] ║ │  ║        (1280×800: 69.23px/hit)    ║ │
│ ║ つぎの箱: [◆][■][★]    ║ │  ║                                   ║ │
│ ╚════════════════════════╝ │  ╚◉══════════════════════════════════◉╝ │
│                            │                                         │
│ ╔空き穴 (5)══════════════╗ │                                         │
│ ║  (○) (○) (○) (○) (○)   ║ │                                         │
│ ╚════════════════════════╝ │                                         │
│ [ 理由 / ヒント / ポップ ] │                                         │
│ [青:戻す][金:ヒント][赤:直]│                                         │
└────────────────────────────┴─────────────────────────────────────────┘
```
- **PC `1280×720`**：内側 `860×628px` → `scale = 1.3956` → **`61.40px × 61.40px`**
- **PC `1280×800`**：内側 `860×708px` → `scale = 1.5733` → **`69.23px × 69.23px`**

#### Icon（Lucide インライン SVG 一覧・絵文字禁止）
すべて `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2.2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `aria-hidden="true"`（ボタン側に `aria-label`）：
| 用途 | Lucide アイコン名 |
|---|---|
| ステージ選択／一覧戻る | `layout-grid` / `chevron-left` |
| 1手戻す（Undo） | `undo-2` |
| 最初からやり直す | `rotate-ccw` |
| ヒント | `lightbulb` |
| 音声 ON / ミュート OFF | `volume-2` / `volume-x` |
| 記号表示切替 | `shapes` |
| 未解放ステージロック | `lock` |
| 星評価・星予報（獲得／未獲得） | `star`（獲得時は `fill="currentColor"`） |
| 次のステージ（クリアモーダル限定） | `arrow-right` |

> ※v1 Bug 5 解消：本文・通常操作ボタンには `arrow-right` を付けず、クリアモーダルの「次のステージ」ボタンのみ進行方向の明示として `arrow-right`（`aria-hidden="true"`）を意図的に配置する。

#### Principles（固有指針）
1. **情報量と物理の手応えの連動**：ネジを1本外した瞬間に、進捗バー・リアルタイム星予報・コンボ倍率・物理状態バッジ（`SWING`/`DROP`/`REST`/`FALL`）・パーティクル＆フローティングポップアップが同期して反応し、「広告ゲームっぽい爽快な情報密度」を演出する。
2. **ヒット遮蔽ゼロのレイヤー規律**：`.plate-path, .plate-bevel, .screw-hole, .hinge-ring, .board-rivet, .falling-layer, .fx-layer { pointer-events: none; }` を徹底し、物理回転・重なり後の板パスおよび背景落下中プレートが露出ネジのタップ円（`r=22`）を絶対に遮蔽しないようにする。
3. **露出ネジ・覆われネジ完全非表示・空き穴・支点ヒンジの視覚区別**：
   - 外せる（露出している）ネジ：光沢ドーム＋濃い `rim` 縁（記号 ON 時は中央に単色 SVG 記号）。
   - 支点ネジ（`hanging` 中の最後の1本）：周囲に**ゴールドの支点ヒンジリング**（二重円＋4方向ビス印、`pointer-events: none`）を表示。
   - 外した後の板の穴：板ポーズ（`tx, ty, angle`）に追従する**空きネジ穴**（明板は `#162033` 暗穴、暗板は `#FFE29E` 縁付き穴）。
   - 覆われたネジ（`isScrewCovered === true`）：**DOM 上に一切描画しない（完全非表示、`#layer-ghosts` / `.screw-ghost` 廃止）**。`aria-label`・記号・色の事前漏洩をゼロとし、上の板が回転・移動・落下して `isScrewCovered === false` に遷移した時点で初めて描画・操作可能にする。※視覚円 `r=13` が隣接上板端にわずかに掛かる場合（Bug v2-5）も、中心が外せる側なら `.plate-path { pointer-events: none; }` によりタップ判定は 100% 機能する。

### 1.3 ブリーフ照合（v1→v2→v3 改訂点：「何を変え、なぜ変えたか」）
| 従来設計 | 改訂後の変更内容 | 変えた理由（ブリーフ根拠） |
|---|---|---|
| v1: 作業台ブルーグレー `#DCE4E6`・フラットな白トレー・薄い枠 | v2: **ロイヤルコバルト `#102B5E/#1B4794`・ゴールド真鍮二重枠・コーナーリベット・艶アイボリー `#FFF8E7`** へ刷新 | 改訂依頼 v2 の「もっと情報量を増やす・広告ゲーム風で枠やボタンが無駄にリッチ」指定を最優先反映するため（`frontend-design` ブリーフ優先規定） |
| v1: 平板な単色操作ボタン | v2: **高彩度 3D キャンディボタン（光沢ハイライト＋下厚立体影＋押し込みアニメ）** へ刷新 | 押したくなるアーケード／広告ゲーム風の手触りと豪華さを CSS のみで実現するため |
| v1: ヘッダーはステージ番号・残・手・ベストのみ | v2: **ステージリボン＋進捗バー＋リアルタイム星予報ゲージ＋コンボ／物理状態バッジ＋パーティクル／ポップアップ** を追加 | 「情報量が多くて賑やかな画面」をゲーム理解に直結する情報（クリア進捗・星獲得見込み・物理状態）で満たすため |
| v1: 単一決定的な板落下のみ | v2: **`js/physics.js` による1本支点ぶら下がり・支点ヒンジリング・空きネジ穴追従・0本落下・他板乗っかり・連鎖落下** を導入 | 改訂依頼 v2 の物理挙動指定を満たし、見た目だけでなく遊び心地も物理パズルへ進化させるため |
| v1: ステージ選択は単純なボタン格子 | v2: **ゴールド縁・王冠／星スロット・帯別カラーエンブレム** のリッチタイルへ刷新 | 画面全体の一貫性を保ち、達成感を高めるため |
| v1: クリアモーダル `arrow-right` 記述矛盾（Bug 5） | v2: クリアモーダル「次のステージ」限定で `arrow-right` 採用と明文化 | v1 の設計書自己矛盾を完全に解消するため |
| v2: 覆われたネジを `#layer-ghosts` に半透明表示（`.screw-ghost`） | **v3: `#layer-ghosts` / `.screw-ghost` を廃止し、`isScrewCovered === true` のネジを DOM 非生成（完全非表示）** | 改訂依頼 v3（`docs/brief.md:277`）「プレートをとらないと、隠れたネジがわからないようにして欲しい」を忠実に実現し、色・記号・`aria-label` の事前漏洩をゼロにするため |
| v2: `isAnimating = true` による全面入力ロック | **v3: `#layer-falling` 背景落下分離＋`animGen` トークン＋`flushPendingAnimation()` で非ブロッキング・次ネジ即タップ対応** | 改訂依頼 v3（`docs/brief.md:276`）「プレートが落ちきるまで待たないと、次のネジを外せない点を修正」を実現し、連打・確定後整合性も同時に担保するため |

### 1.4 Reduced Motion 規律
`style.css` 末尾に以下を必須配置し、クラスセレクタの詳細度に負けないよう `!important` を付与する。
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
JS 側でも `window.matchMedia('(prefers-reduced-motion: reduce)').matches` を判定し、パーティクル・ポップアップ・`#layer-falling` 落下クローン・新規露出出現アニメをスキップ、物理フレーム列再生は最終フレームを即反映（`20ms` 以下）して状態遷移・即時操作応答を破綻させない。

---

## 2. ファイル構成・モジュール境界

### 新規作成ファイル一覧（v3）
- なし（v2 で `js/physics.js`・`tests/physics.test.mjs` を新設済み。v3 は既存ファイルの最小変更のみで完結する）。

### 変更ファイル一覧（v3）
| ファイルパス | 変更内容 |
|---|---|
| `index.html` | `<g id="layer-ghosts"></g>` を**削除**し、`<g id="layer-plates"></g>` の直後・`<g id="layer-hinges"></g>` の直前に `<g id="layer-falling" class="falling-layer" pointer-events="none"></g>` を追加 |
| `style.css` | `.screw-ghost` / `.screw-ghost .screw-ring` を削除。`.falling-layer`（`pointer-events: none;`）を `.screw-hole, .hinge-ring, .fx-layer` に追加。任意で新規露出ネジ用 `@keyframes screw-reveal`（`160ms`）と `.screw-node.is-revealed .screw-visual` を追加（`prefers-reduced-motion: reduce` の `!important` で即停止） |
| `js/main.js` | ①`dom.layerGhosts` 削除・`dom.layerFalling` 追加、②`renderBoard()` で `isScrewCovered === true` ネジのノード生成スキップ（完全非表示、`createScrewNode` / `createScrewVisual` から `covered` 分岐削除）、新規露出ネジの視覚出現クラス付与、③`#layer-falling` 独立落下クローンアニメ（`spawnFallingPlateAnim`＋`activeFallingCleanups`）、④`#layer-fx` 飛翔ネジ・パーティクル・ポップアップの独立自己完結化（`activeFxCleanups`）、⑤`isAnimating` 全面入力ロック廃止→`animGen` トークン＋`flushPendingAnimation()`＋`cancelAllAnimationsAndFx()` 導入、⑥同一ネジ連打・`gameState.status !== "playing"` ガード、⑦`Undo` / `やり直し` / `ヒント` / `ステージ選択` の演出中即時応答 |
| `tests/logic.test.mjs` | 既存 `AC-04`（防御的 `blocked (covered)` ガード維持）および `AC-11`（露出→操作可／覆われ→操作不可）の互換確認（必要時のみ最小検証追記） |
| `README.md` | 必要時のみ v3 の操作仕様（覆われたネジ非表示・落下中即タップ可）の1〜2行追記 |

### v3 不変ファイル（変更禁止）
| ファイルパス | 維持理由 |
|---|---|
| `js/physics.js` | 2D剛体物理コア仕様・決定論性は v2 で確定済み、v3 改訂不要 |
| `js/stages.js` | 物理込み検証済み40ステージデータ（再生成不要） |
| `tools/generate-stages.mjs` | ステージ生成スクリプト仕様不変 |
| `js/geometry.js` | 動的覆い判定・幾何計算コア仕様不変 |
| `js/logic.js` | 状態遷移・完全 Undo・防御的 `blocked (covered)` ガード（単体テスト互換）を維持 |
| `tests/physics.test.mjs`, `tests/geometry.test.mjs`, `tests/stages.test.mjs`, `tests/generator.test.mjs` | コア仕様・40ステージデータ不変のため変更不要 |

### データフロー・モジュール依存図
```mermaid
flowchart TD
    G["js/geometry.js [v3不変]<br/>(形状・凸多角形・重心・pose対応覆い判定)"]
    P["js/physics.js [v3不変]<br/>(2D剛体物理・hanging/free/resting/fallen)"]
    L["js/logic.js [v3不変]<br/>(状態遷移・イベント列・完全Undo・blockedガード維持)"]
    S["js/stages.js [v3不変]<br/>(物理込み検証済み40ステージ)"]
    M["js/main.js [v3変更]<br/>(露出ネジのみ描画・#layer-falling独立落下・animGen/flush・FX・Audio・保存)"]
    GEN["tools/generate-stages.mjs [v3不変]<br/>(物理込み逆算生成・素朴戦略Sim)"]
    T["tests/*.test.mjs<br/>(physics含む node --test)"]

    G --> P
    G --> L
    G --> GEN
    G --> M
    G --> T
    P --> L
    P --> GEN
    P --> T
    L --> M
    L --> GEN
    L --> T
    S --> M
    S --> T
    GEN -.->|"生成出力"| S
```

---

## 3. 決定論的2D剛体物理エンジン設計（`js/physics.js`）

### 3.1 定数
```js
export const PHYSICS_DT = 1 / 60;          // 固定タイムステップ（秒）
export const GRAVITY = 980;                // 重力加速度 px/s^2（SVG +y = 画面下）
export const PLATE_DENSITY = 0.001;        // 面積密度（10000 px^2 → mass 10）
export const HANG_ANGULAR_DAMPING = 0.90;  // 1本支点ぶら下がり減衰
export const FREE_LINEAR_DAMPING_X = 0.992;
export const FREE_LINEAR_DAMPING_Y = 0.994;
export const FREE_ANGULAR_DAMPING = 0.96;
export const MAX_LINEAR_SPEED_X = 600;     // 発散防止クランプ
export const MAX_LINEAR_SPEED_Y = 900;
export const MAX_HANG_OMEGA = 10;          // rad/s
export const MAX_FREE_OMEGA = 8;           // rad/s
export const RESTITUTION = 0.10;           // 落下反発係数
export const WALL_RESTITUTION = 0.30;      // 左右壁反発係数
export const FRICTION = 0.55;              // クーロン摩擦係数
export const INITIAL_OVERLAP_EPS = 0.5;    // 初期重なり除外閾値（px）
export const COLLISION_SLOP = 0.15;        // めり込み許容誤差
export const POSITION_CORRECTION = 0.85;   // 位置補正率
export const SUPPORT_NORMAL_Y = -0.35;     // 下方支持判定の法線y上限（SVG +y が下）
export const FALLEN_MARGIN = 40;           // 盤面外消失マージン（px）
export const FALLEN_Y = BOARD_HEIGHT + FALLEN_MARGIN; // 盤面外消失ライン y > 490
export const MAX_PHYSICS_STEPS = 180;      // 最大3.0秒相当の決定論的上限
export const SWING_EVENT_RAD = 0.08;       // plateSwing 発火閾値（約4.6°以上の変化）
export const MAX_UI_FRAMES = 24;           // recordFrames: true 時の上限キーフレーム数
```

### 3.2 データ型・座標規約
- **プレート物理ポーズ `PlatePose`**：
```js
{
  tx: number,                 // 初期重心 com0 からの並進 x（SVG px）
  ty: number,                 // 初期重心 com0 からの並進 y（SVG px）
  angle: number,              // 初期角からの回転角（rad、正＝SVG時計回り）
  vx: number,                 // 並進速度 x（px/s）
  vy: number,                 // 並進速度 y（px/s）
  omega: number,              // 角速度（rad/s）
  state: "fixed" | "hanging" | "free" | "resting" | "fallen",
  supportPlateIds: string[],  // resting 中に下から支えている板 ID 配列
  ignorePlateIds: string[],   // 初期配置時点で重なり、非衝突とする相手板 ID 配列
}
```
- **質量特性 `MassProps`**：`{ comX, comY, mass, inertia, localPolys }`（`js/geometry.js` の凸多角形からシューレース公式＋平行軸定理で厳密計算）。
- **支点座標誤差 `0.00px` の閉形式保証**：
  - `hanging` 板の唯一の残存ネジ位置（支点ピン）を `pivot = { x: px, y: py }` とする。
  - `rx = px - comX`, `ry = py - comY` に対し、角度 `angle` から：
    `tx = rx - (rx * cos(angle) - ry * sin(angle))`
    `ty = ry - (rx * sin(angle) + ry * cos(angle))`
  - これにより支点のワールド座標は常に `(px, py)` に厳密一致する（誤差 `< 1e-12` px）。
- **残存ネジのワールド座標と空きネジ穴**：
  - `fixed`（残>=2）：`pose = (0,0,0)` → 残存ネジは初期座標のまま。
  - `hanging`（残===1）：唯一の残存ネジが盤面固定支点ピン → 初期座標のまま。
  - `free` / `resting` / `fallen`（残===0）：残存ネジなし。
  - したがって **残存ネジのワールド座標は常に初期座標と一致**し、板と一緒に動くのは「**空きネジ穴（外した跡）**」と「**板の輪郭・木目**」である。

### 3.3 初期重なり爆発防止（`initPhysics`）
1. 全板の初期ポーズ（`tx=0, ty=0, angle=0, state="fixed"`）を生成し、ワールド凸多角形を得る。
2. すべての板ペア `(i, j)`（`i < j`）について SAT 交差判定を実行。
3. `hit && hit.depth > INITIAL_OVERLAP_EPS (0.5)` なら、互いに **`ignorePlateIds`** に登録（双方向）。
4. 初期非重複の板ペアのみ、以降の `hanging` 衝突停止および `free`/`resting` 乗っかり・連鎖落下の対象とする。

### 3.4 固定ステップシミュレーションアルゴリズム（`settlePhysics`）
1. **状態遷移準備**：各板の残存ネジ数を数える。
   - `rem >= 2` → `fixed`（速度0）
   - `rem === 1` → `hanging`（新規遷移時のみ速度0）
   - `rem === 0` → すでに `resting` なら「支持板が `fallen` / `free` になった」または「支持板が前手 `fixed` から `hanging`（残り1本回転可）に変化した」または `supportPlateIds.length === 0` のときに休眠解除（`resting → free`, `supportPlateIds = []`）。未着地なら `free`。
   - ※どの板も `hanging` / `free` でなければ `steps = 0` で即時終了（高速パス）。
2. **各ステップ（`0 .. MAX_PHYSICS_STEPS - 1`）**：
   - **`hanging` 更新**：
     - トルク `tau = ((comX + tx) - pivot.x) * mass * GRAVITY`（SVG `+y` で重心が支点の右にあれば時計回り正トルク）。
     - `I_pivot = inertia + mass * (rx² + ry²)`、`alpha = tau / I_pivot`。
     - `omega = clamp((omega + alpha * dt) * HANG_ANGULAR_DAMPING, -10, 10)`。
     - 候補角 `oldAng + omega * dt` で他非重複・非 `fallen` 板との SAT 判定 → `depth > 0.3` なら **4回二分探索**で接触直前の角に止め、`omega = |omega| > 0.4 ? -omega * 0.2 : 0`。
     - `|angle - prevAngle| > SWING_EVENT_RAD (0.08)` なら `swung` に記録。
     - 静止判定：`|omega| < 0.05 && (|alpha| < 1.5 || hit)` が 6 ステップ連続で休眠。
   - **`free` 更新**：
     - 重力積分・減衰・速度クランプ後に `tx, ty, angle` 更新。
     - 盤面下端判定：全頂点の最小 `y > FALLEN_Y (490)` で `state = "fallen"` に遷移して `fallen` 集合へ追加。
     - 左右壁バウンド：頂点が `x < 0` または `x > BOARD_WIDTH (360)` なら内側へ押し戻し、`vx *= -0.30, vy *= 0.90`。
     - 非重複他板との SAT 衝突：位置補正（`percent=0.85, slop=0.15`）、法線インパルス `jn`（`RESTITUTION=0.10`）、接線クーロン摩擦 `jt`（`FRICTION=0.55`）で並進・角速度を更新（重心偏りによる傾き・滑りを再現）。
     - `normal.y < SUPPORT_NORMAL_Y (-0.35)` なら相手板 ID を `supportPlateIds` に追加。
     - 静止判定：`supportPlateIds.length > 0 && |vx| < 7 && |vy| < 7 && |omega| < 0.14` が 8 ステップ連続で `state = "resting"` へ遷移し `landed` 集合へ追加。
   - 全板が休眠したら早期終了。
3. **一時状態 `"free"` の強制確定ガード（Undo 完全性保証）**：
   - `MAX_PHYSICS_STEPS` 到達後も `free` が残っている場合は、`supportPlateIds.length > 0` なら `resting`（`landed` 追加）、支持なしなら `fallen`（`fallen` 追加）へ速度0で強制確定する。これにより **`settlePhysics` 戻り値・ゲーム状態・Undo スナップショットには `"free"` が絶対に存在しない**。

### 3.5 フレーム列出力・高速モード
- `recordFrames: false`（既定値：`tools/generate-stages.mjs`・`node --test` 用）：最終 `poses`・変化イベントID集合のみ返す（GC 最小・高速）。
- `recordFrames: true`（UI 再生用）：ステップ配列から等間隔に最大 `MAX_UI_FRAMES (24)` 枚の `{ step, poses: Record<plateId, { tx, ty, angle, state }> }`（初回・最終ステップ必ず含む）を返す。

### 3.6 公開 API シグネチャ（`js/physics.js`）
- `getPlateMassProperties(plate): MassProps`
- `initPhysics(plates): { massProps: Record<string, MassProps>, poses: Record<string, PlatePose> }`
- `poseFromPivot(massProps, pivot, angle, basePose): PlatePose`
- `clonePoses(poses): Record<string, PlatePose>`（`free` を持たない静止状態コピー）
- `settlePhysics(plates, screws, remainingScrewIds, currentPoses, massProps, options?): SettleResult`
  - `options`: `{ recordFrames?: boolean, maxSteps?: number }`
  - `SettleResult`: `{ poses, swungPlateIds, droppedPlateIds, landedPlateIds, fallenPlateIds, chainDroppedPlateIds, steps, frames? }`

---

## 4. 幾何モデルと動的覆い判定（`js/geometry.js` 拡張）

### 4.1 既存定数（維持）
`BOARD_WIDTH = 360`, `BOARD_HEIGHT = 450`, `BOARD_MARGIN = 8`, `SCREW_VISUAL_RADIUS = 13`, `SCREW_HIT_RADIUS = 22`, `SCREW_MIN_DIST = 44`, `SCREW_EDGE_MARGIN = 18`, `MIN_VISIBLE_RATIO = 0.15`, `PLATE_SCREW_MIN = 2`, `PLATE_SCREW_MAX = 6`, `BUFFER_CAPACITY = 5`, `BOX_CAPACITY = 3`, `ACTIVE_BOX_COUNT = 2`。

### 4.2 凸多角形分解・重心・座標変換
| 形状 `type` | 凸多角形分解（`getPlateLocalPolygons`） | 面積・重心・SVG整合 |
|---|---|---|
| `roundedRect` | 4隅×3点（0°/45°/90°）＝**12頂点凸多角形**（`r <= 1` は4頂点矩形） | 厳密面積・重心は図形中心 |
| `bar` | 半円カプセル両端各5点＝**10頂点凸多角形**（ローカル回転済みワールド基準） | 描画はワールド座標半円カプセル `<path>`、物理・覆い判定と一致 |
| `lShape` | **非重複2矩形**（横腕＋重複を除いた縦腕、`getLShapeDisjointRects`） | 面積重み付き重心の二重計上ゼロ。直交6頂点 `<path>` と完全一致 |

- **ワールド変換 `getPlateWorldPoint(plate, x, y, pose, com?)`**：
  - `dx = x - com.x, dy = y - com.y`
  - `wx = com.x + pose.tx + dx * cos(a) - dy * sin(a)`
  - `wy = com.y + pose.ty + dx * sin(a) + dy * cos(a)`
- **逆変換 `toPlateLocalPoint(plate, wx, wy, pose, com?)`**：
  - `ux = wx - (com.x + pose.tx), uy = wy - (com.y + pose.ty)`
  - `lx = com.x + ux * cos(a) + uy * sin(a)`
  - `ly = com.y - ux * sin(a) + uy * cos(a)`
- **ネジ座標 `getScrewWorldPos(screw, plate, pose)`**：
  - 残存ネジは `fixed`（`pose` ゼロ）または `hanging`（支点ピン固定）のため、`(screw.x, screw.y)` を返す（空きネジ穴描画のみ `getPlateWorldPoint` で板に追従）。

### 4.3 動的覆い判定・幾何制約検査
- **`isPointInPlate(plate, x, y, inset = 0, pose = null)`**：
  - `pose` 省略またはゼロ時は従来の厳密ローカル判定。
  - `pose` 指定時は `toPlateLocalPoint` で逆変換してからローカル判定を呼ぶ → 回転・並進後の任意ポーズで **100% 厳密一致**。
- **`isScrewCovered(screw, activePlates, platePoses = null)`**：
  - `activePlates`（`fallen` でない板）のうち、`plate.z > screwPlateZ` かつ `isPointInPlate(plate, screw.x, screw.y, 0, platePoses?.[plate.id]) === true` が1枚以上あれば `true`。
  - ※`platePoses` が省略された場合は初期ポーズ扱い（後方互換）。
- **`getCoveringPlates(screw, activePlates, platePoses = null)`**：覆っている上板配列を返す。
- **`getPlateCenterOfMass(plate)` / `getPlateWorldCenterOfMass(plate, pose)`**：`js/physics.js` の `getPlateMassProperties` と共用可能な重心計算（`js/geometry.js` 側にシューレース公式ヘルパー `computePolygonMassProps` を配置し、`geometry.js` → `physics.js` の一方向依存に保つ）。
- **`validateStageGeometry(stage)`**：初期配置での全制約（形状3種・回転は `bar` のみ `[-90,90]`・盤面内余白 `>= 8`・`z` 重複なし整数・各板2〜6本・可視率 `>= 0.15`・ネジ板内余白 `>= 18`・全ネジ間距離 `>= 44`）を検査。

---

## 5. 物理対応ステージ生成方式（`tools/generate-stages.mjs`）と実測根拠

### 5.1 逆算生成アルゴリズム（物理込み）
1. **シード付き PRNG**：`mulberry32(seed)`。全体シードと帯・試行番号からステージ別シードを導出（`seed = baseSeed + band.id * 100000 + tries * 31`）。
2. **板数・ネジ数決定**：帯範囲から `plateCount` と3の倍数の `totalScrews`（`plateCount * 2 <= totalScrews <= plateCount * 6`）を選定し、各板に `2..6` 本配分。
3. **六角格子スロット**：`dx = 45, dy = 39`（外周 `minBound = 26.5`、微小ジッター `±0.3`、距離 `>= 44.1` 保証 → 約70〜78スロット）。
4. **3系統物理向けレイアウト配置**：本数の多い板に広い形状／太い `bar` を優先割当、`pickScrewsForPlate` で近傍クラスター形成、全板可視率 `>= 0.15`・最小距離 `>= 44` 検査。
5. **物理シミュレーション込み逆算**：
   - `initPhysics(plates)` で `ignorePlateIds` を含む初期物理状態を構築。
   - 毎手 `isScrewCovered(screw, activePlates, curPoses)` で「いま外せるネジ」からランダム1本選択して外し、**実際に `settlePhysics(..., { recordFrames: false })` を実行**して `curPoses` と動的覆い状態を更新。
   - 物理指標を集計：
     - **`pivotSwingCount`**：`swungPlateIds.length` の累計（`|Δangle| > 0.08 rad` の視認ぶら下がり発生回数）。
     - **`plateLandingCount`**：`landedPlateIds.length` の累計（他板への着地・乗っかり遷移回数）。
     - **`swingUncoverCount`**：`swungPlateIds.length > 0` が発生した手において、直前まで覆われていた残存ネジが露出へ転じた本数の累計。
     - **`chainDropCount`**：`chainDroppedPlateIds.length` の累計（支え解除による連鎖落下回数、参考記録）。
6. **色割当（3本組 → `boxQueue`）**：組数差 `<= 1`（本数差 `<= 3`）・隣接組異色・全色使用をバックトラック（最大30回）で割当。解順通りに外せば物理挙動込みで **空き穴0回クリア** が数学的に保証される。
7. **素朴戦略シミュレーション（`N = 25` 回）**：
   - シード `stageSeed ^ 0x5A5A5A5A` で毎手 `settlePhysics` を実行しつつ、「箱優先・無ければ空き穴ランダム」を25回試行し、`naiveDeadlockRate`・`naiveBufferMin/Median/Max/Mean` を算出。
8. **フィルタ・検証・ハング防止**：
   - 5.4節の帯別閾値＋`validateStageGeometry(stage).valid`＋`verifySolution(stage)`（`js/logic.js` 共用）。
   - 全ループに明示的な最大反復回数（板配置40回、色割当30回、帯あたり最大600試行）を設定。未達時は黙って本数・板数を減らさずエラー出力して終了コード `1` で停止。

### 5.2 物理対応レイアウト型3系統と分散計画
| レイアウト型識別子 | 形状・配置規則 | 狙う物理ギミック | 40面分散 |
|---|---|---|---|
| `shelf_cascade` | 下段（`y >= 0.58 * BOARD_HEIGHT`）に幅広 `roundedRect` 受け板（1〜2枚、高さ `56..74`）＋上段に落下板（`roundedRect` / `bar` / `lShape`） | 初期非重複の上段板が0本落下して受け板に乗っかる＋受け板解除で連鎖落下 | 13〜14面 |
| `pendulum_gate` | 任意角 `bar` 約55%（2点フィット）＋ `lShape` 約25% ＋ `roundedRect` 約20% | 残り1本での大きな振り子回転により、背後に隠れたネジの覆いが解除される | 13〜14面 |
| `bars_weave` | 任意角 `bar` 約80%（2点フィット）＋ `roundedRect` 約20% | 細長い棒同士が織り重なり、ぶら下がり・衝突停止・すき間からの乗っかりが複合発生 | 13〜14面 |

割当規則：`LAYOUTS[(acceptedIndex + bandId - 1) % 3]`（各帯で3系統が均等分散）。

### 5.3 インメモリ試行生成による実測分布（2026-12-29 実施）
すべて `node --input-type=module -e`（`viewBox 360×450`, `DT=1/60`, `G=980`, `MAX_STEPS=180`, `MIN_DIST=44`, `EDGE=18`, `MIN_VIS=0.15`）で実測。

#### (A) 帯 × レイアウト型別 物理生成実測（色割当・素朴戦略なし、各組合せ上限10面［B4/B5は8面］／100〜120試行）
| 帯 | レイアウト型 | 成功率 (ok/tries) | 所要時間 | 最大重なり深さ<br>min/med/max | 初期覆われ率<br>min/med/max | `pivotSwingCount`<br>min/med/max | `plateLandingCount`<br>min/med/max | `swingUncoverCount`<br>min/med/max |
|---|---|---:|---:|---|---|---|---|---|
| B1 (12-18/3-4) | `shelf_cascade` | 91% (10/11) | 52ms | 2 / 2 / 2 | 0.00 / 0.08 / 0.17 | 3 / 4 / 9 | 0 / 1 / 5 | 0 / 1 / 3 |
| B1 | `pendulum_gate` | 91% (10/11) | 40ms | 1 / 2 / 3 | 0.00 / 0.11 / 0.28 | 1 / 5 / 6 | 0 / 0 / 2 | 0 / 0 / 5 |
| B1 | `bars_weave` | 100% (10/10) | 26ms | 2 / 2 / 3 | 0.06 / 0.08 / 0.22 | 1 / 5 / 8 | 0 / 0 / 1 | 0 / 1 / 4 |
| B2 (21-27/4-6) | `shelf_cascade` | 83% (10/12) | 87ms | 2 / 3 / 4 | 0.10 / 0.26 / 0.41 | 4 / 7 / 10 | 0 / 2 / 5 | 0 / 5 / 8 |
| B2 | `pendulum_gate` | 100% (10/10) | 37ms | 2 / 3 / 3 | 0.08 / 0.21 / 0.33 | 2 / 4 / 9 | 0 / 1 / 3 | 0 / 2 / 5 |
| B2 | `bars_weave` | 91% (10/11) | 42ms | 2 / 3 / 3 | 0.00 / 0.11 / 0.25 | 4 / 6 / 8 | 0 / 1 / 2 | 0 / 2 / 3 |
| B3 (30-36/6-7) | `shelf_cascade` | 67% (10/15) | 153ms | 2 / 3 / 3 | 0.17 / 0.23 / 0.43 | 4 / 8 / 9 | 0 / 4 / 12 | 0 / 4 / 9 |
| B3 | `pendulum_gate` | 100% (10/10) | 73ms | 2 / 3 / 4 | 0.07 / 0.22 / 0.37 | 5 / 7 / 9 | 0 / 2 / 7 | 0 / 3 / 7 |
| B3 | `bars_weave` | 59% (10/17) | 97ms | 2 / 3 / 4 | 0.00 / 0.33 / 0.37 | 5 / 8 / 10 | 0 / 2 / 5 | 0 / 5 / 9 |
| B4 (36-42/7-9) | `shelf_cascade` | 47% (8/17) | 205ms | 3 / 3 / 4 | 0.10 / 0.21 / 0.33 | 7 / 10 / 11 | 0 / 2 / 5 | 3 / 6 / 10 |
| B4 | `pendulum_gate` | 42% (8/19) | 214ms | 3 / 3 / 4 | 0.12 / 0.28 / 0.44 | 5 / 9 / 10 | 0 / 3 / 9 | 3 / 6 / 10 |
| B4 | `bars_weave` | 31% (8/26) | 139ms | 3 / 3 / 4 | 0.06 / 0.28 / 0.38 | 5 / 9 / 12 | 0 / 2 / 10 | 0 / 8 / 12 |
| B5 (45/9-10) | `shelf_cascade` | 14% (8/58) | 299ms | 3 / 4 / 4 | 0.13 / 0.29 / 0.40 | 5 / 10 / 11 | 3 / 6 / 9 | 1 / 8 / 13 |
| B5 | `pendulum_gate` | 22% (8/37) | 355ms | 3 / 4 / 5 | 0.16 / 0.24 / 0.47 | 7 / 11 / 14 | 1 / 3 / 9 | 2 / 7 / 15 |
| B5 | `bars_weave` | 4% (5/120) | 291ms | 3 / 4 / 4 | 0.16 / 0.27 / 0.29 | 8 / 10 / 16 | 0 / 1 / 5 | 3 / 5 / 12 |

- 備考：表加算値は B1〜B3 **`607ms`**（総経過実測 `611ms`、差 `4ms`）、B4〜B5 **`1,503ms`**（総経過実測 `1,506ms`、差 `3ms`）、全合計 **`2,110ms`**（総経過実測 `2,117ms`、差 `7ms` はループ・ログ出力オーバーヘッド）。初回プロトタイプの粗いスロット（`dx=46, dy=41`）では B2〜B3 が 0〜1% だったが、`dx=45, dy=39` の六角格子＋2点フィット棒＋太さ下限調整により全15組合せで実用成功率を達成した。

#### (B) 色割当＋物理込み素朴戦略シミュレーション（`N = 25`）通し実測
| 帯 | 採用/目標 (試行回数・時間) | 初期覆われ率<br>min/med/max | 初期箱入り率<br>min/med/max | 素朴戦略詰み率<br>min/med/max | `swing`<br>min/med/max | `land`<br>min/med/max | `uncov`<br>min/med/max |
|---|---|---|---|---|---|---|---|
| B1 | 5/5 (8 tries, 333ms) | 0.11 / 0.11 / 0.20 | 0.69 / 0.69 / 0.77 | 0.00 / 0.00 / 0.20 | 4 / 5 / 7 | 0 / 0 / 2 | 0 / 2 / 2 |
| B2 | 10/10 (23 tries, 939ms) | 0.13 / 0.22 / 0.33 | 0.39 / 0.57 / 0.69 | 0.00 / 0.00 / 0.08 | 2 / 5 / 11 | 0 / 1 / 10 | 1 / 4 / 7 |
| B3 | 10/10 (28 tries, 2,051ms) | 0.13 / 0.22 / 0.44 | 0.40 / 0.46 / 0.48 | 0.00 / 0.08 / 0.44 | 6 / 8 / 10 | 0 / 1 / 6 | 2 / 5 / 10 |
| B4 | 10/10 (57 tries, 3,596ms) | 0.17 / 0.23 / 0.31 | 0.32 / 0.40 / 0.47 | 0.00 / 0.20 / 0.72 | 6 / 10 / 17 | 1 / 4 / 7 | 4 / 6 / 8 |
| B5 (`minDead=0.04` 単独) | 5/5 (102 tries, 2,640ms) | 0.20 / 0.24 / 0.38 | 0.29 / 0.31 / 0.36 | 0.08 / 0.24 / 0.56 | 10 / 10 / 16 | 3 / 5 / 5 | 3 / 8 / 10 |

- 通し実測（`minDead=0`）：B1〜B4 完了（`116 tries`・`6,919ms`）＋B5 4/5（`16 tries`・`1,819ms`）＝計 **39/40・132 tries・総経過実測 `8,742ms`**（表加算 `8,738ms`・差 `4ms`、8,500ms ガード停止）
- B5 単独強化（`minDead=0.04`）：**`5/5`（102 tries・`2,640ms`）**。
- **全40面生成見通し（`trials=25`, B4/B5 `minDead=0.04`）**：およそ **10〜14秒** で 40/40 安定生成可能。

### 5.4 確定した採用閾値（Band 1〜5・数値矛盾ゼロ）
上記実測分布を根拠に以下の採用閾値を確定する（`AC-23` 検証基準）：

| 帯 | 面数 (ID) | ネジ数 | 板数 | 色数 | 最大重なり深さ | 初期覆われ割合 | 初期箱入り率 | 素朴戦略詰み率 (`N=25`) | `pivotSwingCount` | `plateLandingCount` | `swingUncoverCount` |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 帯1 | 5 (1〜5) | 12〜18 | 3〜4 | 3 | `>= 2` | `0.06 〜 0.45` | `<= 0.95` | `0.00 〜 0.30` | `>= 1` | `>= 0` | `>= 0` |
| 帯2 | 10 (6〜15) | 21〜27 | 4〜6 | 4 | `>= 2` | `0.10 〜 0.50` | `<= 0.80` | `0.00 〜 0.40` | `>= 2` | `>= 0` | `>= 1` |
| 帯3 | 10 (16〜25) | 30〜36 | 6〜7 | 5 | `>= 2` | `0.12 〜 0.55` | `<= 0.70` | `0.00 〜 0.55` | `>= 3` | `>= 0` | `>= 1` |
| 帯4 | 10 (26〜35) | 36〜42 | 7〜9 | 6 | `>= 3` | `0.15 〜 0.60` | `<= 0.60` | `0.04 〜 0.75` | `>= 4` | `>= 1` | `>= 2` |
| 帯5 | 5 (36〜40) | 45 | 9〜10 | 7 | `>= 3` | `0.18 〜 0.65` | `<= 0.55` | `0.04 〜 0.75` | `>= 5` | `>= 1` | `>= 2` |

> **採用根拠**：簡単すぎる配置（覆いゼロ、ぶら下がりゼロ、`initialBoxReadyRatio=1.0`）を下限・上限フィルタで完全に排除。帯1は物理入門として乗っかり・覆い解除0回も許容し、帯2〜3から **`swingUncoverCount >= 1`**、帯4〜5では **`naiveDeadlockRate >= 0.04` かつ `plateLandingCount >= 1` かつ `swingUncoverCount >= 2`** を課すことで、終盤に本格的な物理パズル性を保証する。

### 5.5 ステージデータスキーマ（`js/stages.js`）
```js
export const GENERATOR_META = {
  seed: 20261229,
  trials: 25,
  band: "all",
  limit: null,
  totalTries: 0, // 生成時の実試行回数（時刻・elapsedMs は絶対に含めない）
};

export const STAGES = [
  {
    id: 1,
    band: 1,
    layoutType: "shelf_cascade", // "shelf_cascade" | "pendulum_gate" | "bars_weave"
    seed: 20361320,
    colorCount: 3,
    bufferSize: 5,
    plates: [ /* id, type, geometry..., rotation, z, material */ ],
    screws: [ /* id, plateId, x, y, color */ ],
    boxQueue: [0, 1, 2, 0],
    solution: ["s0", "s1", "..."],
    metrics: {
      screwCount: 12,
      plateCount: 3,
      colorCount: 3,
      maxOverlapDepth: 2,
      initialCoveredRatio: 0.1667,
      initialBoxReadyRatio: 0.6667,
      naiveTrials: 25,
      naiveDeadlockRate: 0.0,
      naiveBufferMin: 0,
      naiveBufferMedian: 0,
      naiveBufferMax: 2,
      naiveBufferMean: 0.28,
      pivotSwingCount: 4,
      plateLandingCount: 1,
      swingUncoverCount: 1,
      chainDropCount: 0,
    },
  },
];
```

### 5.6 CLI 仕様（`tools/generate-stages.mjs`）
`node tools/generate-stages.mjs [--seed <uint32>] [--out <path>] [--trials <int>] [--band <1-5|all>] [--limit <int>]`
- デフォルト：`--seed 20261229 --out js/stages.js --trials 25 --band all`。
- 空文字引数や不正数値は明確なエラーで終了コード `1` とする。
- `Date.now()` / `elapsedMs` は標準出力ログのみに出力し、`js/stages.js` 本文はシードと引数のみで決まる**バイト完全一致出力**とする（AC-24）。

---

## 6. 状態モデル・純粋ロジック（`js/logic.js`）

### 6.1 ゲーム状態構造
```js
{
  stageId: number,
  plates: Plate[],                 // 元データ（不変）
  screws: Screw[],                 // 元データ（不変）
  massProps: Record<string, MassProps>, // initPhysics で1度算出（不変）
  platePoses: Record<string, PlatePose>, // 現在物理ポーズ（free は絶対に存在しない）
  activePlateIds: string[],        // state !== "fallen" の板 ID 配列（platePoses と整合）
  remainingScrewIds: string[],     // まだ盤面にあるネジ ID 配列
  boxes: [Box | null, Box | null], // いま集めている箱2個
  nextBoxId: number,
  queue: number[],                 // 待ち行列
  buffer: ({ screwId: string, color: number } | null)[], // 長さ5（非左詰め・穴あき保持）
  moves: number,
  bufferUsedCount: number,
  comboCount: number,              // 連続箱投入／箱完成カウント（空き穴行きで 0 リセット）
  lastPhysicsTag: "" | "SWING" | "DROP" | "REST" | "FALL",
  status: "playing" | "deadlock" | "clear",
  history: Snapshot[],             // Undo 用（無制限）
}
```
- **スナップショット `Snapshot`**：`platePoses`（全板の `{ tx, ty, angle, vx:0, vy:0, omega:0, state, supportPlateIds, ignorePlateIds }` ディープコピー、`state` は `fixed | hanging | resting | fallen` のみ）, `activePlateIds`, `remainingScrewIds`, `boxes`, `nextBoxId`, `queue`, `buffer`, `moves`, `bufferUsedCount`, `comboCount`, `lastPhysicsTag`, `status`。
- **`free` 非混入契約**：`createSnapshot` 実行時、全プレートの `state !== "free"` であることを保証（`settlePhysics` 完了後にのみ状態確定・履歴積上げを行う）。

### 6.2 イベント列・フレーム列・遷移順序
`tapScrew(state, screwId, options = { recordFrames: false })` は `{ state: nextState, events: GameEvent[], frames: PhysicsFrame[] }` を返す（元 `state` 不変）。

| イベント `type` | ペイロード | 意味・発生順序 |
|---|---|---|
| `blocked` | `{ screwId, reason: "covered"\|"bufferFull"\|"notPlaying"\|"missing", message }` | 拒否（状態・履歴不変） |
| `screwToBox` | `{ screwId, color, boxIndex, boxId, slotIndex, comboCount }` | 外したネジが箱へ（`comboCount + 1`） |
| `screwToBuffer` | `{ screwId, color, bufferIndex }` | 外したネジが空き穴へ（`comboCount = 0`） |
| `plateSwing` | `{ plateId, fromAngle, toAngle }` | 1本支点ぶら下がり回転（`|Δangle| > 0.08 rad`） |
| `plateDrop` | `{ plateId, isChain }` | 0本で自由落下開始（`isChain`: 支え解除連鎖） |
| `plateRest` | `{ plateId, supportPlateIds }` | 下方板に着地・乗っかり静止（`resting`） |
| `plateFall` | `{ plateId }` | 盤面下端を抜けて消失（`fallen`） |
| `boxComplete` | `{ boxIndex, boxId, color, comboCount }` | 箱が3本満杯 |
| `boxEnter` | `{ boxIndex, boxId, color }` | 次箱補充 |
| `bufferToBox` | `{ screwId, color, bufferIndex, boxIndex, boxId, slotIndex, comboCount }` | 空き穴→新箱自動移動（左から順・連鎖対応） |
| `clear` | `{ moves, bufferUsedCount, stars }` | 全ネジ収容完了 |
| `deadlock` | `{ message }` | 詰み成立 |

- **詰み判定**（`remainingScrewIds` と `buffer` が空でないとき）：空き穴5本満杯、かつ **現在物理ポーズ基準の外せるネジ** にも空き穴のネジにも、いまの2箱に入る色が1本も無いこと。
- **星評価 `calcStars(bufferUsedCount)`**：`0 → 3`, `1..3 → 2`, `4+ → 1`（リアルタイム星予報ゲージと共通関数）。

### 6.3 物理対応ヒント決定規則（`getHint(state)`）
1. **優先1（箱に入る外せるネジ）**：現在物理ポーズ基準で抽出。
   - ソート：①所属板の残りネジ `=== 1`（即落下）優先 → ②残り `=== 2`（ぶら下がり発動）優先 → ③残りネジ昇順 → ④`screw.id` 昇順。
2. **優先2（空き穴行き）**：優先1が無く `buffer` に空きがある場合。
   - ソート：①残りネジ最少板 → ②`plate.z` 降順 → ③`plate.id` 昇順 → ④`screw.id` 昇順。
   - 理由文に「空き穴行き」を明示。

### 6.4 公開関数一覧（`js/logic.js`）
`calcStars`, `createInitialState`, `getActivePlates`, `getFreeScrews`, `getCoveredScrews`, `getPlateRemainingCount`, `findTargetBoxIndex`, `tapScrew`, `undo`, `restart`, `getHint`, `verifySolution`（物理込み検証）。

---

## 7. UI 演出・アニメーション・WebAudio・振動・永続化

### 7.1 SVG レイヤー構造（`<svg id="board-svg" viewBox="0 0 360 450" role="group" aria-label="パズル盤面">`）
1. `<defs>`：木目3種／金属2種 `<pattern>`、盤面マット格子パターン、7色ドームネジ放射グラデーション、ドロップシャドウ、真鍮ベベル用フィルタ／グラデーション
2. `<rect class="board-mat">`：ディープネイビー格子マット背景
3. `<g id="layer-plates">`：`z` 昇順に各アクティブ板（`state !== "fallen"`）。各板 `<g class="plate-group" data-plate-id="...">` に `transform="translate(cx+tx, cy+ty) rotate(deg) translate(-cx, -cy)"` を適用して物理ポーズを一撃で反映
   - 内部：`<path class="plate-path">`（**`pointer-events: none;`**）＋内側ベベル線（`pointer-events: none;`）＋**空きネジ穴**（板ポーズに自動追従）
   - 同 `z` 直後の `<g class="plate-screws" data-plate-id="...">`：**`isScrewCovered(screw, activePlates, viewState.platePoses) === false` の残存ネジのみ**を生成・配置（覆われているネジは**ノード生成自体をスキップ**。`data-screw-id`・`aria-label`・色・記号を一切 DOM に出さない）
4. **`<g id="layer-falling" class="falling-layer" pointer-events="none">`（v3 新設）**：`state === "fallen"` へ遷移した板の視覚専用クローン（ネジ要素・`role="button"`・`data-screw-id` を除いた板パス＋ベベル＋空きネジ穴のみ）を配置し、操作を一切妨げず背景で独立落下アニメーションを継続する
5. `<g id="layer-hinges">`：`hanging` 状態の支点ネジ周囲にゴールドの**支点ヒンジリング**（`pointer-events: none;`）
6. `<g id="layer-hint">`：ヒント対象パルスリング（`pointer-events: none;`）
7. `<g id="layer-fx" class="fx-layer">`：飛翔中ネジ・パーティクル（放射ドット＆スター）・フローティングテキスト（`COMBO ×2!`, `SWING!`, `REST!`, `DROP!`, `FALL!`）（`pointer-events: none;`）

> **v3 廃止・安全ポイント**：
> - **`#layer-ghosts` および `.screw-ghost` は完全廃止（DOM 非存在）**。`renderBoard()` で `isScrewCovered === true` のネジをスキップするため、隠れたネジの色・記号・`aria-label` が DOM・アクセシビリティツリーのいずれにも現れない。
> - `.plate-path` を含む全装飾要素および `#layer-falling` / `#layer-fx` に `pointer-events: none;` を付与し、**`#layer-plates` 内の露出ネジ（`<circle class="screw-hit" r="22">`）のみ**がポインター入力を受け取る。

### 7.2 非ブロッキング演出・`#layer-falling` 分離・`animGen` 確定同期（v3 改訂）
| 演出 | 通常時 | `prefers-reduced-motion: reduce` | 実装方式（v3） |
|---|---|---|---|
| ネジ回転飛翔（→箱／空き穴） | `300ms`（連鎖 `180ms`） | `0ms`（即スキップ） | `#layer-fx` 内で**独立自己完結**（`activeFxCleanups` 登録＋`finished` ガード＋`setTimeout` 安全除去）。後続タップで途中消去されない |
| **`fallen` プレート落下離脱** | `frames` 準拠（`280〜520ms`）＋盤面外加速フェード | `0ms`（クローン生成せず即除去） | `#layer-plates` から即時除去し下層ネジを即露出・操作可能にしつつ、視覚専用クローンを **`#layer-falling`** で**独立 RAF＋安全タイマー（`finally` 相当 `finish()` で除去）**継続再生 |
| 非落下物理キーフレーム（`hanging`/`resting`） | `frames` 再生（最大 `24` フレーム × `24ms` ≒ 最大 `576ms`、短縮 `260〜420ms`） | `20ms`（最終フレーム即反映） | `requestAnimationFrame`＋安全 `setTimeout`。次タップ時は `animGen` 更新で打ち切り即同期 |
| 箱完成・補充 | `300ms` / `200ms` | `20ms` | CSS クラス＋`waitMs`。次タップ時は `animGen` 更新で打ち切り即同期 |
| パーティクル／ポップアップ | `460〜540ms` | `0ms`（スキップ） | `#layer-fx` 内で**独立自己完結**（`activeFxCleanups` 登録＋`finished` ガード） |
| 露出ネジ出現（`false` 遷移時） | `160ms`（`.screw-visual` の軽いスケール/フェードイン） | `0ms`（`!important` で即時表示） | `.screw-hit` は初フレームから即タップ可能（`prevVisibleScrewIds` との差分で新規露出を判定） |
| 拒否シェイク | `280ms`（±6px × 3回） | `0ms`（理由トーストのみ） | CSS キーフレーム |

#### 全面入力ロック廃止：`animGen` トークン＋`flushPendingAnimation()` の詳細
1. **制御状態（`js/main.js`）**：
   - `let animGen = 0;`（先行演出シーケンス世代トークン）
   - `let activeSequence = false;`（現在待機中の `playEventSequence` の有無）
   - `let prevVisibleScrewIds = new Set();`（直前描画時点の露出ネジ ID 集合）
   - `const activeFallingCleanups = new Set();`（`#layer-falling` 独立落下アニメの安全停止・除去コールバック）
   - `const activeFxCleanups = new Set();`（`#layer-fx` 独立飛翔・パーティクル・ポップアップの安全停止・除去コールバック）
2. **`flushPendingAnimation()`（別ネジ即タップ・ヒント時の確定同期）**：
   - `animGen += 1;` で進行中の `playEventSequence` の後続 `await` 以降を即時無効化（各 `await` 後に `if (gen !== animGen) return;` で即脱出）。
   - `completingBoxIndex = -1; enteringBoxIndex = -1; activeSequence = false;`
   - `viewState = cloneDisplayState(gameState);` で箱・待ち行列・空き穴・手数・`comboCount`・`lastPhysicsTag`・全プレートの最新物理ポーズ（`hanging`/`resting`/`fallen` 確定済み）へ同期確定。
   - `renderAll();`（**`#layer-falling` と `#layer-fx` は消去しない**ため、背景落下プレート・飛翔ネジ・パーティクルは途切れず自然継続する）。
3. **`cancelAllAnimationsAndFx()`（Undo / やり直し / ステージ選択 / ステージロード時）**：
   - `flushPendingAnimation()` の内容に加え、`activeFallingCleanups` と `activeFxCleanups` の全クリーンアップ関数を実行し、`dom.layerFalling.textContent = ""`・`dom.layerFx.textContent = ""` で過渡演出を即時全クリアする。
4. **`handleScrewTap(screwId)` の処理フローとガード**：
   - **クリア／詰み確定後ガード**：`if (gameState.status !== "playing") return;`（二重加算・二重モーダル防止）。
   - **同一ネジ連打ガード**：`if (!gameState.remainingScrewIds.includes(screwId)) return;`（1タップ目直後に `gameState.remainingScrewIds` から除外済みのため、連打2発目以降を無害に無視）。
   - **先行演出の即確定同期**：`if (activeSequence) flushPendingAnimation();`
   - `const prevViewState = cloneDisplayState(viewState);`（`fallen` 板クローンの開始姿勢参照用）
   - `tapScrew(gameState, screwId, { recordFrames: true })` を実行。`blocked` の場合は効果音・振動・シェイク・トーストのみ出して終了（状態不変）。
   - 有効タップなら `activeHint = null; setToast(""); gameState = result.state;` を即時確定し、**`playEventSequence(result.events, result.frames, prevViewState, ++animGen)`** を起動：
     - **`fallen` 板の即時分離**：イベント列に `plateFall` が含まれる場合、`viewState.activePlateIds` と `viewState.platePoses` から該当板を即時更新して `#layer-plates` から除去し（下層ネジ即露出・操作可能）、`prevViewState` の板ビジュアルクローンを `#layer-falling` に追加して独立落下アニメを開始する（`frames` があればその落下軌跡、無ければ下方向へ加速落下）。
     - **並行 FX**：ネジ飛翔・パーティクル・ポップアップは `#layer-fx` へ独立自己完結で起動し、完了待機をブロックしない（チェーン移動・箱完成など順序表現が必要な待機には `await`＋直後 `if (gen !== animGen) return;` を付与）。
     - **`finally` ガード**：`if (gen === animGen)` のときのみ `completingBoxIndex = -1; enteringBoxIndex = -1; activeSequence = false; viewState = cloneDisplayState(gameState); renderAll();` を実行し、後続タップの最新状態を絶対に上書きしない。
5. **演出中の各操作ボタン即時応答**：
   - **`handleUndo()`**：`cancelAllAnimationsAndFx()` → `undo(gameState)` → `closeModals()` → 復元描画。
   - **`handleRestart()`**：`cancelAllAnimationsAndFx()` → `restart(currentStage)` → `closeModals()` → 初期描画。
   - **`handleHint()`**：`gameState.status !== "playing"` のみチェックし、`if (activeSequence) flushPendingAnimation();` → `getHint(gameState)` → ハイライト描画。
   - **`showStageSelectView()` / `loadStage(stageId)`**：`cancelAllAnimationsAndFx()` → 画面切替／ステージ読込。
   - **`handleToggleSymbols()` / `handleToggleMute()`**：演出中も即時応答（`showSymbols` 切替時は `renderAll()` で表示中ネジ・箱・予告箱の記号を即時反映し、覆われたネジは引き続き DOM 非存在）。
6. **`plateFall` 独立落下クローンの安全保証**：
   - クローンには `<path class="plate-path">`・`<path class="plate-bevel">`・空きネジ穴のみを含め、`<g class="screw-node">`・`data-screw-id`・`role="button"`・イベントリスナーは一切コピーしない。
   - `finish()` は `finished` フラグで1度だけ実行し、`activeFallingCleanups.delete(finish)`・`clone.remove()` を保証。`requestAnimationFrame` がバックグラウンドタブ等で停止しても安全タイマー `window.setTimeout(finish, durationMs + 120)` で必ず除去される。

### 7.3 WebAudio 合成効果音レシピ（8種・コンボ音程シフト・外部音源ゼロ）
| 効果音 | 波形 | 周波数推移 | 時間 |
|---|---|---|---|
| ネジ回転 | `triangle` | `260 → 620Hz`＋クリック `1200Hz` | `110ms` |
| 箱入り（コンボ時 `+1半音 × min(combo-1, 7)`） | `sine` | `523Hz (C5) → 784Hz (G5)` 基準 | `100ms` |
| 箱完成 | `sine` + `triangle` | `C5 / E5 / G5` アルペジオ | `260ms` |
| 板ぶら下がり（`SWING`） | `triangle` | `180 → 240 → 160Hz`（きしみ風） | `140ms` |
| 板乗っかり／衝突（`REST`） | `sine` + `square`(LP `300Hz`) | `140 → 62Hz`（ゴツン） | `120ms` |
| 板落下消失（`FALL`） | `sawtooth`(LP `400Hz`) | `220 → 65Hz` | `280ms` |
| ブロック（拒否） | `square`(LP `350Hz`) | `140 → 110Hz` | `90ms` |
| クリア音 | `triangle` | `C5 → E5 → G5 → C6` ファンファーレ | `560ms` |

- **振動**：`navigator.vibrate` が存在時のみ `try/catch` ガード付きで短時間振動（回転 `12ms`, ぶら下がり `16ms`, 乗っかり `[18,20,18]`, 落下 `[20,30,35]`, 箱完成 `[18,25,18]`, 拒否 `[35,30,35]`, クリア `[30,40,30,40,60]`）。

### 7.4 `localStorage` 保存スキーマ・フォールバック
- キー名：`neji_kobo_save_v1`（v1 互換維持！）
- `{ version: 1, unlockedMax: 1..40, records: { "1": { bestMoves, bestStars } }, muted: boolean, showSymbols: boolean }`
- 全読み書きを `try/catch` 保護、読込時は型・値域検証し破損時はデフォルトへフォールバック、利用不可時は `memorySave` で継続。

### 7.5 ステージ40クリア・初回表示・モーダル操作
- 初回アクセス時はステージ1、2回目以降は `unlockedMax` のプレイ画面を表示。
- ステージ40クリア時、「次のステージ」ボタンは `disabled = true`, `aria-disabled="true"`, 文言「全ステージ完了」。
- モーダルは `role="dialog"`, `aria-modal="true"`, 主ボタンへフォーカス移動。`Escape` で閉じる（クリア/詰みは状態維持）ではなく操作ボタンを明確に使わせる。

---

## 8. テスト計画（AC-01〜AC-42 全42行・1行1ID展開）

`node --test`（ブラウザなし）＋隔離ヘッドレスブラウザ実測（QA：`390×844` / `1280×800` / `1280×720`）で **AC-01〜AC-42 全42件**を1対1で検証する。

| AC ID | 検証種別・対象 | 具体的テストケース・合否境界 | 実測方法・必要証跡 |
|---|---|---|---|
| **AC-01** | 単体（`tests/logic.test.mjs`） | 外せるネジがいまの箱と同色かつ `count < 3` のとき必ず箱へ移動（`screwToBox`、同色2箱時は左優先、`bufferUsedCount` 不変）。 | `node --test` ログ |
| **AC-02** | 単体（`tests/logic.test.mjs`） | いまの2箱どちらにも不一致かつ空き穴0〜4本時、最左 `null` スロットへ移動（`screwToBuffer`、`bufferUsedCount + 1`、`comboCount = 0`）。 | `node --test` ログ |
| **AC-03** | 単体（`tests/logic.test.mjs`） | 空き穴5本満杯時、不一致の外せるネジタップで `blocked (bufferFull)` を返し、全状態・物理ポーズ・履歴が不変。 | `node --test` ログ |
| **AC-04** | 単体（`tests/logic.test.mjs`） | 現在物理ポーズで上板に覆われたネジタップで `blocked (covered)` を返し、状態・履歴が不変（防御的仕様・単体テスト互換として `js/logic.js` のガード維持）。 | `node --test` ログ |
| **AC-05** | 単体（`tests/logic.test.mjs`） | 3本目で `boxComplete` 発行後、`queue` 先頭から補充（`boxEnter`）し予告3個分が進むこと。 | `node --test` ログ |
| **AC-06** | 単体（`tests/logic.test.mjs`） | 新箱補充時に空き穴の該当色が左（`0..4`）から順に移動（`bufferToBox`）し、単発・多段連鎖で収まるまで繰り返すこと。 | `node --test` ログ |
| **AC-07** | 単体（`tests/physics.test.mjs`） | 残りネジ2本以上の板は `state === "fixed"`, `tx=ty=angle=0` を維持すること。 | `node --test` ログ |
| **AC-08** | 単体（`tests/physics.test.mjs`） | 残り1本板は支点ピン誤差 `< 1e-6 px` で重心が SVG `+y` へ回転（`hanging`）し、非重複他板と SAT 衝突して停止すること。 | `node --test` ログ |
| **AC-09** | 単体（`tests/physics.test.mjs`） | 残り0本板は重力落下し、非重複下方板があれば傾き・滑り込みで `resting`、無ければ `y > 490` で `fallen` になること。 | `node --test` ログ |
| **AC-10** | 単体（`tests/physics.test.mjs`） | `resting` 板を支える下板の回転（`hanging`）・落下・消失で再落下（連鎖落下）し、さらに下の板へ着地または `fallen` になること。 | `node --test` ログ |
| **AC-11** | 単体（`tests/geometry.test.mjs`, `tests/logic.test.mjs`） | 現在物理ポーズ基準 `isScrewCovered` により、ぶら下がり・落下で「覆われ→露出（表示・操作可能）」と「露出→新たに覆われ（非表示・操作不可）」の両方が発生すること。 | `node --test` ログ |
| **AC-12** | 単体（`tests/logic.test.mjs`） | 空き穴5本満杯かつ現在物理ポーズの外せるネジ・空き穴ネジいずれも不一致で `deadlock` 成立（1本でも一致なら非成立）。 | `node --test` ログ |
| **AC-13** | 単体（`tests/logic.test.mjs`） | 盤面残り0本かつ空き穴全 `null` で `status === "clear"`・`clear` イベント発行。 | `node --test` ログ |
| **AC-14** | 単体（`tests/logic.test.mjs`） | ぶら下がり・乗っかり・連鎖落下・箱連鎖・詰み後の複数手 Undo で、`platePoses`（`free` 不含）・`state`・覆い判定・箱・空き穴・手数・`comboCount` が完全復元。 | `node --test` ログ |
| **AC-15** | 単体（`tests/logic.test.mjs`） | 途中・物理移動後・落下後・詰み後からの `restart(stage)` で全ポーズ・状態・手数0・空き穴使用0へ完全リセット。 | `node --test` ログ |
| **AC-16** | 単体（`tests/logic.test.mjs`） | 現在物理ポーズ基準で優先1（箱入り：即落下→ぶら下がり→最少板→id）および優先2（空き穴行き明示）を正しく返すこと。 | `node --test` ログ |
| **AC-17** | 単体（`tests/physics.test.mjs`, `tests/logic.test.mjs`） | 同一入力操作列を複数回実行したとき、`platePoses`・`events`・`frames` が完全に同一（決定論的）であること。 | `node --test` ログ |
| **AC-18** | 単体・静的（`tests/logic.test.mjs`） | `js/physics.js`・`js/logic.js`・`js/geometry.js` が DOM 非依存で Node 実行でき、イベント列＆フレーム列を返すこと。 | `node --test`＋`grep` |
| **AC-19** | 単体（`tests/physics.test.mjs`） | `tests/physics.test.mjs` が支点回転・衝突停止・落下乗っかり・傾き/滑り・連鎖落下・消失・初期重なり非爆発・`free` 非残存・決定論性を網羅し全 PASS。 | `node --test` ログ |
| **AC-20** | 結合（`tests/stages.test.mjs`） | 同梱40ステージ全件で物理込み `verifySolution(stage)` が `ok === true, bufferUsedCount === 0`（空き穴0回クリア）であること。 | `node --test` ログ |
| **AC-21** | 結合（`tests/stages.test.mjs`） | 5帯配分・各板2〜6本・空き穴5・総数3の倍数・色別本数3の倍数＝`boxQueue` 一致・隣接異色・全色使用・組数差 `<= 1`（本数差 `<= 3`）。 | `node --test` ログ |
| **AC-22** | 結合（`tests/stages.test.mjs`） | 40面全件 `validateStageGeometry(stage).valid === true`（余白 `>= 18`、距離 `>= 44`、盤面余白 `>= 8`、可視率 `>= 0.15`、形状3種、回転 `bar` のみ）。 | `node --test` ログ |
| **AC-23** | 結合（`tests/stages.test.mjs`） | 3系統レイアウト（`shelf_cascade` / `pendulum_gate` / `bars_weave`）分散、必須 `metrics`（`pivotSwingCount`, `plateLandingCount`, `swingUncoverCount` 等）が5.4節閾値帯内。 | `node --test`＋分布表 |
| **AC-24** | 再現性（`tests/generator.test.mjs`） | 同一シード（例：`--seed 12345 --band 1 --limit 2`）再実行で出力がバイト完全一致（`GENERATOR_META` に時刻・`elapsedMs` 不含）。 | `node --test` / `shasum` |
| **AC-25** | 静的確認 | `js/geometry.js`・`js/physics.js` が単一実装され、生成・本体・テストから import 共用（二重実装ゼロ）。 | `grep` / import 確認 |
| **AC-26** | ブラウザ実測（QA） | 純 CSS＋インライン SVG＋Lucide SVG のみで、ロイヤルコバルト背景・ゴールド二重枠・リベット・3Dキャンディボタン・リボン・光沢ドームネジ＋空きネジ穴を実装。 | スマホ・PC スクショ＋DOM/CSS |
| **AC-27** | ブラウザ実測（QA） | 進捗バー・リアルタイム星予報ゲージ（`calcStars` 一致）・コンボ／物理状態バッジ・支点ヒンジリング・パーティクル／ポップアップが動作。 | 操作ログ＋スクショ |
| **AC-28** | ブラウザ実測（QA） | 半透明ゴースト表示廃止（`#layer-ghosts` / `.screw-ghost` DOM 非存在）。`isScrewCovered === true` のネジはノード・`aria-label`・色・記号が DOM 上に存在せず、`false` 遷移時に初めて表示・操作可能化。 | DOM 検査＋解放前後スクショ・操作ログ |
| **AC-29** | ブラウザ実測（QA） | `.plate-path { pointer-events: none; }` 適用、重なり・回転後の板パスおよび背景落下中（`#layer-falling`）の離脱プレートで露出ネジのタップが遮蔽されないこと。 | CSS＋実ブラウザヒットテスト |
| **AC-30** | ブラウザ実測（QA） | ステージ番号・残・手・ベスト、箱2・予告3・空き穴5、操作ボタン全種の表示・動作。 | スクショ・動作ログ |
| **AC-31** | ブラウザ実測（QA） | 詰みモーダル・クリアモーダル（星1〜3・ステージ40終端無効化）・40面ステージ選択（未解放選択不可）動作。 | スクショ・動作ログ |
| **AC-32** | ブラウザ実測（QA） | 通常時 `localStorage` 永続化（進行・ベスト・ミュート・記号）、例外モック時メモリ保持・破損JSON安全フォールバック。 | 実測ログ・Consoleエラー0 |
| **AC-33** | ブラウザ実測（QA） | `390×844`・`1280×800`（＋`1280×720`）で崩れなし・`scrollHeight <= innerHeight`・横スクロールなし。 | 寸法実測値＋スクショ |
| **AC-34** | ブラウザ実測（QA） | `390×844` プレイ画面上の全ネジ `.screw-hit`・操作ボタンが `getBoundingClientRect()` 幅・高 `>= 44px`（理論値 `44.98px`）。 | 計測値一覧ログ |
| **AC-35** | ブラウザ実測（QA） | ①`fallen` 板が `#layer-falling` で自然落下継続し下層露出ネジを完了前に即タップ可、②先行演出（箱完成・補充・連鎖・揺れ/着地）中の別有効ネジタップが `animGen`＋`flushPendingAnimation()` で確定同期・即処理、③同一ネジ連打・クリア/詰み確定後入力で二重加算・不整合ゼロ、④Undo/やり直し/ヒント/ステージ選択が演出中から即時応答。 | 連続タップ・連打・確定後入力・演出中ボタン操作ログ |
| **AC-36** | ブラウザ実測（QA） | `prefers-reduced-motion: reduce` の `!important` リセットと JS 短縮（`#layer-falling` クローン・パーティクル・出現アニメ省略）が機能し即時操作応答が破綻しないこと。 | CSS＋エミュレーションログ |
| **AC-37** | ブラウザ実測（QA） | 1.2節コントラスト比（最低文字 `4.95:1`, UI `3.68:1`）と7色パレット準拠、記号切替 ON で露出ネジ・箱・予告箱に単色 SVG 記号表示（非表示の覆われネジは DOM 上に記号も出力しない）。 | OFF/ON 比較スクショ＋DOM 検査 |
| **AC-38** | ブラウザ実測（QA） | 外部音源0件、WebAudio 8種合成・コンボ音程シフト・ミュート保存、`navigator.vibrate` 安全ガードでエラー0。 | ネットワーク0・Console0 |
| **AC-39** | 視覚証跡（QA） | ①初期（覆われたネジ非表示確認含む）、②ぶら下がり（`hanging`＋ヒンジリング）、③乗っかり（`resting`）、④クリアモーダル、⑤PC `1280×800`（＋スマホ `390×844`）の全スクショ取得。 | `docs/qa-log.md` 画像証跡 |
| **AC-40** | 静的・配信確認 | vanilla HTML/CSS/JS（ES Modules）のみ、外部素材・CDN・フォント・Canvas・外部物理エンジン・広告・課金・ランキング等ゼロ、相対パス配信可。 | ファイル一覧・`grep`・HTTP 確認 |
| **AC-41** | セキュリティ・衛生 | 外部API・個人情報・シークレット・個人絶対パス・TODO/FIXME・`console.log`・XSS リスクなし、Console エラー0。 | `grep`・Console・`docs/review.md` |
| **AC-42** | 運用・文書 | `README.md` 必須3項目、単一ライター遵守、無承認削除なし、完了前判定（v3）通過後は**ローカルコミットのみで停止**し `git push` 未実行（ユーザー確認待ち・ES-01）。 | `README.md`・`git status/diff`・`gate-log.md`・リモート未 push 確認 |

---

## 9. 実装ステップ（工程3：開発者向け v3 実行手順）

> 不変ファイル（`js/physics.js`・`js/stages.js`・`tools/generate-stages.mjs`・`js/geometry.js`・`js/logic.js`）のコア仕様・40ステージデータは変更しない。

1. **`index.html` 更新**：`<g id="layer-ghosts"></g>` を削除し、`<g id="layer-plates"></g>` の直後・`<g id="layer-hinges"></g>` の直前に `<g id="layer-falling" class="falling-layer" pointer-events="none"></g>` を追加。
2. **`style.css` 更新**：`.screw-ghost` / `.screw-ghost .screw-ring` を削除し、`.falling-layer` を `pointer-events: none;` 指定へ追加。新規露出ネジ用 `@keyframes screw-reveal`（`160ms`、`.screw-node.is-revealed .screw-visual`）を追加し、`prefers-reduced-motion: reduce`（`!important`）で即無効化されることを確認。
3. **`js/main.js` 改訂（覆われネジ完全非表示＋非ブロッキング演出）**：
   - `dom.layerGhosts` 削除・`dom.layerFalling` 追加。
   - `createScrewVisual(colorIndex)`・`createScrewNode(screw)` から `covered` 引数・ゴースト分岐を削除。
   - `renderBoard()` で `isScrewCovered(screw, activePlates, viewState.platePoses) === true` のネジはノード生成自体をスキップ（`coveredScrews` 配列と `#layer-ghosts` 描画ループを完全削除）。`prevVisibleScrewIds` 差分で新規露出ネジにのみ `.is-revealed` を付与（`reduced-motion` 時はスキップ）。
   - `spawnFallingPlateAnim(plate, startPose, frames, durationMs)` を新設し、ネジ・`role="button"`・`data-screw-id` を含まない視覚専用クローンを `#layer-falling` に追加、独立 RAF＋安全タイマー＋`finished` 二重実行防止ガード（`activeFallingCleanups` 登録）で落下完了まで継続・自動除去。
   - `spawnParticles` / `spawnPopup` / `spawnFlyingScrewFx` を `#layer-fx` 内独立自己完結化（`activeFxCleanups` 登録＋`finished` ガード）。
   - `isAnimating` 全面入力ロックを削除し、`animGen` トークン・`activeSequence`・`flushPendingAnimation()`（`#layer-falling` / `#layer-fx` は保持して `viewState` を `gameState` へ確定同期）・`cancelAllAnimationsAndFx()`（全クリーンアップ実行＋両レイヤー全クリア）を導入。
   - `handleScrewTap()` に `gameState.status !== "playing"` ガードと同一ネジ連打ガード（`!gameState.remainingScrewIds.includes(screwId)`）を追加。有効タップ時は先行演出があれば `flushPendingAnimation()` 後に `tapScrew` 実行、`fallen` 板は `#layer-plates` から即時除去→`#layer-falling` 独立落下へ移譲。
   - `handleUndo()` / `handleRestart()` / `showStageSelectView()` / `loadStage()` から `isAnimating` ガードを削除し、冒頭で `cancelAllAnimationsAndFx()` を実行。`handleHint()` も `isAnimating` ガードを削除し、`activeSequence` 中なら `flushPendingAnimation()` 後にヒント提示。
4. **自動テスト確認（`node --test`）**：既存全テスト（特に `AC-04` の防御的 `blocked (covered)` ガード・`AC-11` の動的覆い判定・`AC-20`〜`AC-24` の40ステージ不変検証）が全 PASS することを確認。
5. **ローカル確認（および必要時の `README.md` 最小追記）**：ローカル HTTP 配信で `#layer-ghosts` / `.screw-ghost` 不在、覆われネジ非表示、`fallen` 板落下中の下層ネジ即タップ、演出中連続タップ・連打・確定後入力・ボタン即時応答、Console エラー0を確認（完了前判定通過後はローカルコミットのみで停止、`git push` は行わない＝ES-01）。

---

## 10. 設計判断・トレードオフ（ADR）

| ADR | 決定内容 | 検討した代替案 | 採用理由・トレードオフ |
|---|---|---|---|
| ADR-01 | 外部物理エンジンを使わず自作決定論的 `js/physics.js` を採用 | Matter.js / Planck.js 導入 | 要件・ブリーフの「外部物理エンジン禁止」および完全決定論・DOM 非依存・軽量配信（GitHub Pages）を満たすため。 |
| ADR-02 | 初期配置で既に重なっている板ペアを `ignorePlateIds` として初期非衝突にする | 全板ペアを常時衝突させる | 織り重なりパズルの性質上、`z` の異なる重なり板を常時衝突させると初手で吹っ飛んで破綻するため。初期非重複ペアのみ自然な衝突・乗っかり・連鎖落下させる。 |
| ADR-03 | `hanging` のポーズを閉形式 `poseFromPivot` で計算する | 支点制約をバネ／反復ソルバーで解く | 支点座標誤差を `0.00px` に保ち、反復発散リスクをゼロにするため。残存ネジ座標のズレも構造的に防げる。 |
| ADR-04 | 広告ゲーム風ロイヤルコバルト×ゴールド真鍮のリッチ UI を採用 | v1 の静かな作業台グレーを維持 | 改訂依頼 v2（`docs/brief.md:269`）の明示指定を最優先としつつ、全53ペア WCAG FAIL=0・`390×844` 無スクロール・外部素材ゼロを維持するため。 |
| ADR-05 | 素朴戦略シミュレーションを `trials = 25` に最適化 | v1 同様 `trials = 50` 固定 | 毎手2D剛体物理を回す負荷に対し、実測で約10〜14秒・再現性・難易度識別のバランスが最適であるため。 |
| ADR-06 | `settlePhysics` 終了時に `free` を必ず `resting` / `fallen` へ確定し Undo スナップショットへ残さない | `free` 中途状態を保存する | Undo 復元直後に勝手に板が落ち直す不整合を完全に防ぎ、100% 決定論的な巻き戻しを保証するため。 |
| ADR-07 | 物理向けレイアウトを `shelf_cascade` / `pendulum_gate` / `bars_weave` の3系統に刷新 | v1 の3系統をそのまま流用 | `shelf_cascade` の下段受け板で落下乗っかり・連鎖落下を構造的に生み出し、全帯で物理指標の面白さを確保するため。 |
| ADR-08 | `GENERATOR_META` に時刻・`elapsedMs` を含めない | 生成時刻を記録する | AC-24 の同一シード・バイト完全一致再現性を維持するため。 |
| ADR-09 | **覆われたネジを DOM 非生成（`#layer-ghosts` 廃止）にし、`js/logic.js` の `blocked` ガードのみ維持する** | CSS `opacity: 0` や `display: none` で隠す | `aria-label`・記号・色・要素存在の事前漏洩を完全にゼロにしつつ、純粋ロジックの防御的仕様・単体テスト互換を守るため。 |
| ADR-10 | **`#layer-falling` 独立背景落下＋`animGen` トークン＋`flushPendingAnimation()` を採用し全面入力ロックを廃止する** | 全演出完了待ちロック維持／先行演出を即破棄消去 | 落下中・演出中でも待ち時間ゼロで次の有効なネジを外せる爽快感と、落下中の板が後続タップで途中消去されない視覚品質・状態決定論性を両立するため。 |

---

## 11. セキュリティチェックリスト・完了定義

- [x] ハードコードされたシークレットや認証情報を含まない設計
- [x] 外部 API 通信・外部 CDN・外部フォント・外部素材・外部物理エンジン・個人情報収集なし
- [x] システム境界での入力検証（`localStorage` JSON 読込の型・値域検証、CLI 引数バリデーション）
- [x] XSS 防止（動的文字列は `textContent` / `setAttribute`、`innerHTML` 非連結）
- [x] ローカル絶対パス・TODO・デバッグログ残存を実装コードへ混入させない設計
- [x] `.plate-path` / `.falling-layer` / `.fx-layer` に `pointer-events: none;` 必須・`<svg role="group">`・`prefers-reduced-motion`（`!important`）明記
- [x] 覆われたネジ（`isScrewCovered === true`）の DOM 非生成・`#layer-ghosts`/`.screw-ghost` 廃止・事前漏洩ゼロ明記
- [x] 全面入力ロック廃止・`#layer-falling` 独立落下・`animGen`＋`flushPendingAnimation()`・同一ネジ連打／確定後ガード・演出中ボタン即時応答明記
- [x] v3 不変範囲（`js/physics.js`・`js/stages.js`・`tools/generate-stages.mjs`）および ES-01（`git push` 未承認・ローカルコミット停止）明記
- [x] 全実装ステップ（9節）がファイルパス・関数名付きで実行可能
- [x] `AC-01`〜`AC-42` 全42行が1行1IDで完全展開され v3 要件と完全同期
- [x] ES-05 未決事項ゼロ
