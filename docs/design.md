# 設計書 — ねじはずし工房

> 工程2（設計）の成果物。工程3（実装）・工程4（検証）・工程5（レビュー）の唯一の設計正本とする。

## 前提

### 読込済み入力ファイル
作業開始前に列挙し全文を確認したファイル（すべて `/Volumes/RHSSD/02_開発/neji` 内）：
- `.agents/agents/architect.md`
- `.agents/skills/frontend-design/SKILL.md`
- `.agents/skills/multi-agent-development/SKILL.md`
- `docs/requirements.md`（工程1承認済み・412行）
- `docs/brief.md`（依頼ブリーフ正本・262行）
- `docs/gate-log.md`（ゲート1自動承認記録・66行）

### 確定済み前提（`docs/requirements.md` より）
- 正式タイトル：**「ねじはずし工房」**。既存ゲームの名称・見た目をコピーしないオリジナル作品。
- 技術構成：vanilla HTML / CSS / JS（ES Modules）のみ。ビルド工程・フレームワーク・外部素材・外部フォント CDN・Canvas・物理エンジン・実行時ランダム生成なし。
- 描画は SVG、効果音は WebAudio 合成、データ保存は `localStorage` のみ（`try/catch` 保護＋メモリフォールバック）。外部 API・個人情報収集なし。
- 覆い判定・幾何計算は `js/geometry.js` の単一モジュールに集約し、生成スクリプト・ゲーム本体・テストのすべてで共用する（二重実装禁止）。
- `js/logic.js` および `js/geometry.js` は DOM / ブラウザ API 非依存とし、Node 標準テストランナー（`node --test`）で直接実行可能にする。
- 全40ステージ（5帯構成）、全ステージでネジ数は3の倍数・空き穴は5個・各板2〜6本・ネジ1本＝板1枚・板形状3種（角丸長方形・棒状・L字、回転は棒状のみ）。
- 不可逆操作（GitHub リポジトリ作成・`git push`・GitHub Pages 公開）は ES-01 として完了前判定後に人間承認待ちで停止する。
- 削除対象ファイルはなし（ES-02）。

## 決めたこと

`docs/requirements.md:42-58` の設計委任15項目およびゲート1申し送り事項を、以下の通り客観的な数値・規則としてすべて確定した。

1. **難易度指標の採用閾値**：Node によるインメモリ試行生成（全5帯 × 3系統レイアウト、各帯実測済）を根拠に、Band 1〜5 の採用閾値表を確定（4.4節）。Band 1〜5 すべてで40ステージ生成可能（試行実測：`minDead=0` 時は帯合計 `178ms`・実測総経過 `181ms`、B4/B5 を `minDead=0.04` 強化時は B1〜B3 `69ms`＋B4 `422ms`＋B5 `110ms`＝帯目安合計 `601ms`［B4+B5 小計 `532ms`］で 40/40 達成）。
2. **素朴戦略シミュレーション実行パラメータ**：PRNG `mulberry32`、シミュレーションシード `stageSeed ^ 0x5A5A5A5A`、候補あたり `N = 50` 回、最大ステップ `screwCount + 2`、連鎖ガード `100` 回。
3. **星1〜3の評価閾値**：空き穴使用回数 `bufferUsedCount` ベースで **`0回 = 星3`、`1〜3回 = 星2`、`4回以上 = 星1`**（全40ステージで解の一例＝空き穴0回クリア＝星3が数学的に保証済み）。
4. **カラーパレット HEX 値とコントラスト比**：AI 定番ルック（クリーム＋テラコッタ、黒＋蛍光1点）を避けたオリジナル「工房の製図作業台ブルーグレー」テーマ（名前付きベース6色）＋木・金属板5色＋色覚多様性配慮の7色ネジ／箱パレットを確定。WCAG 相対輝度計算により全ペア実測済み（通常文字 `>= 4.77:1`、ネジ前景色 `>= 4.92:1`、UI境界 `>= 3.31:1`、ネジ縁 `>= 3.10:1`）。
5. **色に対応する記号セット**：7色重複なしの幾何記号（0:`●`丸, 1:`▲`三角, 2:`◆`ダイヤ, 3:`■`四角, 4:`★`星, 5:`✚`十字, 6:`▼`逆三角）。OS のカラー絵文字化を防ぐため SVG 幾何パスで単色描画する。
6. **記号表示切替状態の永続化**：`localStorage`（キー `neji_kobo_save_v1` の `showSymbols: boolean`、初期値 `false`）にミュート設定と併せて保存する。
7. **SVG `viewBox` 寸法と幾何パラメータ**：`viewBox="0 0 360 450"`、`BOARD_MARGIN = 8`、`SCREW_VISUAL_RADIUS = 13`、`SCREW_HIT_RADIUS = 22`（直径 `44`）、`SCREW_MIN_DIST = 44`、`SCREW_EDGE_MARGIN = 18`、板の完全隠蔽禁止基準は `10×10` グリッドサンプリング可視率 `>= 0.15`。`390×844` 実描画時（盤面枠線 `2px×2` 差引後 `370×464`）のタップ領域は **`45.22px × 45.22px`（>= 44px）**。
8. **レイアウト型3系統の具体仕様と分散方針**：`bars_weave`（棒の織り重ね）・`frame_stack`（L字＋枠組み積層）・`scattered_layers`（混在散在積層）を定義し、各帯で `(acceptedIndex + bandIndex) % 3` でローテーション割当（40ステージ全体で 13 / 14 / 13 前後の均等分散）。
9. **色ごとの本数偏り許容範囲**：総組数 `G = totalScrews / 3`、色数 `C` に対し、各色の組数を `floor(G / C)` または `ceil(G / C)` に制約する（**組数差 `<= 1`、本数差 `<= 3`**）。
10. **生成スクリプト CLI インターフェース**：`node tools/generate-stages.mjs [--seed <uint32>] [--out <path>] [--trials <int>] [--band <1-5|all>] [--limit <int>]`（デフォルト：`--seed 20261227 --out js/stages.js --trials 50 --band all`）。
11. **補助モジュール分割の要否**：要件の基本構成（`index.html`, `style.css`, `js/main.js`, `js/logic.js`, `js/geometry.js`, `js/stages.js`, `tools/generate-stages.mjs`, `tests/`）をそのまま採用し、過度なファイル分割は行わない。色・記号定義は `js/main.js` の定数（必要に応じ `js/logic.js` が色インデックス `0..6` のみを扱うため UI 定数をロジックへ持ち込まない）に置き、`localStorage`・WebAudio・振動は `js/main.js` 内の独立セクション関数として整理する。
12. **ステージ解放・自己ベスト更新の細則**：初期解放はステージ1のみ（`unlockedMax = 1`）。ステージ `k` クリア時に `unlockedMax = Math.max(unlockedMax, Math.min(40, k + 1))`。自己ベストは `bestMoves = Math.min(prev, moves)`、`bestStars = Math.max(prev, stars)` で独立に最良値を更新する。**最終ステージ40クリア時**の「次のステージ」ボタンは `disabled` かつ `aria-disabled="true"`、ラベル「全ステージ完了」として表示し、レイアウト安定と到達通知を両立させる。
13. **アニメーション詳細**：通常時（ネジ回転飛翔 `340ms`、板落下 `520ms`、箱完成 `360ms`、箱補充 `240ms`、拒否シェイク `300ms`）および `prefers-reduced-motion: reduce` 時の短縮・停止仕様（メディアクエリ内 `!important` 必須）＋入力ロック安全解除タイマーを確定（6.2節）。
14. **ヒントのタイブレーク規則**：優先1（箱入り）は「その1本で板が落ちるネジ」優先 → 所属板の残りネジ最少 → `screw.id` 昇順。優先2（空き穴行き）は「残りネジ最少の板」→ `plate.z` 降順（上の板優先）→ `plate.id` 昇順 → `screw.id` 昇順。
15. **WebAudio 効果音および振動パターン**：6種（ネジ回転・箱入り・箱完成・板落下・ブロック・クリア）の合成レシピと `navigator.vibrate` 短時間パターンを確定（6.3節）。
16. **PC検証サイズ（AC-26）**：`1280×720` および `1280×800` を PC 標準検証サイズとし、スマホ縦画面 `390×844` を最優先基準とする（参考確認 `360×740`）。PC（`min-width: 900px`）では左操作パネル＋右盤面の2カラムで `1280×720` でも1画面無スクロール＆大盤面を実現する。

## 決めていないこと（未決事項）

### 工程2→工程3の進行を止める解消必須の未決事項（ES-05）
- **なし（0件）**。要件書の設計委任15項目・ゲート1申し送り事項はすべて本書で客観値・規則として確定済み。

### 完了前判定後に人間が判断する事項（ES-01・工程2→3は非ブロック）
- GitHub リポジトリ作成、`git push`、GitHub Pages 公開の実行可否（リポジトリ名・公開設定を含む）。ローカル完了前判定の通過後、指揮者が停止して人間の明示承認を待つ。

---

## 概要

「ねじはずし工房」を、ビルド不要の vanilla HTML / CSS / ES Modules 静的 Web アプリとして設計する。盤面の幾何・覆い判定を単一モジュール `js/geometry.js` に集約し、状態遷移をイベント列として返す純粋ロジック `js/logic.js` と、SVG 描画・アニメーション・入力ロック・WebAudio・振動・`localStorage` を担う `js/main.js` に明確に分離する。

---

## 1. 画面構成・デザインシステム（`frontend-design` 2パス方式）

### 1.1 題材の特定
- **対象（題材）**：木と金属の手仕事パズル工房「ねじはずし工房」。温かみある木板・金属板を、落ち着いた製図作業台（ブルーグレーのカッティングマット＆ホーロー塗装の部品トレー）の上に並べて分解する触覚的なパズル体験。
- **読者（利用者）**：スマホ縦画面で通勤・すきま時間に遊ぶ一般プレイヤー（色覚多様性のある利用者、音・動きを抑えたい利用者を含む）。PC ブラウザ利用者も含む。
- **画面の主な役割**：
  1. **プレイ画面（主役）**：1画面無スクロールで「上部の箱2個＋予告3個」「中央の木・金属板と色付きネジの SVG 盤面」「下部の空き穴5個」「操作バー」を迷いなく操作させる。
  2. **ステージ選択画面**：全40ステージの進捗（クリア済み・解放済み・未解放）と自己ベスト（最少手数・星）を一望し、遊べるステージへ即移動させる。
  3. **モーダル（クリア／詰み）**：状態に応じた次の1手（次ステージ／もう一度／1手戻す／やり直す／ステージ選択）を明瞭に提示する。

### 1.2 パス1：設計計画

#### Color（名前付きベース6色＋板素材5色＋ネジ7色）
AI 定番ルック（クリーム `#F4F1EA`＋テラコッタ `#D97757`、黒 `#0B0B0B`＋蛍光1点）を完全に排し、**明るい工房の製図作業台ブルーグレー**を基調とする。

##### ベースパレット（6色・名前付きトークン）
| トークン名（CSS変数） | 名称 | HEX | 用途 |
|---|---|---|---|
| `--color-workbench` | 作業台ブルーグレー | `#DCE4E6` | ページ全体背景・外枠 |
| `--color-enamel` | ホーロー白 | `#F2F5F6` | ヘッダー、箱トレー、ボタン面、モーダル面 |
| `--color-mat` | 作業マット灰青 | `#C5D0D4` | SVG 盤面背景（掘り込み領域）、空き穴スロット地 |
| `--color-iron-ink` | 鉄黒インク | `#1B282E` | 主テキスト、重要数値、フォーカスリング補強、板外縁 |
| `--color-steel-muted` | スチール灰 | `#3A4F57` | 補助ラベル、残りネジ・手数の見出し、非強調アイコン |
| `--color-brass-deep` | 焼き真鍮 | `#8A5600` | 主要アクセント（アクティブ枠、解放バッジ文字、リンク／プライマリボタン背景） |

##### 状態・境界・板素材トークン
| トークン名 | HEX | 用途 |
|---|---|---|
| `--color-border-strong` | `#5B7078` | ボタン枠、トレー枠、盤面枠、区切り線 |
| `--color-brass-bright` | `#C98A12` | 星の塗りつぶし、ヒント発光リング（上に文字を置く場合は `#1B282E`） |
| `--color-danger` | `#A6261E` | 詰み通知、覆われタップ拒否トースト |
| `--color-success` | `#0F6B54` | クリア強調、箱完成リング |
| `--plate-light-wood` | `#C49A6C` | 板テクスチャ：ブナ／ヒノキ（木目 SVG `<pattern>` 重畳） |
| `--plate-mid-wood` | `#9E7044` | 板テクスチャ：ケヤキ／オーク（木目 SVG `<pattern>` 重畳） |
| `--plate-dark-wood` | `#6E4B2E` | 板テクスチャ：ウォルナット（暗板。内縁ハイライト `#F2F5F6`） |
| `--plate-metal` | `#8F9CA3` | 板テクスチャ：ブラッシュアルミ（ヘアライン `<pattern>` 重畳） |
| `--plate-slate` | `#5A6B75` | 板テクスチャ：スレート鋼（ヘアライン `<pattern>` 重畳） |

##### 色覚多様性配慮 7色ネジ・箱パレット＋記号セット（Okabe-Ito 系ベース高識別調整）
| 色ID | 識別名 | 日本語名 | 塗り (`fill`) | 記号・文字色 (`fg`) | 濃い縁取り (`rim`) | 記号（SVG単色描画） |
|---|---|---|---|---|---|---|
| `0` | `red` | 朱赤 | `#D1362A` | `#FFFFFF` | `#7A1B14` | `●`（塗り円） |
| `1` | `blue` | 藍青 | `#0066B3` | `#FFFFFF` | `#003B6B` | `▲`（上三角） |
| `2` | `amber` | 山吹 | `#E5A100` | `#1B282E` | `#6E4A00` | `◆`（ひし形） |
| `3` | `teal` | 青磁 | `#007A5E` | `#FFFFFF` | `#004636` | `■`（正方形） |
| `4` | `violet` | 菫 | `#7B3F9E` | `#FFFFFF` | `#492161` | `★`（五芒星） |
| `5` | `pink` | 紅梅 | `#C23678` | `#FFFFFF` | `#731A44` | `✚`（太十字） |
| `6` | `slate` | 鉄灰 | `#374957` | `#FFFFFF` | `#1B282E` | `▼`（下三角） |

> 色覚特性（P型・D型・T型）配慮：赤(`red`)と緑(`teal`)は青味を強めた青磁色＋明度差＋`●`/`■`で分離し、黄(`amber`)と赤・緑は高明度＋暗前景色＋`◆`で明確に分離。さらに全色へ濃い `rim` 縁取りを付与し、板色に関わらず輪郭を維持する。

##### WCAG コントラスト比算出表（`node -e` 相対輝度計算による実測値）
| ペア（前景 vs 背景） | HEX ペア | 実測コントラスト比 | 基準 | 判定 |
|---|---|---|---|---|
| `--color-iron-ink` vs `--color-workbench` | `#1B282E` vs `#DCE4E6` | **11.72:1** | >= 4.5:1 | PASS |
| `--color-iron-ink` vs `--color-enamel` | `#1B282E` vs `#F2F5F6` | **13.79:1** | >= 4.5:1 | PASS |
| `--color-iron-ink` vs `--color-mat` | `#1B282E` vs `#C5D0D4` | **9.61:1** | >= 4.5:1 | PASS |
| `--color-steel-muted` vs `--color-workbench` | `#3A4F57` vs `#DCE4E6` | **6.68:1** | >= 4.5:1 | PASS |
| `--color-steel-muted` vs `--color-enamel` | `#3A4F57` vs `#F2F5F6` | **7.87:1** | >= 4.5:1 | PASS |
| `--color-steel-muted` vs `--color-mat` | `#3A4F57` vs `#C5D0D4` | **5.48:1** | >= 4.5:1 | PASS |
| `--color-border-strong` vs `--color-workbench` | `#5B7078` vs `#DCE4E6` | **4.04:1** | >= 3.0:1 (UI/境界) | PASS |
| `--color-border-strong` vs `--color-enamel` | `#5B7078` vs `#F2F5F6` | **4.75:1** | >= 3.0:1 (UI/境界) | PASS |
| `--color-border-strong` vs `--color-mat` | `#5B7078` vs `#C5D0D4` | **3.31:1** | >= 3.0:1 (UI/境界) | PASS |
| `--color-brass-deep` vs `--color-workbench` | `#8A5600` vs `#DCE4E6` | **4.77:1** | >= 4.5:1 | PASS |
| `--color-brass-deep` vs `--color-enamel` | `#8A5600` vs `#F2F5F6` | **5.62:1** | >= 4.5:1 | PASS |
| `#FFFFFF` vs `--color-brass-deep` | `#FFFFFF` vs `#8A5600` | **6.16:1** | >= 4.5:1 | PASS |
| `--color-iron-ink` vs `--color-brass-bright` | `#1B282E` vs `#C98A12` | **5.13:1** | >= 4.5:1 | PASS |
| `--color-danger` vs `--color-enamel` | `#A6261E` vs `#F2F5F6` | **6.57:1** | >= 4.5:1 | PASS |
| `#FFFFFF` vs `--color-danger` | `#FFFFFF` vs `#A6261E` | **7.20:1** | >= 4.5:1 | PASS |
| `--color-success` vs `--color-enamel` | `#0F6B54` vs `#F2F5F6` | **5.90:1** | >= 4.5:1 | PASS |
| `#FFFFFF` vs `--color-success` | `#FFFFFF` vs `#0F6B54` | **6.46:1** | >= 4.5:1 | PASS |
| `red` 記号 `#FFFFFF` vs `#D1362A` | `#FFFFFF` vs `#D1362A` | **4.92:1** | >= 4.5:1 | PASS |
| `blue` 記号 `#FFFFFF` vs `#0066B3` | `#FFFFFF` vs `#0066B3` | **5.91:1** | >= 4.5:1 | PASS |
| `amber` 記号 `#1B282E` vs `#E5A100` | `#1B282E` vs `#E5A100` | **6.79:1** | >= 4.5:1 | PASS |
| `teal` 記号 `#FFFFFF` vs `#007A5E` | `#FFFFFF` vs `#007A5E` | **5.32:1** | >= 4.5:1 | PASS |
| `violet` 記号 `#FFFFFF` vs `#7B3F9E` | `#FFFFFF` vs `#7B3F9E` | **6.89:1** | >= 4.5:1 | PASS |
| `pink` 記号 `#FFFFFF` vs `#C23678` | `#FFFFFF` vs `#C23678` | **5.13:1** | >= 4.5:1 | PASS |
| `slate` 記号 `#FFFFFF` vs `#374957` | `#FFFFFF` vs `#374957` | **9.32:1** | >= 4.5:1 | PASS |
| `amber` 縁 `#6E4A00` vs 明るい木板 `#C49A6C` | `#6E4A00` vs `#C49A6C` | **3.10:1** | >= 3.0:1 (UI/境界) | PASS |
| 他6色の縁 vs 明るい木板 `#C49A6C` | 最低 `red` `#7A1B14` | **4.10〜5.89:1** | >= 3.0:1 (UI/境界) | PASS |
| 板外縁 `#233038` vs 作業マット `#C5D0D4` | `#233038` vs `#C5D0D4` | **8.60:1** | >= 3.0:1 (UI/境界) | PASS |
| 暗板内縁ハイライト `#F2F5F6` vs `#6E4B2E` | `#F2F5F6` vs `#6E4B2E` | **7.08:1** | >= 3.0:1 (UI/境界) | PASS |

- 最低コントラスト比（通常文字／記号）：**4.77:1**（`--color-brass-deep` on `--color-workbench`）
- 最低コントラスト比（UI境界／縁）：**3.10:1**（`amber` 縁 vs 明るい木板）

#### Type（書体・階梯・禁止癖）
- **書体**：外部 CDN 不使用。1書体ファミリー（システム日本語サンセリフ）：
  `"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "BIZ UDPGothic", "Noto Sans JP", system-ui, -apple-system, sans-serif`
- **数字表現**：ステージ番号・残りネジ数・手数・自己ベストに `font-variant-numeric: tabular-nums;` を適用し、桁変動時のレイアウト揺れを防止する。
- **サイズ階梯**（8pt/4pt リズム）：
  - モーダル見出し / アプリ名：`20px` / `line-height: 1.3` / `font-weight: 700`
  - ステージ番号・主要数値：`16px` / `line-height: 1.2` / `font-weight: 700`
  - 操作ボタン・本文：`14px` / `line-height: 1.4` / `font-weight: 600`（ボタン）／`400`（説明）
  - 補助ラベル（残り・手数・ベスト・予告見出し）：`11px` / `line-height: 1.2` / `font-weight: 500`
- **回避する癖**：見出し1語だけの別色強調、ALL CAPS ラベル、不要な eyebrow の積み重ね、ボタン末尾の無意識な `→` 付与を行わない。

#### Layout（1文コンセプト・ASCII ワイヤーフレーム・8pt グリッド・1画面無スクロール計算）
- **1文コンセプト**：「製図作業台のマット上に木と金属の板だけを大きく据え、上部に収集箱・下部に一時穴と道具を最小限の余白で配置し、一目で分解順を読める工房ビュー。」
- **揃え方針**：ヘッダーと操作バーは両端揃え（`space-between`）、数値ラベルは中央揃え、モーダル本文は中央揃え、ステージ一覧カードはグリッド等幅。
- **余白・角丸・影の階層（8pt グリッド）**：
  - 余白：`8 / 16 / 24 / 32px`（プレイ画面内の密な箇所のみ最小 `8px`）
  - 角丸階層：小（ボタン・空き穴スロット）`8px`、中（箱・パネル・板角丸）`12px`、大（盤面枠・モーダル）`16px`、丸（ネジ・アイコンボタン）`9999px`
  - 影階層：トレー（低 `0 1px 2px rgba(27,40,46,.10)`）、板（中 SVG `drop-shadow` z に応じた2段階相当）、モーダル（高 `0 12px 32px rgba(27,40,46,.28)`）

##### スマホ縦画面（`390×844`）ワイヤーフレーム（1カラム・無スクロール）
```text
┌──────────────────────────────────────┐  0px
│ [<]  S01  残12  手0  ★3/12  [記][音] │  44px  (header: 1行コンパクト)
├──────────────────────────────────────┤  +8px gap
│ [  箱1 (● 1/3)  ] [  箱2 (▲ 0/3)  ] │  80px  (box-area: 箱2個 + 右下に予告3個)
│                  次: [◆][■][★]       │
├──────────────────────────────────────┤  +8px gap
│ ╭──────────────────────────────────╮ │
│ │   ╔══════════════════════╗       │ │
│ │   ║  木・金属の板とネジ   ║       │ │  468px (board-area: flex:1, SVG 360x450)
│ │   ║  (ゴースト表示対応)   ║       │ │
│ │   ╚══════════════════════╝       │ │
│ ╰──────────────────────────────────╯ │
├──────────────────────────────────────┤  +8px gap
│  [   理由メッセージ / ヒント表示   ] │  24px  (toast-slot: 固定高でガタつき防止)
├──────────────────────────────────────┤  +8px gap
│   ( )   ( )   ( )   ( )   ( )        │  58px  (buffer-area: 空き穴5個)
├──────────────────────────────────────┤  +8px gap
│ [ 戻す ]    [ ヒント ]    [ やり直 ] │  48px  (action-bar: 各高44px以上)
└──────────────────────────────────────┘  +16px bottom padding/safe-area
```

**高さ配分計算（`390×844` 基準）**：
- `padding-top`: `8px`（または `env(safe-area-inset-top)`）
- `header`: `44px`
- `box-area`: `80px`
- `board-area`（目標）: `468px`（最小保証幅 `374px` の比率 `450/360 = 1.25` → `374 × 467.5px`）
- `toast-slot`: `24px`
- `buffer-area`: `58px`
- `action-bar`: `48px`
- `gap`（5箇所 × `8px`）: `40px`
- `padding-bottom`: `16px`（または `env(safe-area-inset-bottom)`）
- **合計**：`8 + 44 + 80 + 468 + 24 + 58 + 48 + 40 + 16 = 786px <= 844px`（余裕 `58px`！）
- さらに小型端末（例：`390×780`、`360×740`）でも `height: 100dvh; overflow: hidden;` ＋ `board-area { flex: 1 1 0; min-height: 0; }` のため、SVG 盤面のみが比率維持で自動縮小し、**スクロールは絶対に発生しない**（`scrollHeight <= clientHeight`）。
- 補助CSS：`height: 100svh; height: 100dvh;` の順で記述し、旧環境フォールバックも確保する。

##### PC幅（`1280×800` / `1280×720`）ワイヤーフレーム（2カラム・無スクロール）
`min-width: 900px` で CSS Grid 2カラムに切替（左操作カラム `340px` ＋ 右 SVG 盤面 `flex`、全体 `max-width: 1120px; margin: 0 auto; height: 100dvh; overflow: hidden;`）：
```text
┌────────────────────────────────────────────────────────────────────┐
│  ねじはずし工房  |  ステージ 01  |  残12  手0  ベスト:12 ★3  [記][音][一覧] │  56px
├──────────────────────────┬─────────────────────────────────────────┤
│  いま集めている箱        │  ╭───────────────────────────────────╮  │
│  [ 箱1: ● 1/3 ][ 箱2 ]  │  │                                   │  │
│  つぎの箱: [◆][■][★]    │  │     SVG 盤面 (360 × 450)          │  │  ~620px
│                          │  │     (高さに合わせて大きく表示)     │  │
│  空き穴 (5)              │  │                                   │  │
│  ( ) ( ) ( ) ( ) ( )     │  ╰───────────────────────────────────╯  │
│                          │                                         │
│  [ 理由 / ヒント固定枠 ] │                                         │
│  [戻す] [ヒント] [やり直]│                                         │
└──────────────────────────┴─────────────────────────────────────────┘
```
`1280×720` でもヘッダー `56px`＋上下余白 `32px`＋盤面枠最大 `632px` となり、**`scrollHeight <= clientHeight` を余裕で満たしつつ、盤面がスマホの約1.3倍の大きさで快適に遊べる**。

##### タップ領域 44px 以上の数学的保証（AC-27）
- SVG 論理座標系：`viewBox="0 0 360 450"`
- ネジの視覚半径：`SCREW_VISUAL_RADIUS = 13`（直径 `26` SVG単位）
- ネジの透明タップ領域：`<circle class="screw-hit" r="22" />`（直径 **`44` SVG単位**）
- 隣り合うネジの中心間最小距離：`SCREW_MIN_DIST = 44` SVG単位 → 隣接ネジのヒット円同士が重ならない。
- **`390×844` スマホ縦画面での実描画サイズ計算**：
  - 盤面コンテナ左右パディング：各 `8px` → 幅 `390 - 16 = 374px`
  - 盤面コンテナ高さ：最大 `468px`（上記の通り合計 `786px <= 844px` で `468px` 以上を確保可能。SVG 枠線 `2px × 2 = 4px` 差し引き後 `370 × 464px`）
  - 描画スケール：`scale = Math.min(370 / 360, 464 / 450) = Math.min(1.0278, 1.0311) = 1.0278 px / SVG単位`
  - **ネジのタップ領域実描画サイズ**：`44 × 1.0278 = 45.22px × 45.22px >= 44px` ✅
  - **参考：`360px` 幅端末での計算**：SVG 左右枠線 `1px×2` のみでも内側幅 `358px` となり `44 × 358 / 360 = 43.76px < 44px`、パディング `4px×2`＋枠線 `1px×2` では内側幅 `350px` となり `44 × 350 / 360 = 42.78px < 44px` となる。したがって、44px 以上保証の主基準は最優先幅 **`390×844` 以上**（`45.22px × 45.22px`）とし、`360px` 幅端末でも `44.00px` を維持するため **`@media (max-width: 389px)` では盤面コンテナの左右パディング・SVG 左右枠線をともに `0px`**（内側幅 `360px` → `scale = 1.000` → `44.00px × 44.00px >= 44px`）に設定する。
- 操作ボタン（ヘッダー小アイコンボタン含む）：すべて `min-width: 44px; min-height: 44px;` を CSS で保証する。

#### Icon（Lucide インライン SVG 一覧・絵文字禁止）
すべて `viewBox="0 0 24 24"`, `width="20"` または `"24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`、`aria-hidden="true"`（ボタン側で `aria-label` 付与）。
| 用途 | Lucide アイコン名 |
|---|---|
| ステージ選択／一覧戻る | `layout-grid` / `chevron-left` |
| 1手戻す（Undo） | `undo-2` |
| 最初からやり直す | `rotate-ccw` |
| ヒント | `lightbulb` |
| 音声 ON / ミュート OFF | `volume-2` / `volume-x` |
| 記号表示切替 | `shapes` |
| 未解放ステージロック | `lock` |
| 星評価（獲得／未獲得） | `star`（獲得時は `fill="currentColor"`） |
| 次のステージ | `arrow-right` |

> **ネジ・箱の記号表示切替（●▲◆■★✚▼）は絵文字ではなく `<svg>` 単色プリミティブ**で描画するため、OS やフォントによるカラー絵文字化が起きない。

#### Principles（固有指針）
1. **盤面が唯一の主役**：装飾グラデーションや背景ノイズを使わず、木目・ブラッシュアルミ SVG `<pattern>` と z 順の段差シャドウで板の重なり自体を視覚的魅力にする。
2. **ゴースト表示の明確さ**：覆われているネジは、覆っている**最前面の板より上層（独立レイヤー）**に半透明（`opacity: 0.68`＋破線リング `stroke-dasharray="3 2"`＋記号ON時は記号も描画）で表示し、「今は外せないが何色か一目で分かる」を徹底する。
3. **操作の即時理解**：理由メッセージはトースト枠の固定高さ（`24px`、PC `28px`）に表示し、画面ジャンプを起こさない。

### 1.3 ブリーフ照合（構築前レビュー）
| 当初の無難・デフォルト案 | 変更内容 | 変えた理由 |
|---|---|---|
| クリーム背景＋暖色木目＋オレンジ系ボタン | **作業台ブルーグレー `#DCE4E6`＋ホーロー白 `#F2F5F6`＋焼き真鍮 `#8A5600`** へ変更 | AI 定番ルック（クリーム＋テラコッタ）を回避し、木目板と7色ネジの双方が最も際立つ工房カラーにするため |
| 絵文字（🔊, 💡, ⭐, 🔒）やテキスト記号 `●▲★` そのまま描画 | **Lucide インライン SVG**＋**単色 SVG 幾何記号**へ変更 | OS によるカラー絵文字化・色覚視認性劣化・外部 CDN 依存を完全に排除するため |
| 盤面の板を単色ベタ塗り矩形で描画 | **SVG `<pattern>` による木目（3種）・金属ヘアライン（2種）＋内縁ハイライト**へ変更 | ブリーフの「木目・金属調の板」を外部画像なしでオリジナル表現するため |
| PC幅でもスマホ細長1カラムのまま余白だらけにする | **900px以上で2カラム（左トレー＆操作、右大盤面）**へ変更 | `1280×720` でスクロールなしを保ちつつ、盤面サイズを最大化して視認性を高めるため |
| `bars_weave` を一様ランダム配置で組む | **空きスロットの2点方向へ棒をフィットさせる生成方式**へ変更 | 試行生成（4.3節）で盲目配置が Band 2 以降成功率 0% になった実測事実に基づき、高密度 Band 5（45本・9〜10枚）まで高速生成可能にするため |

### 1.4 Reduced Motion 規律
CSS 末尾に以下を必須配置し、クラスセレクタの詳細度に負けないよう `!important` を付与する。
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
JS 側（`js/main.js`）でも `window.matchMedia('(prefers-reduced-motion: reduce)').matches` を判定し、回転飛翔・板落下を即座に状態反映（最大 `40ms` の最小フェードまたは静止更新）へ切り替え、入力ロック解除とイベント再生順序を破綻させない。

---

## 2. ファイル構成・モジュール境界

要件の基本構成をそのまま採用する（過度な分割は行わない）。

### 新規作成ファイル一覧
| ファイルパス | 役割 |
|---|---|
| `index.html` | エントリ HTML（ステージ選択画面／プレイ画面／クリア・詰みモーダル枠、SVG `<defs>` テンプレート、相対パス読み込み） |
| `style.css` | デザイントークン（CSS変数）、8pt レイアウト、スマホ1画面・PC2カラム、SVG 演出、`prefers-reduced-motion`（`!important`） |
| `js/geometry.js` | **単一モジュール**：盤面・ネジ・板の幾何定数、3種板形状の点包含判定、境界ボックス、盤面内判定、可視率、覆い判定、幾何制約一括検査、SVG パス生成（DOM 非依存） |
| `js/logic.js` | **純粋ロジック**：ゲーム状態生成、外す遷移（イベント列返却）、箱補充、空き穴自動移動＋多段連鎖、板落下、詰み・クリア判定、スナップショット式無制限 Undo、リセット、ヒント決定、星評価（DOM 非依存） |
| `js/stages.js` | 生成・検証済み全40ステージデータ（`export const STAGES = [...]`） |
| `js/main.js` | UI コントローラ：SVG 描画・更新、イベント列アニメーション再生、入力ロック＆安全タイムアウト、WebAudio 合成効果音、`navigator.vibrate` 安全ガード、`localStorage` 永続化・メモリフォールバック、キーボード操作・フォーカス管理 |
| `tools/generate-stages.mjs` | Node 実行の逆算ステージ生成スクリプト（CLI 引数対応、シード付き PRNG `mulberry32`、3系統レイアウト、素朴戦略シミュレーション、フィルタリング、`js/stages.js` 出力） |
| `tests/geometry.test.mjs` | `js/geometry.js` の単体テスト（3種形状包含、回転棒、縁余白、覆い判定、完全隠蔽、SVGパス） |
| `tests/logic.test.mjs` | `js/logic.js` の単体テスト（AC-01〜AC-13 全件カバー） |
| `tests/stages.test.mjs` | `js/stages.js` 40ステージ全件検証（AC-14〜AC-17：空き穴0回クリア、色本数・配分、幾何制約、難易度帯・レイアウト分散） |
| `tests/generator.test.mjs` | `tools/generate-stages.mjs` の再現性テスト（AC-18：同一シード完全一致） |
| `README.md` | ローカル HTTP 起動手順、ステージ再生成・シード変更手順、テスト実行手順、GitHub Pages 有効化手順 |

### 変更ファイル一覧
| ファイルパス | 変更内容 |
|---|---|
| （なし） | 既存ソースコードは存在しないため新規作成のみ。工程ドキュメントは各担当役が単独作成。 |

### データフロー・モジュール依存図
```mermaid
flowchart TD
    G["js/geometry.js<br/>(幾何・覆い判定・制約検査・SVGパス)"]
    L["js/logic.js<br/>(状態遷移・イベント列・Undo・ヒント)"]
    S["js/stages.js<br/>(検証済み40ステージデータ)"]
    M["js/main.js<br/>(UI・SVG描画・アニメ・Audio・保存)"]
    GEN["tools/generate-stages.mjs<br/>(逆算生成・素朴戦略Sim)"]
    T["tests/*.test.mjs<br/>(node --test)"]

    G --> L
    G --> GEN
    G --> M
    G --> T
    L --> M
    L --> GEN
    L --> T
    S --> M
    S --> T
    GEN -.->|"生成出力"| S
```

---

## 3. 幾何モデルと覆い判定（`js/geometry.js`）

### 3.1 定数
```js
export const BOARD_WIDTH = 360;
export const BOARD_HEIGHT = 450;
export const BOARD_MARGIN = 8;           // 盤面外周から板が収まる最小余白
export const SCREW_VISUAL_RADIUS = 13;   // ネジ視覚半径（直径26）
export const SCREW_HIT_RADIUS = 22;      // ネジタップ領域半径（直径44）
export const SCREW_MIN_DIST = 44;        // 全ネジ中心間最小距離（覆われ含む）
export const SCREW_EDGE_MARGIN = 18;     // ネジ中心から所属板縁までの最小距離（視覚端余白5）
export const MIN_VISIBLE_RATIO = 0.15;   // 完全隠蔽板禁止の可視率下限（10x10サンプリング）
export const PLATE_SCREW_MIN = 2;
export const PLATE_SCREW_MAX = 6;
export const BUFFER_CAPACITY = 5;
export const BOX_CAPACITY = 3;
export const ACTIVE_BOX_COUNT = 2;
```

### 3.2 板形状3種とデータ構造
すべての板は一意の `id`（例：`"p0"`）、重なり順 `z`（`0..plateCount-1` の整数、`z` が大きいほど手前）、質感キー `material`（`"lightWood" | "midWood" | "darkWood" | "metal" | "slate"`）を持つ。

| `type` | プロパティ | `rotation` | 寸法範囲（生成時） | 厳密な点包含判定 `isPointInPlate(plate, x, y, inset)` |
|---|---|---|---|---|
| `roundedRect` | `x, y, w, h, r` (`r=12`) | 常に `0` | `w: 130..250`, `h: 100..220` | 内側矩形 `[x+inset, x+w-inset] × [y+inset, y+h-inset]` かつ四隅角丸半径 `max(0, min(r-inset, w'/2, h'/2))` 内 |
| `bar` | `cx, cy, length, thickness, rotation` | **`[-90, 90]` 度**（任意角） | `length: 150..340`, `thickness: 52..76` | 点 `(x, y)` を `(cx, cy)` 中心に `-rotation` 回転したローカル座標 `(lx, ly)` において、線分 `[-halfCore, +halfCore]`（`halfCore = (length - thickness)/2`）までの最短距離 `<= thickness/2 - inset`（端部は半円カプセル形状） |
| `lShape` | `x, y, w, h, arm, variant` (`'TL'\|'TR'\|'BL'\|'BR'`) | 常に `0` | `w: 140..260`, `h: 140..270`, `arm: 54..80` | 2つの直交長方形の和集合（各長方形に `inset` を適用）。`TL` = 上横＋左縦、`TR` = 上横＋右縦、`BL` = 下横＋左縦、`BR` = 下横＋右縦 |

> **カプセル棒状（`bar`）の利点**：任意角度に回転しても SVG 描画（`plateToSvgPath` が出力するワールド座標の半円カプセル `<path>`）と点包含判定（線分距離）が**1ピクセルの誤差もなく完全一致**する。  
> **L字（`lShape`）の整合注意**：`isPointInPlate` の和集合境界と完全一致させるため、`lShape` は直交6頂点ポリゴン（角丸なし）として描画する。

### 3.3 覆い判定・制約検査
- **覆い判定 `isScrewCovered(screw, activePlates)`**：
  - `activePlates`（未落下の板配列）のうち、`plate.z > screw.plateZ`（または `plate.id` で参照した所属板の `z` より大きい）かつ `isPointInPlate(plate, screw.x, screw.y, 0)` が `true` の板が1枚でもあれば `true`（覆われている）。
- **ネジ1本＝板1枚**：各ネジは `plateId` をちょうど1つだけ持ち、データ構造上複数板を留めることは不可能。
- **完全隠蔽板禁止 `getPlateVisibleRatio(plate, platesAbove, samples = 10)`**：
  - 板の外接矩形上に `10×10` の格子点を配置し、`isPointInPlate(plate, px, py, 0)` 内の点のうち、どの `platesAbove` にも含まれない点の割合を返す。全板で `>= MIN_VISIBLE_RATIO`（`0.15`）を要求。
- **幾何制約一括検査 `validateStageGeometry(stage)`**：
  1. `plate.type` が `['roundedRect', 'bar', 'lShape']` のいずれか。
  2. `bar` 以外の `plate.rotation === 0`。`bar` は `-90 <= rotation <= 90`。
  3. 全板が `isPlateInBoard(plate)`（外接矩形が `[8, 352] × [8, 442]` 内）。
  4. 全板の `z` が重複なし整数、ネジ本数が `2..6`。
  5. 全板の可視率が `>= 0.15`。
  6. 全ネジが所属板の `isPointInPlate(plate, s.x, s.y, SCREW_EDGE_MARGIN)` を満たす。
  7. 全ネジペア `(i, j)`（覆われたもの同士含む）のユークリッド距離が `>= SCREW_MIN_DIST`（`44`）。
  - 戻り値：`{ valid: boolean, errors: string[] }`。

### 3.4 公開関数シグネチャ（`js/geometry.js`）
- `isPointInPlate(plate, x, y, inset = 0): boolean`
- `getPlateBounds(plate): { minX, minY, maxX, maxY }`
- `isPlateInBoard(plate, margin = BOARD_MARGIN): boolean`
- `getPlateVisibleRatio(plate, platesAbove, samples = 10): number`
- `isScrewCovered(screw, activePlates): boolean`
- `getCoveringPlates(screw, activePlates): Plate[]`
- `getMinScrewDistance(screws): number`
- `validateStageGeometry(stage): { valid: boolean, errors: string[] }`
- `plateToSvgPath(plate): string`（`roundedRect` / `bar` / `lShape` を単一の SVG `<path d="...">` 文字列へ変換。`bar` は**ワールド座標へ回転変換済みの半円カプセル `<path>`** を出力する方式に一意統一し、SVG の `transform` 属性は板落下アニメーション専用として分離する）
- `getPlateCenter(plate): { x: number, y: number }`（板落下アニメーションの回転中心用）

---

## 4. ステージ生成方式（`tools/generate-stages.mjs`）と実測根拠

### 4.1 逆算生成アルゴリズム
1. **シード付き PRNG**：`mulberry32(seed)`（32bit 符号なし整数）。全体シードと帯・試行インデックスからステージ別の決定論的シードを導出する（`seed = baseSeed + bandIndex * 1000000 + tryIndex * 31 + 7`）。
2. **板数・ネジ数の決定**：帯ごとの範囲（下表）から `plateCount` と3の倍数の `totalScrews`（`plateCount * 2 <= totalScrews <= plateCount * 6`）を選定し、各板に `2..6` 本をランダム分配。
3. **六角格子スロット構築**：`BOARD_WIDTH=360, BOARD_HEIGHT=450` 内に `dx=45, dy=39`（微小ランダムオフセット `±2.5`）の六角格子点を生成し、全点間距離 `>= 44` を保証（実測約70〜78スロット → Band 5 の45本でも充填率約60%）。
4. **3系統レイアウトによる板配置＋ネジ割当**：
   - 各板 `pi = 0 .. plateCount - 1` について、未割当スロット `freeSlots` をアンカーにして板を生成（最大35試行）。
   - 板内に `SCREW_EDGE_MARGIN (18)` 付きで `need` 個以上の空きスロットが入ったら採用し、既配置ネジに近いスロットをやや優先（確率0.75）して `need` 本を割り当てる（適度な重なり・覆いを形成）。
   - 全板の可視率 `>= 0.15` を検査。
5. **逆算による解順序構築**：
   - 全ネジが残っている状態から、`isScrewCovered(screw, activePlates) === false` の「外せるネジ」を1本ずつランダム選択して外し、板の全ネジが外れたらその板を非アクティブ化する。
   - この順序 `solution`（ネジ ID 配列）が「空き穴0回クリア可能」の解の一例になる。
6. **色割当（3本組 → 箱待ち行列）**：
   - `groupCount = totalScrews / 3`、色数 `C`。
   - 各色の組数を `floor(G / C)` または `ceil(G / C)`（**偏り上限：組数差 <= 1、本数差 <= 3**）に割り振り、隣り合う組が同色にならない制約付きで貪欲＋バックトラックリトライ（最大30回）により `colorSeq` を構築。
   - `solution[i].color = colorSeq[Math.floor(i / 3)]`、`boxQueue = colorSeq`。
   - これにより、全色が必ず使用され、隣接組異色・偏り制約・空き穴0回クリアが構造的に保証される。
7. **難易度指標算出と素朴戦略シミュレーション**：
   - `maxOverlapDepth`（20px 格子での最大重なり枚数）
   - `initialCoveredRatio`（初期覆われネジ数 / 総ネジ数）
   - `initialBoxReadyRatio`（初期外せるネジのうち初期2箱 `[c0, c1]` に入る割合）
   - **素朴戦略シミュレーション**（`N = 50` 回、シード `stageSeed ^ 0x5A5A5A5A`）：
     - 各手：「いまの箱に入る外せるネジ」があればランダムに1本選んで箱へ（完成時は補充＋左から自動移動＋連鎖）。無ければ空き穴に空きがある限りランダムに外せるネジを1本空き穴へ。いずれも不可なら詰み。
     - 算出値：`naiveDeadlockRate`、`naiveBufferMedian`、`naiveBufferMin`、`naiveBufferMax`、`naiveBufferMean`。
8. **採用判定とハング防止ガード**：
   - 帯ごとの採用閾値（4.4節）＋ `validateStageGeometry(stage).valid` ＋ `verifySolution(stage)`（`js/logic.js` で解を実際に再生し空き穴0回クリア確認）をすべて満たした候補のみ採用。
   - 全ループに明示的な最大反復回数（板配置35回、帯あたり最大3000試行等）を設ける。

### 4.2 レイアウト型3系統の具体仕様と分散計画
| レイアウト型識別子 | 主形状と配置規則 | 視覚的特徴 | 40ステージ分散 |
|---|---|---|---|
| `bars_weave` | `bar` 85%以上（空きスロット2点間方向に自動フィット、`rotation` は `-90..90` 度任意角）＋補助 `roundedRect` | 細長い木・金属の棒が斜め・直交に織り重なる構成 | 約13〜14面（各帯に最低1〜3面） |
| `frame_stack` | `lShape` 約55%（4向き `TL/TR/BL/BR` をローテ）＋ `roundedRect` 約30% ＋ 水平/垂直 `bar` 約15% | 隅や枠を作る L字板が階層的に重なる建築的構成 | 約13〜14面（各帯に最低1〜3面） |
| `scattered_layers` | `roundedRect` 約40% ＋ `lShape` 約30% ＋ 任意角 `bar` 約30% | 3種形状が盤面全体に散らばり段差状に重なる構成 | 約13〜14面（各帯に最低1〜3面） |

割当規則：各帯で `layouts[(acceptedIndex + bandIndex) % 3]` を使用し、全40ステージで偏りなく3系統を混在させる。

### 4.3 インメモリ試行生成による実測分布（2026-12-27 実施）
`node --input-type=module -e`（`viewBox 360×450`, `MIN_DIST=44`, `EDGE=18`, `MIN_VISIBLE_RATIO=0.15`, `trials=40`）での実測結果（**総所要時間 762ms**）：

| 帯 | レイアウト型 | 成功率 (ok/tries) | 最大重なり深さ<br>min / med / max | 初期覆われ割合<br>min / med / max | 初期箱入り可能割合<br>min / med / max | 素朴戦略詰み率<br>min / med / max | 空き穴使用中央値<br>min / med / max | 空き穴使用最大<br>min / med / max |
|---|---|---:|---|---|---|---|---|---|
| B1 (12-18/3-4/3色) | `bars_weave` | 95.2% (20/21) | 1 / 2 / 3 | 0.00 / 0.17 / 0.33 | 0.60 / 0.70 / 1.00 | 0.00 / 0.00 / 0.00 | 0 / 0 / 0 | 0 / 0 / 0 |
| B1 | `frame_stack` | 100.0% (20/20) | 2 / 3 / 3 | 0.00 / 0.20 / 0.47 | 0.60 / 0.73 / 1.00 | 0.00 / 0.00 / 0.00 | 0 / 0 / 0 | 0 / 0 / 2 |
| B1 | `scattered_layers` | 87.0% (20/23) | 2 / 3 / 3 | 0.00 / 0.17 / 0.44 | 0.60 / 0.75 / 1.00 | 0.00 / 0.00 / 0.00 | 0 / 0 / 0 | 0 / 0 / 0 |
| B2 (21-27/4-6/4色) | `bars_weave` | 87.0% (20/23) | 2 / 3 / 4 | 0.00 / 0.25 / 0.46 | 0.43 / 0.55 / 0.77 | 0.00 / 0.00 / 0.00 | 0 / 0 / 1 | 0 / 0 / 5 |
| B2 | `frame_stack` | 76.9% (20/26) | 2 / 3 / 4 | 0.08 / 0.19 / 0.43 | 0.45 / 0.57 / 0.71 | 0.00 / 0.00 / 0.03 | 0 / 0 / 0 | 0 / 0 / 5 |
| B2 | `scattered_layers` | 74.1% (20/27) | 2 / 3 / 4 | 0.00 / 0.25 / 0.54 | 0.42 / 0.60 / 1.00 | 0.00 / 0.00 / 0.00 | 0 / 0 / 2 | 0 / 0 / 5 |
| B3 (30-36/6-7/5色) | `bars_weave` | 62.5% (20/32) | 2 / 3 / 4 | 0.13 / 0.33 / 0.48 | 0.32 / 0.45 / 0.59 | 0.00 / 0.00 / 0.05 | 0 / 0 / 2 | 0 / 0 / 5 |
| B3 | `frame_stack` | 41.7% (20/48) | 3 / 4 / 5 | 0.12 / 0.30 / 0.47 | 0.33 / 0.48 / 0.63 | 0.00 / 0.00 / 0.05 | 0 / 0 / 2 | 0 / 0 / 5 |
| B3 | `scattered_layers` | 41.7% (20/48) | 3 / 4 / 5 | 0.17 / 0.36 / 0.53 | 0.32 / 0.50 / 0.64 | 0.00 / 0.00 / 0.00 | 0 / 0 / 1 | 0 / 0 / 5 |
| B4 (36-42/7-9/6色) | `bars_weave` | 42.6% (20/47) | 3 / 4 / 5 | 0.17 / 0.31 / 0.38 | 0.21 / 0.41 / 0.54 | 0.00 / 0.00 / 0.17 | 0 / 0 / 4 | 0 / 2 / 6 |
| B4 | `frame_stack` | 30.3% (20/66) | 3 / 4 / 6 | 0.21 / 0.38 / 0.62 | 0.24 / 0.42 / 0.68 | 0.00 / 0.00 / 0.20 | 0 / 0 / 1 | 0 / 1 / 5 |
| B4 | `scattered_layers` | 11.6% (20/172) | 3 / 4 / 5 | 0.19 / 0.40 / 0.52 | 0.27 / 0.43 / 0.57 | 0.00 / 0.00 / 0.53 | 0 / 0 / 5 | 0 / 3 / 6 |
| B5 (45/9-10/7色) | `bars_weave` | 13.9% (20/144) | 3 / 4 / 5 | 0.22 / 0.36 / 0.56 | 0.21 / 0.32 / 0.45 | 0.00 / 0.00 / 0.28 | 0 / 0 / 3 | 0 / 5 / 5 |
| B5 | `frame_stack` | 3.6% (9/250) | 4 / 4 / 6 | 0.40 / 0.53 / 0.58 | 0.29 / 0.33 / 0.50 | 0.00 / 0.03 / 0.07 | 0 / 0 / 2 | 2 / 5 / 8 |
| B5 | `scattered_layers` | 3.6% (9/250) | 4 / 5 / 6 | 0.36 / 0.42 / 0.58 | 0.30 / 0.36 / 0.63 | 0.00 / 0.00 / 0.15 | 0 / 0 / 3 | 0 / 3 / 7 |

> 備考：初回の素朴な固定六角格子＋任意棒配置では `bars_weave` の細い棒にスロットが乗らず B2 以降が 0% になったため、空きスロット2点方向へ棒をフィットさせる方式へ改善し、全5帯×3系統すべてで実用成功率を達成した。

### 4.4 確定した採用閾値（Band 1〜5）
上記実測分布およびフィルタ通過テスト（B1〜B3＋B4/B5強化閾値の全5帯目安合計 **`601ms`**）に基づき確定：

| 帯 | ステージ | ネジ数 | 板数 | 色数 | 最大重なり深さ | 初期覆われ割合 | 初期箱入り可能割合 | 素朴戦略詰み率 (`N=50`) |
|---|---|---|---|---|---:|---:|---:|---:|
| 帯1 | 1〜5 (5面) | 12〜18 | 3〜4 | 3 | `>= 2` | `0.10 〜 0.45` | `<= 0.90` | `0.00 〜 0.10` |
| 帯2 | 6〜15 (10面) | 21〜27 | 4〜6 | 4 | `>= 2` | `0.15 〜 0.50` | `<= 0.75` | `0.00 〜 0.20` |
| 帯3 | 16〜25 (10面) | 30〜36 | 6〜7 | 5 | `>= 3` | `0.20 〜 0.55` | `<= 0.65` | `0.00 〜 0.30` |
| 帯4 | 26〜35 (10面) | 36〜42 | 7〜9 | 6 | `>= 3` | `0.25 〜 0.60` | `<= 0.55` | `0.04 〜 0.50` |
| 帯5 | 36〜40 (5面) | 45 | 9〜10 | 7 | `>= 4` | `0.30 〜 0.65` | `<= 0.50` | `0.04 〜 0.60` |

**採用根拠**：
- 簡単すぎる配置（覆いゼロ、`maxDepth=1`、`initialBoxReadyRatio=1.0`）を下限・上限フィルタで完全に排除。
- 帯1〜3は導入〜中盤として詰み率 0% を許容しつつ覆い深さ・割合が階段状に上昇。
- 帯4〜5は終盤の骨太パズルとして **`naiveDeadlockRate >= 0.04`** を課し、適当なタップでは詰みうる戦略性を保証。
- **フィルタ通過実測検証**（`N = 50` 回シミュレーション）：
  - 閾値 `minDead = 0` 時：B1 `5/5`(8 tries, `16ms`)、B2 `10/10`(18 tries, `25ms`)、B3 `10/10`(15 tries, `28ms`)、B4 `10/10`(45 tries, `61ms`)、B5 `5/5`(52 tries, `48ms`) → **計40/40（各帯合計 `178ms`、スクリプト総経過実測 `181ms`［差 `3ms` はループ・ログ出力等の計測オーバーヘッド］）**。
  - 強化閾値（B4/B5 のみ `minDead = 0.04`）実測：B4 `10/10`(274 tries, `422ms`)、B5 `5/5`(151 tries, `110ms` 増分) → **B4+B5 小計 `532ms`**。上記 B1〜B3 小計（`16+25+28 = 69ms`）と合わせた **全5帯目安合計は `601ms`**（1秒未満で40/40達成）。

### 4.5 ステージデータスキーマ（`js/stages.js`）
```js
export const STAGES = [
  {
    id: 1,                        // 1..40
    band: 1,                      // 1..5
    layoutType: "bars_weave",     // "bars_weave" | "frame_stack" | "scattered_layers"
    seed: 1000007,                // 当該ステージ生成に使用した uint32 シード
    colorCount: 3,                // 3..7
    bufferSize: 5,                // 常に5
    plates: [
      { id: "p0", type: "bar", cx: 180, cy: 200, length: 240, thickness: 60, rotation: 15, z: 0, material: "midWood" },
      // roundedRect: { id, type, x, y, w, h, r: 12, rotation: 0, z, material }
      // lShape:      { id, type, x, y, w, h, arm, variant: "TL"|"TR"|"BL"|"BR", rotation: 0, z, material }
    ],
    screws: [
      { id: "s0", plateId: "p0", x: 140, y: 190, color: 0 },
    ],
    boxQueue: [0, 1, 2, 0],       // 3本組の色インデックス配列（全長 = screws.length / 3）
    solution: ["s0", "s1", ...],  // 解の一例（ネジ ID 配列、全長 = screws.length）
    metrics: {
      screwCount: 12,
      plateCount: 3,
      colorCount: 3,
      maxOverlapDepth: 2,
      initialCoveredRatio: 0.25,
      initialBoxReadyRatio: 0.67,
      naiveTrials: 50,
      naiveDeadlockRate: 0.0,
      naiveBufferMin: 0,
      naiveBufferMedian: 0,
      naiveBufferMax: 2,
      naiveBufferMean: 0.24,
    },
  },
];
```

### 4.6 生成スクリプト CLI 仕様（`tools/generate-stages.mjs`）
| 引数 | デフォルト | 説明 |
|---|---|---|
| `--seed <uint32>` | `20261227` | 全体ベースシード。同一シード指定時は完全一致データを出力（AC-18） |
| `--out <path>` | `js/stages.js` | 出力先ファイルパス（テスト時は一時パス指定可） |
| `--trials <int>` | `50` | 素朴戦略シミュレーション回数 |
| `--band <1-5\|all>` | `all` | 指定帯のみ小規模生成（テスト・調整用） |
| `--limit <int>` | 帯の標準面数 | 各帯の生成上限（再現性テスト等の高速実行用） |

- 出力形式：ES Module（`export const GENERATOR_META = { seed, trials, band, limit, totalTries }; export const STAGES = [...];`）。※再現性比較（AC-18）を担保するため、現在時刻（`Date.now()` や ISO 文字列）および実行経過時間 `elapsedMs` は `js/stages.js` 本文へ一切含めず、標準出力ログのみに出力してシードと引数のみで決まるバイト完全一致出力とする。
- 未達時規定：最大試行回数に達しても帯を満たせない場合は、黙って本数や板数を減らさず、試行回数と実測分布を標準エラー出力に出して終了コード `1` で停止する。

---

## 5. 状態モデル・純粋ロジック（`js/logic.js`）

### 5.1 ゲーム状態構造
```js
{
  stageId: number,
  plates: Plate[],                 // ステージ元データ参照（不変）
  activePlateIds: string[],        // まだ落ちていない板 ID 配列
  screws: Screw[],                 // 盤面元データ参照（不変）
  remainingScrewIds: string[],     // まだ盤面にあるネジ ID 配列
  boxes: [Box | null, Box | null], // いま集めている箱2個（Box = { id, color, count: 0..3 }）
  nextBoxId: number,               // アニメーション用一意箱 ID カウンタ
  queue: number[],                 // 待ち行列（残り色インデックス）
  buffer: ({ screwId: string, color: number } | null)[], // 長さ5（非左詰め・穴あき保持。新ネジは最左 null スロットへ格納）
  moves: number,                   // 有効手数（外せたタップ回数）
  bufferUsedCount: number,         // 空き穴へ入った累計回数
  status: "playing" | "deadlock" | "clear",
  history: Snapshot[],             // Undo 用スナップショット配列（回数無制限）
}
```
- **スナップショット `Snapshot`**：`activePlateIds`, `remainingScrewIds`, `boxes`, `nextBoxId`, `queue`, `buffer`, `moves`, `bufferUsedCount`, `status` の完全ディープコピー。
- **空き穴の詰め方**：空き穴は長さ5の配列 `[0..4]`。新しいネジは最も左の `null` スロットへ入る。自動移動でネジが抜けた場合、スロットはそのまま `null` になるか左詰めにするか：判定簡潔さと視覚安定のため、**「左から順に探索し、入ったスロットを `null` に戻し、新ネジ投入時は最も左の空きスロットに入れる」**方式（抜けた場所が一目で分かる）を採用する。連鎖探索時は常に `index = 0..4` の左から順に走査する。

### 5.2 箱選択・連鎖・判定規則
- **箱選択**：`boxes` の左（`index = 0`）から探索し、`box !== null && box.color === color && box.count < 3` の最初の箱へ入れる（同色箱が2つ同時表示された場合は **左の箱 `index = 0` 優先**）。
- **空き穴自動移動と連鎖**：
  1. 箱が `count === 3` になったら `boxComplete` イベントを発行し、`queue` 先頭から新箱を同スロットへ補充して `boxEnter` を発行（`queue` が空なら `null`）。
  2. 新箱が補充されたら、`buffer` を `i = 0..4` の左から走査し、いまの `boxes` のいずれかに入るネジがあれば取り出して箱へ入れ、`bufferToBox` イベントを発行する。
  3. ステップ 2 で再び箱が完成したら、ステップ 1 に戻り、**収まるネジがなくなるまで繰り返す**（安全ガード `100` 回）。
- **クリア判定**：`remainingScrewIds.length === 0 && buffer.every(slot => slot === null)`。
- **詰み判定**（クリアでない場合）：
  - `buffer.every(slot => slot !== null)`（空き穴5本すべて埋まり）
  - かつ、盤面の外せるネジ（`!isScrewCovered`）にいまの `boxes` に入る色が1本も無い
  - かつ、`buffer` 内のネジにもいまの `boxes` に入る色が1本も無い。
- **星評価関数 `calcStars(bufferUsedCount)`**：
  - `bufferUsedCount === 0` → `3`
  - `bufferUsedCount <= 3` → `2`
  - `bufferUsedCount >= 4` → `1`

### 5.3 遷移結果とイベント列型定義
`tapScrew(state, screwId)` は `{ state: nextState, events: GameEvent[] }` を返す（元 `state` は破壊しない／不変）。

| イベント `type` | ペイロード | 意味・発生順序 |
|---|---|---|
| `blocked` | `{ screwId, reason: "covered" \| "bufferFull" \| "notPlaying" \| "missing", message }` | 拒否（状態・手数・`history` 不変） |
| `screwToBox` | `{ screwId, color, boxIndex, boxId, slotIndex }` | 外したネジが箱へ（`slotIndex: 0..2`） |
| `screwToBuffer` | `{ screwId, color, bufferIndex }` | 外したネジが空き穴へ |
| `plateFall` | `{ plateId }` | 所属板の全ネジが外れた直後に発生 |
| `boxComplete` | `{ boxIndex, boxId, color }` | 箱が3本満杯になった |
| `boxEnter` | `{ boxIndex, boxId, color }` | 待ち行列から新箱が補充された |
| `bufferToBox` | `{ screwId, color, bufferIndex, boxIndex, boxId, slotIndex }` | 空き穴から新箱への自動移動（左から順・連鎖対応） |
| `clear` | `{ moves, bufferUsedCount, stars }` | 全ネジ収容完了 |
| `deadlock` | `{ message }` | 詰み成立 |

発生順序の例（ネジ外し → 板落下 → 箱完成 → 補充 → 空き穴連鎖 → クリア）：
`screwToBox` → `plateFall` → `boxComplete` → `boxEnter` → `bufferToBox` → (`boxComplete` → `boxEnter` → ...) → `clear`

### 5.4 ヒント決定規則（`getHint(state)`）
戻り値：`{ screwId, destination: "box" | "buffer", boxIndex?: number, reason: string } | null`。
1. **優先1（箱に入る外せるネジ）**：
   - 外せるネジのうち、いずれかの `activeBox` に入るものを抽出。
   - ソート優先：①そのネジを外すと板が落ちる（`plateRemaining === 1`）優先 → ②所属板の `plateRemaining` 昇順 → ③`screw.id` 昇順。
   - 理由文例：`"このネジはいまの箱に入ります（板も外せます）"` / `"このネジはいまの箱に入ります"`。
2. **優先2（空き穴行き）**：
   - 優先1が無い場合、かつ `buffer` に空きがある場合、外せるネジを持つ板を抽出。
   - ソート優先：①`plateRemaining` 昇順（最少板優先） → ②`plate.z` 降順（上の板優先） → ③`plate.id` 昇順 → ④`screw.id` 昇順。
   - 理由文例：`"いまの箱に入るネジがありません。残りが少ない板のネジを空き穴へ逃がします"`。
3. どちらも不可（クリア済み／詰み）は `null`。

### 5.5 公開関数一覧（`js/logic.js`）
- `createInitialState(stage): GameState`
- `getActivePlates(state): Plate[]`
- `getFreeScrews(state): Screw[]`
- `getCoveredScrews(state): Screw[]`
- `getPlateRemainingCount(state, plateId): number`
- `findTargetBoxIndex(boxes, color): number`
- `tapScrew(state, screwId): { state: GameState, events: GameEvent[] }`
- `undo(state): GameState | null`（履歴空なら `null`）
- `restart(stage): GameState`
- `getHint(state): Hint | null`
- `calcStars(bufferUsedCount): 1 | 2 | 3`
- `verifySolution(stage): { ok: boolean, moves: number, bufferUsedCount: number, error?: string }`（生成スクリプト・テスト共用）

---

## 6. UI・アニメーション・WebAudio・振動・永続化設計

### 6.1 画面状態・DOM構造・ARIA・フォーカス管理
- 画面は `#stage-select-view`（ステージ選択）と `#play-view`（プレイ画面）の2面を `hidden` 属性で切替。すぐ遊べる体験と確認容易性のため、**初回アクセス時はステージ1、2回目以降アクセス時は最新解放ステージ（`unlockedMax`）のプレイ画面**を開き、ヘッダー左上ボタンでステージ選択画面へ即遷移できる設計とする。
- **SVG レイヤー構造（`<svg id="board-svg" viewBox="0 0 360 450" role="img" aria-label="パズル盤面">`）**：
  1. `<defs>`：木目3種（`lightWood`, `midWood`, `darkWood`）、金属ヘアライン2種（`metal`, `slate`）、ドロップシャドウフィルタ
  2. `<g id="layer-plates">`：`z` 昇順に各板＋その板に所属し未落下で**覆われていない**ネジを描画（各板は `<g class="plate-group" data-plate-id="...">`）
  3. `<g id="layer-ghosts">`：最前面の板よりさらに上層に、**覆われている**未外しネジのゴースト（`opacity: 0.68`＋破線縁＋記号ON時は記号＋透明 `<circle class="screw-hit" r="22">` でタップ反応を確実に拾う！）を描画
  4. `<g id="layer-hint">`：ヒント対象のパルスリング
  5. `<g id="layer-fx">`：飛翔中ネジ・完成パーティクル（簡潔なリング）
- **重要な当たり判定保証**：覆われているネジのタップ領域（`r=22`）は `#layer-ghosts` 内に配置するため、上の板に覆い隠されてタップ不能になることがなく、**確実にシェイクと理由表示が発生する（AC-21）**。
- **アクセシビリティ／キーボード**：
  - ネジの `<g class="screw-node">` には `role="button"`, `tabindex="0"`, `aria-label="朱赤のネジ（外せます）"` / `"藍青のネジ（板に覆われています）"` を付与し、`Enter` / `Space` キーでタップと同等に操作可能。
  - モーダルは `role="dialog"`, `aria-modal="true"`, `aria-labelledby="..."` を付与し、表示時に主ボタンへフォーカスを移動し、閉じる時はトリガー元または盤面へ戻す。
  - 理由メッセージ枠 `#toast-message` は `aria-live="polite"`。

### 6.2 アニメーション・入力ロック・安全タイムアウト
| 演出 | 通常時 | `prefers-reduced-motion: reduce` | イージング |
|---|---|---|---|
| ネジ回転＋浮上＋飛翔（盤面→箱／空き穴） | `340ms`（浮上+回転`120ms`＋飛翔`220ms`） | `20ms`（即座に最終状態反映） | `cubic-bezier(0.22, 1, 0.36, 1)` |
| 板の決定的回転落下 | `520ms`（`±18°`〜`±32°` 決定角＋下方移動＋透明化。回転符号は `plate.id` 末尾偶数/奇数で決定） | `20ms` | `cubic-bezier(0.4, 0, 1, 1)` |
| 箱完成・消滅 | `360ms`（拡大ポップ→縮小フェード） | `20ms` | `ease-out` |
| 新箱補充 | `240ms`（上からスライドイン） | `20ms` | `ease-out` |
| 空き穴→箱の連鎖移動 | `220ms`（1本ずつ順番再生） | `20ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| 覆われ・満杯拒否シェイク | `300ms`（左右 ±6px × 3回） | `0ms`（理由表示のみ） | `linear` |

- **入力ロック**：`isAnimating = true` の間、盤面タップ・Undo・Restart・ステージ遷移を無視する（連打耐性）。
- **タイムアウト安全設計**：イベント列再生は `try { ... } finally { isAnimating = false; renderBoard(); }` とし、各アニメーション Promise は `animationend` 依存にせず `setTimeout(resolve, duration)` ベースで確定完了させるため、タブ非アクティブや reduced-motion 時でもロックが永久に残る不具合が起きない。

### 6.3 WebAudio 合成レシピ（外部ファイルなし）
初回ユーザー操作時に `AudioContext`（`window.AudioContext || window.webkitAudioContext`）を遅延生成し、`try/catch` で保護する。ミュート時は即時リターン。
| 効果音 | 波形 | 周波数推移 | 時間・エンベロープ |
|---|---|---|---|
| ネジの回転 | `triangle` | `260Hz → 620Hz`（指数上昇）＋微小クリック `1200Hz` | `110ms`、gain `0.12 → 0.001` |
| 箱に入る音 | `sine` | `523Hz (C5) → 784Hz (G5)` | `100ms`、gain `0.16 → 0.001` |
| 箱完成 | `sine` + `triangle` | 和音 `C5 (523) / E5 (659) / G5 (784)` アルペジオ | `260ms`、各 `70ms` ずれ |
| 板の落下 | `sawtooth` (ローパス `400Hz`) | `220Hz → 65Hz`（指数下降）＋着地低音 `80Hz` | `320ms`、gain `0.14 → 0.001` |
| ブロック（拒否） | `square` (ローパス `350Hz`) | `140Hz → 110Hz` | `90ms`、gain `0.08 → 0.001` |
| クリア音 | `triangle` | `C5 → E5 → G5 → C6`（`523 / 659 / 784 / 1046Hz`） | `560ms`、上昇ファンファーレ |

- **振動フィードバック**（ミュートOFF時のみ）：`if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") { try { navigator.vibrate(pattern); } catch {} }`
  - ネジ回転：`12ms` ／ 板落下：`[20, 30, 35]` ／ 箱完成：`[18, 25, 18]` ／ 拒否：`[35, 30, 35]` ／ クリア：`[30, 40, 30, 40, 60]`

### 6.4 `localStorage` スキーマ・検証・フォールバック
- **キー名**：`neji_kobo_save_v1`
- **保存 JSON 構造**：
```json
{
  "version": 1,
  "unlockedMax": 1,
  "records": {
    "1": { "bestMoves": 12, "bestStars": 3 }
  },
  "muted": false,
  "showSymbols": false
}
```
- **読み書き安全規則**：
  - すべての `localStorage.getItem` / `setItem` を `try/catch` で保護する。
  - 読込時は型・値域（`unlockedMax` は `1..40` 整数、`bestMoves` は正の整数、`bestStars` は `1..3` 整数、`muted`/`showSymbols` は boolean）を厳密検証し、破損データ・不正 JSON・旧スキーマ時はデフォルト状態へ安全にフォールバックする。
  - 例外発生時（プライベートモード、iframe 制限、容量超過）はメモリ変数 `memorySave` にのみ保持してゲーム・設定切替を落とさず継続動作する。

### 6.5 ステージ40（最終面）クリア時の挙動
- クリアモーダル内の「次のステージ」ボタンは `disabled = true`, `aria-disabled="true"` にし、ボタン文言を **「全ステージ完了」** に変更する。「もう一度」「ステージ選択」ボタンは通常通り操作可能。

---

## 7. テスト計画（AC-01〜AC-34 個別対応表）

Node 標準テストランナー（`node --test`）による自動テスト＋ブラウザ実測検証（工程4 QA：`390×844` / `1280×720` / `1280×800`）で、`AC-01`〜`AC-34` 全34件を1対1で検証する。

| AC ID | 検証種別・対象 | 具体的テストケース・合否境界 | 実測方法・必要証跡 |
|---|---|---|---|
| **AC-01** | 単体（`tests/logic.test.mjs`） | 外せるネジがいまの箱と同色かつ `count < 3` のとき必ず箱へ移動（`screwToBox` 発行、`bufferUsedCount` 不変）。同色箱が2個同時表示時は左（`index 0`）優先。 | `node --test` 実行ログ（PASS） |
| **AC-02** | 単体（`tests/logic.test.mjs`） | 外せるネジの色がいまの2箱どちらにも一致せず、空き穴が `0〜4` 本のとき最左 `null` スロットへ移動（`screwToBuffer` 発行、`bufferUsedCount + 1`）。 | `node --test` 実行ログ（PASS） |
| **AC-03** | 単体（`tests/logic.test.mjs`） | 空き穴が5本満杯時、箱に入らない外せるネジをタップすると `blocked (reason: "bufferFull")` を返し、盤面・箱・空き穴・手数・`bufferUsedCount`・`history` が変化しないこと。 | `node --test` 実行ログ（PASS） |
| **AC-04** | 単体（`tests/logic.test.mjs`） | 上の残存板に覆われたネジをタップすると `blocked (reason: "covered")` と理由文を返し、状態・手数・`history` が変化しないこと。 | `node --test` 実行ログ（PASS） |
| **AC-05** | 単体（`tests/logic.test.mjs`） | 箱に3本目が入ると `boxComplete` 発行後、`queue` 先頭から新箱が補充され `boxEnter` が発行され、予告3個表示用 `queue.slice(0, 3)` が正しく進むこと。 | `node --test` 実行ログ（PASS） |
| **AC-06** | 単体（`tests/logic.test.mjs`） | ①単発自動移動：新箱補充時に空き穴内の該当色が**左（`index 0..4`）から順**に箱へ移動（`bufferToBox`）し抜けたスロットが `null` になること。②多段連鎖：その自動移動で再び箱が完成し、さらに次箱へ連続投入されること。 | `node --test` 実行ログ（単発・多段両ケース PASS） |
| **AC-07** | 単体（`tests/logic.test.mjs`） | 板のネジが1本以上残っている間は `plateFall` が発生せず覆い維持。最後の1本を外すと `plateFall` が発生し `activePlateIds` から除去され、直下の覆われネジが外せるようになること。 | `node --test` 実行ログ（PASS） |
| **AC-08** | 単体（`tests/logic.test.mjs`） | ①詰み成立：空き穴5本満杯かつ外せるネジ・空き穴ネジのいずれも箱に不一致で `status === "deadlock"`＋`deadlock` イベント。②非成立：満杯でも外せるネジまたは空き穴に1本以上一致色があれば `status === "playing"`。 | `node --test` 実行ログ（成立・非成立両ケース PASS） |
| **AC-09** | 単体（`tests/logic.test.mjs`） | 盤面残りネジ0本かつ空き穴全スロット `null` で `status === "clear"` かつ `clear` イベント（`moves`, `bufferUsedCount`, `stars`）が発生すること。 | `node --test` 実行ログ（PASS） |
| **AC-10** | 単体（`tests/logic.test.mjs`） | 3手以上の連続 Undo、板落下直後の Undo（覆い復活）、多段連鎖直後の Undo、詰み後の Undo で、`boxes`, `queue`, `buffer`, `activePlateIds`, `remainingScrewIds`, `moves`, `bufferUsedCount`, `status` が1手前と完全一致し、履歴空時は `null` を返すこと。 | `node --test` 実行ログ（複数手・落下後・連鎖後・詰み後 PASS） |
| **AC-11** | 単体（`tests/logic.test.mjs`） | プレイ途中および詰み状態から `restart(stage)` を呼ぶと、初期配置・箱・待ち行列・空き穴全 `null`・手数0・空き穴使用0・`history` 空・`status === "playing"` へ完全リセットされること。 | `node --test` 実行ログ（PASS） |
| **AC-12** | 単体（`tests/logic.test.mjs`） | ①優先1：箱に入る外せるネジがある場合、板落下可能ネジ→最少板→`screw.id` 昇順で1本と理由文を返す。②優先2：無い場合、最少板→`plate.z` 降順→`plate.id`→`screw.id` で1本選び「空き穴行き」を明示した理由文を返す。 | `node --test` 実行ログ（優先1・優先2・タイブレーク PASS） |
| **AC-13** | 単体・静的確認（`tests/logic.test.mjs`） | `js/logic.js`・`js/geometry.js` が `window`/`document`/`localStorage` なしで Node 実行でき、`tapScrew` がイベント配列を返し元 `state` を破壊しないこと。 | `node --test` 実行ログ＋`grep` 確認 |
| **AC-14** | 結合・データ（`tests/stages.test.mjs`） | 同梱40ステージ全件で `verifySolution(stage)` を実行し、全件 `ok === true` かつ `bufferUsedCount === 0`（空き穴0回クリア）であること。 | `node --test` 実行ログ（40/40 PASS） |
| **AC-15** | 結合・データ（`tests/stages.test.mjs`） | 40ステージ全件で5帯配分（1〜5/6〜15/16〜25/26〜35/36〜40）・各板2〜6本・空き穴5個・総数3の倍数・色別本数3の倍数で `boxQueue` と一致・隣接組異色・全色使用・色別組数差 `<= 1`（本数差 `<= 3`）を満たすこと。 | `node --test` 実行ログ（40/40 PASS） |
| **AC-16** | 単体・データ（`tests/geometry.test.mjs`, `tests/stages.test.mjs`） | `validateStageGeometry(stage)` が40ステージ全件で `valid === true`（板内余白 `>= 18`、最小中心間距離 `>= 44`、盤面内余白 `>= 8`、可視率 `>= 0.15`、形状3種以内、回転は `bar` のみ `[-90,90]`、ネジ1本＝板1枚）および単体エッジケース（境界点・回転棒・L字4向き）全 PASS。 | `node --test` 実行ログ（PASS） |
| **AC-17** | 結合・データ（`tests/stages.test.mjs`） | レイアウト型3系統（`bars_weave`, `frame_stack`, `scattered_layers`）が全40ステージに分散（各型10面以上）、必須メタ項目（板・ネジ・`boxQueue`・`solution`・`seed`・`layoutType`・`metrics`）が存在し、4.4節の帯別難易度閾値（深さ・覆われ率・初期箱入り率・詰み率）内であること。 | `node --test` 実行ログ＋分布集計ログ |
| **AC-18** | 生成再現性（`tests/generator.test.mjs`） | `tools/generate-stages.mjs` を同一シード（例：`--seed 12345 --band 1 --limit 2`）で別一時出力先または標準出力で2回実行し、出力内容が**バイト単位で完全一致**すること。 | `node --test` 実行ログ（PASS） |
| **AC-19** | 静的確認 | `isPointInPlate` / `isScrewCovered` / `validateStageGeometry` 等が `js/geometry.js` のみに実装され、`tools/generate-stages.mjs`・`js/logic.js`・`js/main.js`・`tests/` から import 共用されていること。 | `grep` 検索ログ（二重実装ゼロ） |
| **AC-20** | ブラウザ実測（QA） | SVG `<svg id="board-svg">` 描画（`<canvas>` ゼロ）、木目3種・金属2種 `<pattern>`、3種板形状、ゴースト表示、タイトル「ねじはずし工房」のオリジナル外観を確認。 | DOM 検査ログ＋`390×844` スクリーンショット |
| **AC-21** | ブラウザ実測（QA） | 覆われたネジの色が最前面板の上層（`#layer-ghosts`）に半透明ゴーストで視認でき、タップ時にシェイクと理由トースト表示が発生し手数・残りネジ数が不変であること。 | 操作ログ＋タップ前後スクリーンショット |
| **AC-22** | ブラウザ実測（QA） | ステージ番号・残りネジ数・手数・自己ベスト（最少手数・星）、箱2個、予告3個、空き穴5個、全操作ボタン（戻す／ヒント／やり直し／記号／音／一覧）の表示・動作を確認。 | `390×844`・`1280×720` スクリーンショット |
| **AC-23** | ブラウザ実測（QA） | ①詰みモーダル（「1手戻す」「最初からやり直す」）の表示・動作。②クリアモーダル（手数・空き穴回数・星閾値 `0回=3, 1-3回=2, 4回+=1`・「次のステージ」「もう一度」「ステージ選択」）の表示・動作。③ステージ40クリア時に「次のステージ」が `disabled`・「全ステージ完了」になること。 | 操作ログ＋モーダルスクリーンショット |
| **AC-24** | ブラウザ実測（QA） | ステージ選択画面で全40ステージの状態（クリア済み／解放済み／未解放・自己ベスト）を一覧でき、未解放ステージが `disabled` で選択不可であること。 | 操作ログ＋スクリーンショット |
| **AC-25** | ブラウザ実測（QA） | ①通常環境でクリア状況・解放状況・自己ベスト・ミュート・記号表示がリロード後も保持。②`localStorage` 読み書きが例外を投げるモック環境でクラッシュせずメモリ保持で継続動作。③破損JSON読込時の安全フォールバック。 | ブラウザ実測ログ・コンソールエラー0件 |
| **AC-26** | ブラウザ実測（QA） | `390×844`・`1280×720`・`1280×800`（参考 `360×740`）でレイアウト崩れがなく、プレイ中に `document.documentElement.scrollHeight <= window.innerHeight` および横スクロールなし（`scrollWidth <= clientWidth`）であること。 | 寸法計測値ログ＋各幅スクリーンショット |
| **AC-27** | ブラウザ実測（QA） | `390×844` プレイ画面上の全ネジ `.screw-hit` および全操作ボタンの `getBoundingClientRect()` が **幅・高さともに `>= 44px`**（設計理論値 `45.22px`）であること。 | 計測値一覧ログ（最小幅・最小高） |
| **AC-28** | ブラウザ実測（QA） | ネジ回転飛翔・板回転落下・箱完成に動きが付き、アニメーション実行中の連続タップ（連打）で二重加算や状態不整合が発生せず、完了後に入力ロックが確実に解除されること。 | 連打操作ログ＋最終状態確認 |
| **AC-29** | ブラウザ実測（QA） | `prefers-reduced-motion: reduce` エミュレーション下で CSS の `!important` リセットおよび JS 短縮処理が効き、状態遷移と入力ロック解除が破綻しないこと。 | CSS 確認＋エミュレーション実測ログ・スクショ |
| **AC-30** | ブラウザ実測（QA） | 配色 HEX・コントラスト比（通常文字 `>= 4.77:1`, UI境界 `>= 3.10:1`）が設計書どおり実装され、記号トグル ON でネジ・ゴースト・箱・予告箱に SVG 単色記号7種（●▲◆■★✚▼）が表示されること。 | 記号 OFF/ON 比較スクショ＋CSS 値照合 |
| **AC-31** | ブラウザ実測（QA） | 外部音源リクエスト0件、WebAudio 合成（6種：要件4種含む）実装、ミュート切替＋保存動作、`navigator.vibrate` が存在チェック＋`try/catch` ガード付きで非対応環境エラー0件。 | ネットワーク0件・Consoleエラー0件・ミュート実測ログ |
| **AC-32** | 静的確認・配信確認 | vanilla HTML/CSS/JS（ES Modules）のみ、ビルド工程・フレームワーク・外部素材・Canvas・物理エンジン・実行時生成・スコープ外機能（ランキング／広告／課金／アイテム／時間制限）ゼロ、相対パスで静的配信可能。 | ファイル一覧・`grep` 検査・ローカル HTTP 配信ログ |
| **AC-33** | 静的確認・セキュリティ | 外部API・個人情報・シークレット・公開禁止情報・TODO/FIXME・不要コメントアウト・`console.log` デバッグ残存・`innerHTML` 可変連結 XSS リスクなし、Console エラー0件。 | `grep` スキャンログ・Console ログ・`docs/review.md` |
| **AC-34** | 運用・ドキュメント確認 | `README.md` に①ローカル起動手順、②ステージ再生成手順（コマンド・シード変更）、③GitHub Pages 有効化手順が明記。単一ライター原則遵守、ES-02 削除ゼロ、ES-01（リポジトリ作成／`git push`／Pages 公開）未実行。 | `README.md` 実物・`git status --short`・`docs/gate-log.md` |

---

## 8. 実装ステップ（工程3：開発者向け実行手順）

1. `js/geometry.js` を作成し、幾何定数・3種形状の包含判定・可視率・覆い判定・制約一括検査・SVG パス生成関数を実装する。
2. `js/logic.js` を作成し、`js/geometry.js` を import した上で、不変状態遷移・イベント列返却・箱選択（左優先）・連鎖・板落下・詰み／クリア判定・スナップショット無制限 Undo・ヒント（タイブレーク規則通り）・星評価・`verifySolution` を実装する。
3. `tools/generate-stages.mjs` を作成し、`js/geometry.js` と `js/logic.js` を import して逆算生成・3系統レイアウト（`bars_weave` / `frame_stack` / `scattered_layers`）・素朴戦略シミュレーション（`N=50`）・確定閾値フィルタ・CLI 引数対応を実装し、実行して `js/stages.js`（40ステージ）を生成する。
4. `tests/geometry.test.mjs`, `tests/logic.test.mjs`, `tests/stages.test.mjs`, `tests/generator.test.mjs` を作成し、`node --test` で全件 PASS を確認する。
5. `index.html` と `style.css` を作成し、作業台ブルーグレーテーマ・7色パレット・木目／金属 SVG `<pattern>`・Lucide インライン SVG アイコン・スマホ1画面縦構成／PC2カラム・`prefers-reduced-motion`（`!important`）を実装する。
6. `js/main.js` を作成し、SVG 盤面・ゴースト表示・記号表示SVG描画・イベント列アニメ再生・入力ロック＆安全タイムアウト・WebAudio 6種合成・`navigator.vibrate` 安全ガード・`localStorage` 保存＆メモリフォールバック・ステージ選択・クリア／詰みモーダル（ステージ40終端制御含む）を実装する。
7. `README.md` を作成し、①ローカル HTTP 起動手順、②ステージ再生成（コマンド・シード変更）＆テスト実行手順、③GitHub Pages 有効化手順を記載する。
8. 最終確認として `node --test` 全件 PASS およびローカル HTTP 配信下での動作確認を行う。

---

## 9. 設計判断・トレードオフ（ADR）

| ADR | 決定内容 | 検討した代替案 | 採用理由・トレードオフ |
|---|---|---|---|
| ADR-01 | 棒状（`bar`）を半円カプセル形状とし、空きスロット2点方向にフィット配置する | 軸平行またはランダム角度の角丸矩形棒を盲目配置する | 任意角度回転時の点包含判定と SVG 描画が誤差ゼロで一致し、試行生成で B2〜B5 が 0% → 40/40 (0.5秒以内) へ劇的に改善したため。 |
| ADR-02 | L字（`lShape`）は直交6頂点ポリゴン（角丸なし）とする | 外縁・内隅に角丸を付ける | `isPointInPlate` の2長方形和集合と視覚輪郭を完全一致させ、判定と見た目のズレをゼロにするため。 |
| ADR-03 | `js/` の補助モジュールを増やさず基本4ファイルに収める | `audio.js`, `storage.js`, `constants.js` へ分割する | 要件の「ファイル構成（基本形）」と完全一致させ、静的配信時の HTTP リクエスト数と保守複雑度を抑えるため。 |
| ADR-04 | 記号表示（●▲◆■★✚▼）を単色 SVG 幾何パスで描画する | Unicode 文字を `<text>` で直接描画する | iOS / Android / Windows 環境で `★` や `✚` がカラー絵文字に置換され、コントラストと色覚配慮が崩れるリスクを排除するため。 |
| ADR-05 | 帯4・帯5の採用閾値に `naiveDeadlockRate >= 0.04` を設定する | 全帯 `>= 0.00` とする | 序盤は遊びやすく終盤は考える手応えが出る難易度勾配をデータで保証するため（B4+B5 小計 `532ms`、B1〜B3 込み全5帯目安 `601ms` で生成可能）。 |
| ADR-06 | `js/stages.js` 本文に生成時刻を含めない | タイムスタンプを記録する | 同一シードでの出力バイト完全一致（AC-18 再現性）を担保するため。 |

---

## 10. セキュリティチェックリスト・完了定義

- [x] ハードコードされたシークレットや認証情報を含まない設計
- [x] 外部 API 通信・外部 CDN・外部素材・個人情報収集・アクセス解析なし
- [x] システム境界での入力検証（`localStorage` JSON 読込の型・値域検証と破損時フォールバック）
- [x] XSS 防止（動的文字列は `textContent` / `setAttribute` で設定し、`innerHTML` に可変値を連結しない）
- [x] TODO・デバッグログ残存・公開禁止情報を含まない方針
- [x] 全実装ステップが具体的なファイルパス・関数名付きで曖昧さなく実行可能
- [x] 要件にない機能（ランキング・広告・課金・アイテム・時間制限・物理演算）を一切追加していない
- [x] 設計委任15項目・ゲート1申し送り事項をすべて確定し、ES-05 未決事項ゼロ
