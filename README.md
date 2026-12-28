# ねじはずし工房

重なった木目・金属調の板に打たれた色付きネジをタップで外し、同色3本で満杯になる箱へ集めるオリジナル物理パズルゲームです。vanilla HTML / CSS / JavaScript（ES Modules）と SVG 描画、自作の決定論的2D剛体物理エンジン（`js/physics.js`）、WebAudio 合成効果音のみで構成されており、ビルド工程・外部素材・外部物理エンジン・外部通信なしで動作します。

## 特徴（v2）

- **決定論的2D剛体物理（`js/physics.js`）**
  - 残り2本以上：`fixed`（固定）
  - 残り1本：`hanging`（その1本のネジを支点に重力方向へ回転・ぶら下がり、他板と衝突停止）
  - 残り0本：`free`（自由落下）→ 初期非重複の下方板への乗っかり・傾き・滑り（`resting`）または盤面下端抜け消失（`fallen`）
  - 支え板の回転・落下・消失による連鎖落下
  - 全アクティブプレートの現在物理ポーズに基づく動的覆い判定（`isScrewCovered`）
- **広告ゲーム風・情報量多めのリッチ UI**
  - ロイヤルコバルト背景 × ゴールド真鍮二重枠 × コーナーリベット × 3Dキャンディ／アーケードボタン
  - ステージリボン、進捗バー、リアルタイム星予報ゲージ（`calcStars` 共用）、コンボ・物理状態バッジ（`SWING` / `DROP` / `REST` / `FALL`）
  - 光沢ドームネジ、ポーズ追従の空きネジ穴、支点ヒンジリング、パーティクル／ポップアップ演出
- **全40ステージ（5帯構成・物理込み逆算生成・検証済みデータ同梱）**
  - 物理向け3系統レイアウト（`shelf_cascade` / `pendulum_gate` / `bars_weave`）を均等分散
  - 全40面が物理シミュレーション込みで空き穴0回クリア可能
- **操作・補助・アクセシビリティ**
  - 物理ポーズと状態まで完全復元する無制限「1手戻す（Undo）」、最初からやり直す、物理優先度付きヒント
  - 色覚多様性配慮の7色パレット＋単色 SVG 幾何記号の表示切替（●▲◆■★✚▼）
  - WebAudio 合成効果音（8種・コンボ音程シフト・ミュート切替）と `navigator.vibrate` 安全ガード
  - `prefers-reduced-motion: reduce` 対応（`!important` リセット＋演出簡略化）
  - `localStorage` 進行保存と例外時メモリフォールバック
  - スマホ縦画面 `390×844` 1画面無スクロール＆`44px` 以上タップ領域、PC 幅2カラム無スクロール

## ファイル構成

```text
index.html                 # エントリ HTML（リッチ1画面レイアウト・ゲージ・SVG定義・モーダル）
style.css                  # ロイヤルコバルト×ゴールド真鍮・二重枠・3Dボタン・レスポンシブ・reduced-motion
js/
  geometry.js              # 凸多角形分解・重心・座標変換・pose対応覆い判定・幾何検査（単一モジュール）
  physics.js               # 自作・決定論的2D剛体物理エンジン（DOM非依存）
  logic.js                 # ゲーム状態遷移・イベント列・フレーム列・完全Undo・ヒント・星評価（UI非依存）
  stages.js                # 物理込み生成・検証済み全40ステージデータ（物理指標metrics含む）
  main.js                  # リッチUI・SVG描画・フレーム再生・FX・入力ロック・Audio/振動・保存
tools/
  generate-stages.mjs      # Nodeで実行する物理込み逆算ステージ生成スクリプト
tests/
  geometry.test.mjs        # 幾何・凸多角形・重心・動的覆いテスト
  physics.test.mjs         # 2D剛体物理単体テスト（支点回転・乗っかり・連鎖・決定論性）
  logic.test.mjs           # ゲームロジック・完全Undo・ヒント・決定論性テスト
  stages.test.mjs          # 全40ステージ物理込み可解性・配分・幾何・物理指標テスト
  generator.test.mjs       # ステージ生成バイト完全一致再現性テスト
```

## ローカル起動方法

ES Modules を使用しているため、`file://` で直接開くのではなくローカル HTTP サーバー経由で起動してください。

```bash
# 例1: Python 3 を使用
python3 -m http.server 8000

# 例2: Node の npx serve を使用（任意）
# npx serve .
```

起動後、ブラウザで `http://localhost:8000/` を開いてください。

## テスト実行手順

Node.js（標準テストランナー `node --test`）でブラウザ不要の自動テストを実行できます。

```bash
node --test
```

検証対象：幾何・動的覆い判定（`AC-11`, `AC-22`）、2D剛体物理（`AC-07`〜`AC-11`, `AC-17`, `AC-19`）、ロジック・完全 Undo（`AC-01`〜`AC-18`）、全40ステージ物理込み可解性・配分・幾何・物理指標閾値（`AC-20`〜`AC-23`）、生成再現性（`AC-24`）。

## 物理対応ステージ再生成の手順

全40ステージは `tools/generate-stages.mjs` でシード付き・物理シミュレーション込み逆算生成され、`js/stages.js` に出力されます。`GENERATOR_META` には生成時刻や経過時間を含めないため、同じシードと引数で再実行するとバイト単位で完全に同一のデータが生成されます。

```bash
# 標準の再生成（既定シード 20261229・trials 25 で全40ステージを js/stages.js へ出力）
node tools/generate-stages.mjs

# シードや出力先・試行回数を変更する例
node tools/generate-stages.mjs --seed 20270101 --out js/stages.js --trials 25

# 特定帯のみ小規模生成する例（テスト・確認用）
node tools/generate-stages.mjs --seed 12345 --band 1 --limit 2 --out /tmp/sample-stages.js
```

### 主な CLI オプション

| オプション | 既定値 | 説明 |
|---|---|---|
| `--seed <uint32>` | `20261229` | 全体ベースシード |
| `--out <path>` | `js/stages.js` | 出力先ファイルパス |
| `--trials <int>` | `25` | 物理込み素朴戦略シミュレーション回数 |
| `--band <1-5\|all>` | `all` | 生成対象の帯（`1`〜`5` または `all`） |
| `--limit <int>` | 帯の標準面数 | 各帯の生成上限面数 |

再生成後は必ずテストを実行し、全件 PASS を確認してください。

```bash
node --test
```

## GitHub Pages 有効化の手順

本プロジェクトはビルド不要の相対パス静的構成のため、そのまま GitHub Pages で配信できます。

1. GitHub 上にリポジトリを作成し、本プロジェクトのファイルを対象ブランチ（例：`main`）へ push します。
2. リポジトリ画面で **Settings** → **Pages** を開きます。
3. **Build and deployment** の **Source** で **Deploy from a branch** を選択します。
4. **Branch** で公開ブランチ（例：`main`）とフォルダ **`/ (root)`** を選択し、**Save** をクリックします。
5. 数分後に表示される公開 URL（`https://<ユーザー名>.github.io/<リポジトリ名>/`）へアクセスし、動作確認します。
