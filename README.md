# ねじはずし工房

重なった木目・金属調の板に打たれた色付きネジをタップで外し、同色3本で満杯になる箱へ集めるオリジナルパズルゲームです。vanilla HTML / CSS / JavaScript（ES Modules）と SVG 描画、WebAudio 合成効果音のみで構成されており、ビルド工程や外部素材・外部通信なしで動作します。

## 特徴

- 全40ステージ（5帯構成・逆算生成・検証済みデータ同梱）
- 3種の板形状（角丸長方形・回転可能な棒状・L字）と木目・金属 SVG テクスチャ
- 覆われたネジのゴースト表示、板の回転落下、箱完成・補充・空き穴からの連鎖移動
- 回数無制限の「1手戻す」、最初からやり直す、理由付きヒント表示
- 色覚多様性配慮の7色パレット＋単色 SVG 幾何記号の表示切替（●▲◆■★✚▼）
- WebAudio 合成効果音（ミュート切替対応）と `navigator.vibrate` 安全ガード
- `prefers-reduced-motion: reduce` 対応、`localStorage` 進行保存と例外時メモリフォールバック
- スマホ縦画面最優先の1画面収まりレイアウト（PC幅は2カラム表示）

## ファイル構成

```text
index.html                 # エントリ HTML（プレイ画面・ステージ選択・モーダル・SVG定義）
style.css                  # デザイントークン・レスポンシブ・アニメーション・reduced-motion
js/
  geometry.js              # 幾何計算・板形状包含判定・覆い判定・SVGパス（単一モジュール）
  logic.js                 # ゲーム状態遷移・イベント列・Undo・ヒント・星評価（UI非依存）
  stages.js                # 生成・検証済み全40ステージデータ
  main.js                  # UI・SVG描画・アニメーション・入力ロック・Audio/振動・保存
tools/
  generate-stages.mjs      # 逆算ステージ生成スクリプト（Node CLI）
tests/
  geometry.test.mjs        # 幾何計算テスト
  logic.test.mjs           # ゲームロジックテスト
  stages.test.mjs          # 全40ステージ検証テスト
  generator.test.mjs       # ステージ生成再現性テスト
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

検証対象：幾何計算（`AC-16`）、ロジック（`AC-01`〜`AC-13`）、全40ステージ可解性・配分・幾何・難易度帯（`AC-14`〜`AC-17`）、生成再現性（`AC-18`）。

## ステージ再生成の手順

全40ステージは `tools/generate-stages.mjs` でシード付き逆算生成され、`js/stages.js` に出力されます。`GENERATOR_META` には生成時刻や経過時間を含めないため、同じシードと引数で再実行するとバイト単位で完全に同一のデータが生成されます。

```bash
# 標準の再生成（既定シード 20261227 で全40ステージを js/stages.js へ出力）
node tools/generate-stages.mjs

# シードや出力先・試行回数を変更する例
node tools/generate-stages.mjs --seed 20270101 --out js/stages.js --trials 50

# 特定帯のみ小規模生成する例（テスト・確認用）
node tools/generate-stages.mjs --seed 12345 --band 1 --limit 2 --out /tmp/sample-stages.js
```

### 主な CLI オプション

| オプション | 既定値 | 説明 |
|---|---|---|
| `--seed <uint32>` | `20261227` | 全体ベースシード |
| `--out <path>` | `js/stages.js` | 出力先ファイルパス |
| `--trials <int>` | `50` | 素朴戦略シミュレーション回数 |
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
