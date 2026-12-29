# QA 検証ログ — ねじはずし工房（工程4：検証）

## 前提

### 読込済み入力ファイル（全文確認済み）
すべてプロジェクトフォルダ `/Volumes/RHSSD/02_開発/neji` 内（指定された隔離ブラウザ検証証跡・スクリーンショット5枚のみ例外参照）。
- `.agents/agents/qa.md`
- `docs/requirements.md`（AC-01〜AC-34）
- `docs/design.md`（1〜10章）
- 実装ファイル一式：`index.html`, `style.css`, `js/geometry.js`, `js/logic.js`, `js/main.js`, `tools/generate-stages.mjs`, `tests/geometry.test.mjs`, `tests/logic.test.mjs`, `tests/stages.test.mjs`, `tests/generator.test.mjs`, `README.md`
- 隔離ヘッドレス Chrome 実測証跡（`http://127.0.0.1:8765/`）：
  - `qa_browser_report.json`
  - `qa_browser_report_part2.json`
  - `qa_mobile_390x844.png`
  - `qa_mobile_symbols_on.png`
  - `qa_mobile_stages.png`
  - `qa_mobile_clear.png`（アニメ再生完了待ち後の撮り直し最新版）
  - `qa_pc_1280x800.png`

### 検証環境・対象
- **最新状態（QA 2周目）**：Bug 1（Medium）・Bug 2（Medium）・Bug 6（Low）の修正および全40ステージ再生成後の再検証を実施。
  - 追加確認ファイル：`index.html`, `tests/logic.test.mjs`, `tests/stages.test.mjs`, `js/stages.js`, `style.css`
  - 追加隔離ヘッドレス Chrome 実測証跡（`http://127.0.0.1:8766/`）：`qa_browser_report_r2.json`、最新スクリーンショット4枚（`qa_mobile_390x844.png`, `qa_mobile_symbols_on.png`, `qa_mobile_clear.png`, `qa_pc_1280x800.png`）
- 対象コミット：1周目 `762c877` ／ 2周目 作業ツリー上の修正一式（未コミット確認）
- 単体・結合テスト実行：`node --test`（Node 標準テストランナー）
- ブラウザ実測：隔離ヘッドレス Chrome（`390×844` / `1280×720` / `1280×800` / 参考 `360×740`）
- 書き込み制限：単一ライター原則に従い、本ファイル `docs/qa-log.md` のみ作成・更新。ソースコード・設計書・他役成果物は未変更。
- サーバー管理：本サブエージェント内では新規ローカル HTTP サーバーを起動していない。

## 決めたこと

- **検証対象と判定粒度**：`docs/requirements.md` の完了条件 **AC-01〜AC-34 全34件** を1件ずつ、実測コマンド出力・実ブラウザ JSON 数値・スクリーンショット視覚観察に基づいて「合格 / 不合格 / ブロック」で判定した。
- **重大度分類基準**：`.agents/agents/qa.md` の定義（Critical / High / Medium = ブロック・差し戻し、Low = 記録のみ・非ブロック）を採用した。
- **QA 1周目の判断履歴**：Bug 1（`/favicon.ico` 404 → AC-33 不合格・Medium）、Bug 2（`bars_weave` 等の板形状比率乖離 → AC-17 不合格・Medium）、Bug 3（`360×740` 参考幅 `41.07px` → Low）として1周目を不合格（差し戻し）とした。
- **QA 2周目の判断（最新）**：
  - Bug 1（Medium）・Bug 2（Medium）・Bug 6（Low）はいずれも実測で **解消済み** を確認。AC-17 および AC-33 を **合格** へ更新（AC-01〜AC-34 全34件 **合格**）。
  - 新S01視覚反証確認で発見した「外せるネジ（中心点が上板外）の視覚円・ヒット円が上板に一部遮蔽される箇所」（**Bug 7**）は、要件 `docs/requirements.md:133` の中心点基準および設計 `docs/design.md:709` の `.screw-hit` 寸法基準に適合し、露出部から操作可能かつ全40面可解であるため **重大度 Low（非ブロック・強い改善推奨：`.plate-path { pointer-events: none; }` 等）** として記録した。
  - **総合判定（QA 2周目・最新）**：Critical **0** / High **0** / Medium **0** / Low **4**（Bug 3, 4, 5, 7）のため **合格** とする（Low のみは非ブロック確定ルールに準拠）。

## 決めていないこと（未決事項）

- **詰みモーダルの実ブラウザ UI キャプチャ未取得**：1周目・2周目（`qa_browser_report_r2.json`: `"deadlockModal": { "foundOnStage": false }`）とも、ランダムプレイで自然詰みに到達できず実ブラウザ UI キャプチャは未取得。ロジック単体（AC-08）・詰み後 Undo 自動テスト（`tests/logic.test.mjs:322-355`）・モーダル配線コード確認（`index.html:269-278`, `js/main.js:995-998, 1099-1105`）で補完済み。
- **クロスブラウザ（Safari / Firefox / 実機 iOS・Android）検証**：本環境では隔離ヘッドレス Chrome のみ実測済み。実機振動 API（`navigator.vibrate`）および WebAudio の実聴確認は人間による最終確認事項とする。
- **Bug 7 の改善対応要否（人間最終確認事項）**：`style.css` の `.plate-path` へ `pointer-events: none;` を付与するか等の改善判断は、完了報告時の残件として人間・設計／開発へ引き継ぐ。
- **ES-01（不可逆操作）**：GitHub リポジトリ作成・`git push`・GitHub Pages 公開は未実行。完了前判定通過後に人間の明示承認待ち。

## サマリー（最新：QA 2周目）

- QA 周回数：**2 周目**（1周目履歴は以下にそのまま保持）
- 完了条件（AC-01〜AC-34）実施件数：**34** / 合格：**34** / 不合格：**0** / ブロック：**0**
- 自動テスト（`node --test`）：**20 / 20 PASS**（fail 0, skipped 0, todo 0, 所要 `157.454292ms`）
- ブラウザコンソール衛生（`qa_browser_report_r2.json`）：`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`（**完全0件**）
- 重大度別残件数：Critical **0** / High **0** / Medium **0** / Low **4**（Bug 3, Bug 4, Bug 5, Bug 7／解消済み：Bug 1, Bug 2, Bug 6）
- 総合判定：**合格**（Low 残件4件は記録のみ・非ブロック）

---

## QA 1周目 検証履歴（記録保持）

- QA 周回数：**1 周目**
- 完了条件（AC-01〜AC-34）実施件数：**34** / 合格：**32** / 不合格：**2**（AC-17, AC-33） / ブロック：**0**
- 自動テスト（`node --test`）：**20 / 20 PASS**（fail 0, skipped 0, todo 0, 所要 `154.487917ms`）
- 重大度別不具合件数：Critical **0** / High **0** / Medium **2** / Low **4**
- 総合判定：**不合格（差し戻し）**（Medium 指摘2件の解消を要する）

### 自動テスト実測ログ（`node --test`）
```text
✔ AC-18: 同一シード再生成でバイト完全一致 (88.475166ms)
✔ AC-16: roundedRect の点包含判定と角丸境界・inset (1.883958ms)
✔ AC-16: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス (1.1305ms)
✔ AC-16: lShape 4向き（TL/TR/BL/BR）の包含判定・直交6頂点SVGパス (0.557666ms)
✔ AC-16: 覆い判定・可視率・完全隠蔽板禁止・距離検査 (1.084792ms)
✔ AC-01: 箱優先（同色2箱時は左優先）と状態不変性 (0.884458ms)
✔ AC-02: 空き穴移動（最左 null スロット格納） (0.439708ms)
✔ AC-03: 空き穴満杯時の拒否（状態・手数・history 不変） (0.133875ms)
✔ AC-04: 覆われたネジの拒否 (0.362084ms)
✔ AC-05 / AC-06: 箱完成・補充・予告進行および単発/多段連鎖自動移動（左から順） (0.546667ms)
✔ AC-06: 非左詰め（抜けた穴を null のまま保持し、新ネジは最左 null へ格納） (0.214208ms)
✔ AC-07 / AC-09: 板の落下と覆い解除およびクリア判定・星評価 (0.969583ms)
✔ AC-08: 詰み判定（成立・非成立） (0.762333ms)
✔ AC-10 / AC-11: 無制限 Undo（落下後・連鎖後・詰み後）と restart (0.2ms)
✔ AC-12: ヒント優先1（板落下優先→最少板→ID昇順）・優先2（空き穴行き） (0.36825ms)
✔ AC-13: logic/geometry が DOM 非依存で Node 実行可能 (0.058541ms)
✔ AC-14: 全40ステージが解の一例で空き穴0回クリア可能 (7.31275ms)
✔ AC-15: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合 (0.489542ms)
✔ AC-16: 全40ステージが幾何制約に完全適合 (5.721792ms)
✔ AC-17: レイアウト型3系統分散・必須メタ情報・難易度閾値適合 (0.205458ms)
ℹ tests 20 / pass 20 / fail 0 / cancelled 0 / skipped 0 / todo 0 / duration_ms 154.487917
```

### 全40ステージ実測統計（`js/stages.js`, `GENERATOR_META`: seed `20261227`, trials `50`, totalTries `609`）
| 帯 | 面数 | ネジ数 (min/med/max) | 板数 (min/med/max) | 重なり深さ (min/med/max) | 覆われ割合 (min/med/max) | 初期箱入り率 (min/med/max) | 素朴戦略詰み率 (min/med/max) | 空き穴中央値 (min/med/max) | レイアウト型分布 |
|---|---:|---|---|---|---|---|---|---|---|
| 帯1 (1-5) | 5 | 12 / 15 / 18 | 3 / 3 / 4 | 2 / 3 / 3 | 0.1667 / 0.3333 / 0.3333 | 0.6667 / 0.7 / 0.75 | 0 / 0 / 0 | 0 / 0 / 0 | bars_weave:2, frame_stack:2, scattered_layers:1 |
| 帯2 (6-15) | 10 | 21 / 24 / 27 | 4 / 5 / 6 | 2 / 3 / 4 | 0.1667 / 0.2302 / 0.3333 | 0.4762 / 0.6 / 0.75 | 0 / 0 / 0 | 0 / 0 / 0.5 | frame_stack:4, scattered_layers:3, bars_weave:3 |
| 帯3 (16-25) | 10 | 30 / 33 / 36 | 6 / 6 / 7 | 3 / 3 / 4 | 0.2 / 0.25 / 0.4242 | 0.3462 / 0.4545 / 0.5909 | 0 / 0 / 0.1 | 0 / 0 / 2 | scattered_layers:4, bars_weave:3, frame_stack:3 |
| 帯4 (26-35) | 10 | 36 / 39 / 42 | 7 / 7 / 9 | 3 / 4 / 4 | 0.2821 / 0.3611 / 0.5128 | 0.3158 / 0.4066 / 0.5357 | 0.04 / 0.08 / 0.32 | 0 / 1 / 2 | bars_weave:4, frame_stack:3, scattered_layers:3 |
| 帯5 (36-40) | 5 | 45 / 45 / 45 | 9 / 9 / 10 | 4 / 4 / 5 | 0.3333 / 0.3778 / 0.5111 | 0.2333 / 0.3333 / 0.4545 | 0.04 / 0.16 / 0.52 | 0 / 1 / 5 | frame_stack:2, scattered_layers:2, bars_weave:1 |

**レイアウト型ごとの実板形状数（反証実測）**：
| `layoutType` | 面数 | `roundedRect` | `bar` | `lShape` | `docs/design.md` 4.2節の想定比率 |
|---|---:|---:|---:|---:|---|
| `bars_weave` | 13 | 66 (81.5%) | **15 (18.5%)** | 0 (0.0%) | `bar` **85%以上**＋補助 `roundedRect` |
| `frame_stack` | 14 | 41 (47.7%) | **0 (0.0%)** | 45 (52.3%) | `lShape` 約55%＋`roundedRect` 約30%＋`bar` **約15%** |
| `scattered_layers` | 13 | 59 (70.2%) | **2 (2.4%)** | 23 (27.4%) | `roundedRect` 約40%＋`lShape` 約30%＋`bar` **約30%** |
| 合計 | 40 | 166 | 17 | 68 | 素材分布：`lightWood`:59, `midWood`:51, `darkWood`:49, `metal`:48, `slate`:44 |

※ `bars_weave` 13面の内訳：S01(`bar:2`), S04(`bar:0`), S08(`bar:0`), S11(`bar:2`), S14(`bar:0`), S17(`bar:0`), S20(`bar:3`), S23(`bar:2`), S26(`bar:0`), S29(`bar:5`), S32(`bar:0`), S35(`bar:0`), S38(`bar:1`)。7面で棒が0本。

## 完了条件の検証結果（1周目記録 — 2周目で AC-17・AC-33 を合格へ更新済 → 全34件合格）

| 完了条件 | 合否 | 証跡・観察事実 |
|---|---|---|
| **AC-01** 外すルール（箱優先） | 合格 | `node --test` PASS（`tests/logic.test.mjs:34-48`、同色2箱時の左優先 `index 0`・元状態不変性・`bufferUsedCount=0`）。 |
| **AC-02** 外すルール（空き穴移動） | 合格 | `node --test` PASS（`tests/logic.test.mjs:50-60`、最左 `null` スロット格納・`bufferUsedCount=1`）。 |
| **AC-03** 外すルール（空き穴満杯時の拒否） | 合格 | `node --test` PASS（`tests/logic.test.mjs:62-95`、`blocked (bufferFull)` 返却・盤面/箱/空き穴/手数/`history` 不変）。 |
| **AC-04** 外すルール（覆われたネジの拒否） | 合格 | `node --test` PASS（`tests/logic.test.mjs:97-106`、`blocked (covered)` と理由文返却・状態不変）。 |
| **AC-05** 箱の完成と補充 | 合格 | `node --test` PASS（`tests/logic.test.mjs:108-162`、`boxComplete`→`boxEnter` 発行、`queue` 先頭補充・予告3個進行）。 |
| **AC-06** 空き穴からの自動移動と連鎖 | 合格 | `node --test` PASS（`tests/logic.test.mjs:108-194`、単発/多段連鎖の左順 `["b1","b2","b3","c1","c2"]`・非左詰め `null` 保持）。 |
| **AC-07** 板の落下と覆い解除 | 合格 | `node --test` PASS（`tests/logic.test.mjs:196-220`、最後1本で `plateFall` 発生・`activePlateIds` 除去・下ネジ解放）。 |
| **AC-08** 詰み判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs:222-257`、成立 `deadlock`・非成立 `playing` 両ケース PASS）。 |
| **AC-09** クリア判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs:196-220`、`clear` イベント・`calcStars(0)=3, (1)=2, (3)=2, (4)=1`）。 |
| **AC-10** 1手戻す（Undo） | 合格 | `node --test` PASS（`tests/logic.test.mjs:259-292`、複数手・板落下後 Undo・履歴空時 `null`）。QA 読み取り専用 Node 検証で詰み後 Undo（`deadlock`→`playing`, moves `5`→`4`, buffer `5`→`4`）も正常確認。なお、連鎖後・詰み後の明示アサーション不足は **Bug 6 (Low)** として記録。 |
| **AC-11** 最初からやり直す | 合格 | `node --test` PASS（`tests/logic.test.mjs:285-291`、初期配置・空き穴全 `null`・手数0・履歴空・`playing` 復元）＋ブラウザ実測 `moveUndoRestart`（`remAfterRestart: 18, movAfterRestart: 0`）。 |
| **AC-12** ヒント判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs:294-331`、優先1「板も外せます」・優先2「空き穴」両ケース）＋ブラウザ実測 `hint`（`hintNodes: 1`, `"このネジはいまの箱に入ります"`）。 |
| **AC-13** ロジックの UI 非依存とイベント列 | 合格 | `node --test` PASS（`tests/logic.test.mjs:333-337`）＋`grep` で `js/logic.js`, `js/geometry.js` 内に `window|document|localStorage|navigator|AudioContext` が0件。`tapScrew` がイベント配列を返し不変遷移。 |
| **AC-14** 40ステージ全件の可解性（空き穴0回クリア） | 合格 | `node --test` PASS（`tests/stages.test.mjs:15-23`、40/40 `ok=true, bufferUsedCount=0`）＋QA 別途 Node 検証で S40（45手・空き穴0回クリア）確認。 |
| **AC-15** 色本数・箱行列・配分整合性 | 合格 | `node --test` PASS（`tests/stages.test.mjs:25-67`）＋QA 追加実測（全板ネジ本数 `minP=2, maxP=6`、3の倍数、隣接組異色、全色使用、組数差 `<= 1`）。 |
| **AC-16** 幾何制約の完全適合 | 合格 | `node --test` PASS（`tests/geometry.test.mjs` 全4件＋`tests/stages.test.mjs:69-74`）＋QA 追加実測（`badPlateCount: 0, nonBarRot: 0, badTypes: 0`）。 |
| **AC-17** レイアウト型分散・難易度指標帯適合 | **不合格** | `node --test`（必須メタ12項目・帯別難易度閾値・`layoutType` ラベル分散 `13/14/13`）自体は PASS したが、反証実測で **`bars_weave` の `bar` が 15/81枚 (18.5%)・7面が `bar: 0`、`frame_stack` が `bar: 0/86枚`、`scattered_layers` が `bar: 2/84枚` (2.4%)** と `docs/design.md` 4.2節の比率仕様から大幅に乖離していることを確認（**Bug 2: Medium**）。 |
| **AC-18** 生成の再現性 | 合格 | `node --test` PASS（`tests/generator.test.mjs:8-34`、同一シード `--seed 12345 --band 1 --limit 2 --trials 20` の2回出力がバイト完全一致）。`GENERATOR_META` に時刻・`elapsedMs` 不含を確認。 |
| **AC-19** 単一モジュール共用 | 合格 | `grep` 実測で `js/logic.js`, `js/main.js`, `tools/generate-stages.mjs`, `tests/geometry.test.mjs`, `tests/stages.test.mjs` がすべて `js/geometry.js` を import。`isPointInPlate`, `getPlateVisibleRatio`, `isScrewCovered`, `validateStageGeometry` の定義は `js/geometry.js` のみ。 |
| **AC-20** SVG盤面描画とオリジナル表現 | 合格 | `<svg id="board-svg" viewBox="0 0 360 450">` 描画、`<canvas>` 0件（`grep` 確認）、木目3種・金属2種 `<pattern>`、タイトル「ねじはずし工房」。`qa_mobile_390x844.png` で角丸長方形・斜め棒状板と木目パターン、ゴースト破線ネジを視覚確認。 |
| **AC-21** ゴースト表示・覆われネジタップ反応 | 合格 | `qa_mobile_390x844.png` / `qa_mobile_symbols_on.png` で覆われネジ6本が最前面板の上に半透明・破線リングで表示。`qa_browser_report.json` `ghostTap`: `beforeRem="18"→afterRem="18"`, `beforeMoves="0"→afterMoves="0"`, `hasShake: true`, トースト `"上の板に覆われているため外せません"`。 |
| **AC-22** プレイ画面の表示項目と箱・空き穴UI | 合格 | `qa_mobile_390x844.png`・`qa_pc_1280x800.png`・`qa_browser_report_part2.json`（`activeBoxChildren: 2`, `previewChildren: 3`, `bufferChildren: 5`）で面・残・手・ベスト・箱2個・予告3個・空き穴5個・戻す/ヒント/やり直す/一覧/記号/音ボタンを確認。`moveUndoRestart`: `rem 18→17→18, mov 0→1→0`。（スマホヘッダー余白の狭さは **Bug 4: Low**）。 |
| **AC-23** 詰みモーダル・クリアモーダル | 合格 | **クリアモーダル（S01最新版 `qa_mobile_clear.png`）**：`clearModalVisible: true`, `clearMoves: "18"`, `clearBufferUsed: "0"`, `clearStarsAria: "星3個獲得"`, `starCount: 3`, `unlockedMax: 2`, `records["1"]={bestMoves:18, bestStars:3}`, `nextHidden: false`, `nextDisabled: false`。**クリアモーダル（S40 `qa_browser_report_part2.json`）**：`clearModalVisible: true`, `clearMoves: "45"`, `clearBufferUsed: "0"`, `nextDisabled: true`, `nextText: "全ステージ完了"`, `savedUnlockedMax: 40`, `savedRec40={bestMoves:45, bestStars:3}`。**詰みモーダル**：ロジック単体（AC-08）＋`index.html:269-278`・`js/main.js:995-998, 1099-1105` 配線確認済み（実ブラウザ UI キャプチャ未取得のため未決事項に記載）。 |
| **AC-24** ステージ選択画面と解放制御 | 合格 | `qa_mobile_stages.png` および `qa_browser_report.json` `stageSelect`: `cardCount: 40`, `stage1Disabled: false`, `stage2Disabled: true`, `progressText: "解放 1 / 40"`, `scrollWidth: 390 === innerWidth: 390`。01は解放・未クリア枠、02〜40は錠アイコン・未解放・`disabled`。 |
| **AC-25** `localStorage` 保存とフォールバック | 合格 | ①通常保存：S01 クリア後に `unlockedMax: 2`, `records["1"]={bestMoves:18,bestStars:3}`, `muted: true`, `showSymbols: true` 保存。②遮断：`storageBlocked` で `stageText:"01", screwCount:18, symbolsBtnWorks:true`（非クラッシュ）。③破損 JSON：`corruptedStorage` で `stageText:"01", screwCount:18, remainingText:"18"`（安全フォールバック）。`js/main.js:102-130` で全読み書き `try/catch` 確認。 |
| **AC-26** レスポンシブ＆1画面収まり（スクロールなし） | 合格 | 実測：`390×844`（`scrollHeight: 844 <= 844, scrollWidth: 390 <= 390, noScroll: true`）、`1280×800`（`800 <= 800, 1280 <= 1280, noScroll: true`）、`1280×720`（`720 <= 720, 1280 <= 1280, noScroll: true`）、`360×740`（`740 <= 740, 360 <= 360, noScroll: true`）。 |
| **AC-27** タップ領域44px以上 | 合格 | 主基準 `390×844`：全18ネジ `minScrewW: 45.22px, minScrewH: 45.22px >= 44px`、全6ボタン `minBtnW: 44px, minBtnH: 44px >= 44px`。PC `1280×800`：`minScrewW: 67.66px, minScrewH: 67.66px >= 44px`。（参考幅 `360×740` の `41.07px` は **Bug 3: Low** として記録）。 |
| **AC-28** アニメーション・入力ロック | 合格 | `js/main.js:792-930, 1109-1140` でネジ回転飛翔・板回転落下・箱完成・`isAnimating` ロック＋`try/finally` 安全解除を確認。ブラウザ実測 `rapidTapLock`: 連打で `beforeRem: 18→afterRem: 17`, `beforeMoves: 0→afterMoves: 1`, `diffMatchesOne: true`（二重加算なし）。 |
| **AC-29** `prefers-reduced-motion` 対応 | 合格 | `style.css:888-895` に `!important` 付き短縮ルールを確認。ブラウザ実測 `stage40Clear`：`reducedMotionMatch: true`, `plateTransitionDur: "1e-05s"`, `btnTransitionDur: "1e-05s"` かつ45手クリア完了・モーダル表示・保存まで破綻なし。 |
| **AC-30** 色覚多様性パレット＆記号表示切替 | 合格 | `node -e` 実測で全パレットペアが `docs/design.md` と完全一致（最低文字比 `4.77:1`, 最低ネジ縁比 `3.10:1`）。`qa_mobile_symbols_on.png` で全ネジ・ゴースト・箱2個・予告箱3個に単色 SVG 記号（▲◆●）表示を確認（JSON の `screwSymbolCount: 0` はテスト側セレクタ不一致）。 |
| **AC-31** WebAudio 効果音・ミュート・振動 | 合格 | `js/main.js:132-264` で6種 WebAudio 合成（要件4種含む）、外部音源リクエスト0件（`externalRequests: []`）、`muteToggle`: `ariaPressed: "true", savedMuted: true, volumeOffVisible: true`。`navigator.vibrate` は存在チェック＋`try/catch` ガード済みで例外0件（非ユーザー起動時の Chrome 警告は参考注記）。 |
| **AC-32** スコープ外機能不存在・技術構成遵守 | 合格 | `ls`・`grep` で vanilla HTML/CSS/JS（ES Modules）のみ、ビルド設定・外部素材・`<canvas>`・物理エンジン・実行時生成・ランキング/広告/課金/アイテム/時間制限なし、すべて相対パス（`./style.css`, `./js/main.js`）を確認。 |
| **AC-33** セキュリティ・コード衛生 | **不合格** | `grep` スキャン（外部通信・シークレット・TODO/FIXME・`console.log`・`innerHTML`/`eval`）は0件、`pageExceptions: []`、`externalRequests: []`。しかし `index.html` の favicon 未設定により **`http://127.0.0.1:8765/favicon.ico` の 404 コンソールエラーが実測で複数回発生**（`qa_browser_report.json`: 4件、`part2`: 5件）しているため、「コンソールエラー0件」を満たさず不合格（**Bug 1: Medium**）。 |
| **AC-34** README・工程運用・不可逆操作停止 | 合格 | `README.md` に①ローカル起動方法（35〜47行）、②ステージ再生成手順・シード変更方法・確認テスト（59〜88行）、③GitHub Pages 有効化手順（90〜98行）をすべて明記。`git status --short` クリーン、ES-02 無承認削除・ES-01（リポジトリ作成／`git push`／Pages 公開）の未実行を確認。 |

## エッジケース・エラー状態の検証結果

| 検証項目 | 合否 | 証跡・観察事実 |
|---|---|---|
| `localStorage` 例外（遮断）環境での動作 | 合格 | `qa_browser_report.json` `storageBlocked`: `stageText: "01", screwCount: 18, symbolsBtnWorks: true`（例外0件、メモリ保持継続）。 |
| `localStorage` 破損 JSON 読込時のフォールバック | 合格 | `qa_browser_report_part2.json` `corruptedStorage`: `stageText: "01", screwCount: 18, remainingText: "18"`（安全フォールバック）。 |
| 連打による二重加算・状態不整合耐性 | 合格 | `qa_browser_report_part2.json` `rapidTapLock`: 連打後も手数 `+1`・残り `-1`（`diffMatchesOne: true`）。 |
| 最終ステージ40クリア時の終端制御 | 合格 | `qa_browser_report_part2.json` `stage40Clear`: `nextDisabled: true`, `nextText: "全ステージ完了"`, `unlockedMax: 40`。 |
| 覆われネジ・満杯時タップの無副作用性 | 合格 | `tests/logic.test.mjs` PASS、`qa_browser_report.json` `ghostTap`（手数・残り不変、シェイク・トースト確認）。 |
| 履歴空時の Undo 呼び出し | 合格 | `tests/logic.test.mjs:262, 283` で `undo(s0) === null` を確認。 |
| 詰み状態からの Undo 復元 | 合格 | QA 読み取り専用 Node 実行で確認（`deadlock`→`playing`, moves `5`→`4`, buffer `5`→`4`）。 |
| `navigator.vibrate` 非許可環境 | 合格（参考注記） | `qa_browser_report_part2.json` に自動テストの非ユーザー起動（`dispatchEvent`）に起因する Chrome 警告 `Blocked call to navigator.vibrate because user hasn't tapped on the frame...` が記録されたが、`js/main.js:257-262` の存在チェック＋`try/catch` により例外・クラッシュ0件。実ユーザー操作時は発生しない。 |
| `qa_browser_report.json` 内セレクタ不一致の精査 | 確認済み | `symbolsToggle.screwSymbolCount: 0` および `activeBoxCount: 0` は自動テスト側セレクタ不一致による計測ミスであり、`qa_mobile_symbols_on.png` および `part2` の `activeBoxChildren: 2` で正常描画を確認済み。初回 `stage1Clear` の `clearModalVisible: false` も待機不足で、撮り直し済み `qa_mobile_clear.png` で正常表示を確認済み。 |

## 視覚・アクセシビリティ検証結果

- **`qa_mobile_390x844.png`（スマホ縦・記号OFF）**：
  - 視覚的な証拠から、作業台ブルーグレー背景・ホーロー白トレー・灰青グリッド盤面・木目パターン板（斜め棒状2枚＋角丸長方形2枚）が1画面にスクロールなしで収まっていることが観察される。
  - 視覚的な証拠から、集める箱2個（藍青・山吹、`0/3`）、予告箱3個（朱赤・山吹・藍青）、空き穴5個、下段操作ボタン3個（戻す・ヒント・やり直す）がいずれも折り返し・はみ出しなく整列していることが観察される。
  - 視覚的な証拠から、上の板に覆われた6本のネジが半透明＋破線リングのゴーストとして最前面板の上に明確に視認できることが観察される。
  - 反証観察：視覚的な証拠から、上部ヘッダー中央の HUD 数値列（`01 18 0`）とラベル（`面 残 手`）の水平間隔がやや狭く窮屈な印象を受ける（重なり・文字切れは無い → **Bug 4: Low**）。またステージ1は4枚すべて木目系で金属板が含まれていない（全40面では `metal`:48, `slate`:44 が均等割当されている）。
- **`qa_mobile_symbols_on.png`（スマホ縦・記号ON）**：
  - 視覚的な証拠から、ヘッダー右から2番目の記号切替ボタンが焼き真鍮色のアクティブ状態に変化していることが観察される。
  - 視覚的な証拠から、集める箱2個（藍青▲・山吹◆）、予告箱3個（朱赤●・山吹◆・藍青▲）、外せるネジ、ゴーストネジすべてに単色の白（山吹のみ鉄黒）の幾何記号が明瞭に描画され、OS カラー絵文字化していないことが観察される。
- **`qa_mobile_stages.png`（スマホ縦・ステージ選択）**：
  - 視覚的な証拠から、4列×10行のステージカードで「01」のみ焼き真鍮枠・白抜き星3個・「未クリア」、「02」〜「40」は灰青背景・錠アイコン・「未解放」と一目で区別できることが観察される。
  - 視覚的な証拠から、最下行（37〜40）の「未解放」文字下部がスクロール領域下端で見切れているが、右端に縦スクロールバーが観察され、横スクロールやヘッダー崩れは無い。
- **`qa_mobile_clear.png`（スマホ縦・ステージ1クリアモーダル最新版）**：
  - 視覚的な証拠から、半透明暗幕の中央に「ステージクリア」見出し（青磁緑）、塗りつぶされた山吹色の星3個、手数「18」・空き穴使用「0」、「次のステージ」（焼き真鍮プライマリボタン）、「もう一度」・「ステージ選択」が重なり・はみ出しなく表示されていることが観察される。
  - 視覚的な証拠から、背後のヘッダーは「面 01 残 0 手 18 ベスト 18 / ★3」、箱2個と予告3個は破線枠「完了」／空状態になっていることが観察される。
  - 反証観察：視覚的な証拠から、「次のステージ」ボタン末尾に右矢印アイコン（`→`）が付与されており、`docs/design.md:158` の「ボタン末尾の無意識な `→` 付与を行わない」と微不整合がある（同 `249` 行目には `arrow-right` 指定あり → **Bug 5: Low**）。
- **`qa_pc_1280x800.png`（PC 2カラム・記号ON）**：
  - 視覚的な証拠から、左操作カラム（箱・予告・空き穴・操作ボタン3個）と右 SVG 盤面の2カラム構成で1画面にスクロールなしで収まり、ヘッダーに「ねじはずし工房」ブランド名が表示されていることが観察される。
  - 視覚的な証拠から、ヘッダー左端の `<`（ステージ選択）ボタンに焼き真鍮の `2px solid` フォーカスリングが鮮明に表示されていることが観察される。
  - 視覚的な証拠から、盤面内ネジ（実測 `67.66px`）の記号（▲◆●）とゴースト破線リングが非常に大きく視認しやすい。

## リグレッション・セキュリティ確認結果

- **既存機能リグレッション**：`node --test` 20/20 PASS（新規プロジェクト初版のため既存破壊なし）。
- **機微情報露出なし**：**合格**（`grep` で API キー・トークン・パスワード・秘密鍵・公開禁止情報 0件）。
- **外部通信・外部素材なし**：**合格**（`grep` で `http(s)://` は SVG 名前空間文字列 `http://www.w3.org/2000/svg` のみ、`fetch` / `XHR` / 外部リクエスト0件）。
- **XSS・コード衛生**：**合格**（`innerHTML`, `outerHTML`, `eval`, `new Function`, TODO/FIXME, `console.log` いずれも0件。`js/main.js` は `textContent` 代入27箇所・`setAttribute` 18箇所で安全描画）。
- **入力検証・境界値**：**合格**（`localStorage` JSON 読込時の `sanitizeSave` で型・値域・version 厳密検証＋`try/catch` 保護、`tools/generate-stages.mjs` の CLI 引数検証済み）。
- **コンソールエラー0件**：**不合格**（`/favicon.ico` の 404 のみ発生 → **Bug 1: Medium**）。
- **認証境界**：該当なし（アカウント・認証機能はスコープ外）。

## 不具合チケット一覧

### Bug 1: `index.html` の favicon 未設定による `/favicon.ico` 404 コンソールエラー
- **重大度**: **Medium**（AC-33「コンソールエラー0件」の明示条件に抵触。実害はタブアイコン欠損のみでゲーム動作影響なしのため High ではなく Medium 判定。`index.html` 1行追加で完全解消可能）
- **該当する完了条件**: AC-33（セキュリティ・コード衛生：コンソールエラーが0件であること）
- **再現手順**:
  1. ローカル HTTP サーバー（例：`python3 -m http.server 8765`）で本プロジェクトを配信する。
  2. ブラウザで `http://127.0.0.1:8765/` を開き、DevTools Console / Network タブを確認する。
- **期待結果**: コンソールエラーが 0 件であること（404 応答が発生しないこと）。
- **実測結果**: `index.html` に `<link rel="icon" ...>` が無いためブラウザが既定で `/favicon.ico` を要求し、`Failed to load resource: the server responded with a status of 404 (File not found) (http://127.0.0.1:8765/favicon.ico)` が発生（`qa_browser_report.json` で4件、`qa_browser_report_part2.json` で5件）。
- **影響**: ゲームプレイ自体は正常だが、AC-33 の「コンソールエラー0件」を文字通り満たさず、ブラウザタブのアイコンも欠損する。
- **最小修正範囲**: `index.html` の `<head>` 内に外部リクエスト不要なインライン SVG data URI の `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,...">` を1行追加する。

### Bug 2: `bars_weave` 等で `bar` 形状が極端に欠落し、設計書のレイアウト型仕様と大幅に乖離
- **重大度**: **Medium**（機能・コンテンツの部分的不具合。40/40 可解・幾何制約適合のため Critical/High ではないが、`docs/design.md` 4.2節の形状比率仕様から大幅に乖離）
- **該当する完了条件**: AC-17（レイアウト型3系統分散）／ `docs/requirements.md:227`（単調な配置の繰り返しにしない）／ `docs/design.md:425-427`
- **再現手順**:
  1. 同梱 `js/stages.js` の全40ステージについて、`layoutType` 別の `plate.type` 出現数を集計する。
- **期待結果**: `docs/design.md:425-427` の通り、`bars_weave` は `bar` 85%以上、`frame_stack` は `bar` 約15%、`scattered_layers` は `bar` 約30%の板構成になること。
- **実測結果**:
  - `bars_weave`（13面・計81枚）：`bar` **15枚 (18.5%)**、`roundedRect` 66枚 (81.5%)。特に **7面（S04, S08, S14, S17, S26, S32, S35）が `bar: 0`**（`roundedRect` のみ）で、S38 も `bar: 1` のみ。
  - `frame_stack`（14面・計86枚）：`bar` **0枚 (0.0%)**、`lShape` 45枚、`roundedRect` 41枚。
  - `scattered_layers`（13面・計84枚）：`bar` **2枚 (2.4%)**、`roundedRect` 59枚、`lShape` 23枚。
  - 原因箇所：`tools/generate-stages.mjs:619-641`。板配置の試行ループ（最大35回）内で毎回 `choosePlateType()` を引き直しているため、細い `bar` が `matching.length < need` や `isPlateInBoard` で落ちやすく、たまたま `roundedRect` を引いた試行のみ通過するサバイバーシップ・バイアスが発生している。
- **影響**: 名前上は `bars_weave` でも棒が1本もない角丸長方形のみの面が大半を占め、3系統レイアウトによる盤面バリエーションが損なわれる。
- **最小修正範囲**: `tools/generate-stages.mjs` の `tryBuildCandidate` で、板ごとの `plateType` を試行ループ外で確定させる（または `bars_weave` 等の `bar` 最低割合検査を追加）した上で `js/stages.js` を再生成し、`node --test` 全件 PASS を確認する。

### Bug 3: 参考幅 `360×740` で最小ネジタップ領域が `41.07px`（`< 44px`）
- **重大度**: **Low**（主保証幅 `390×844` 以上および PC 幅は `>= 44px` を完全充足。`360×740` は設計書 `docs/design.md:234` 上の参考確認サイズであり非ブロック）
- **該当する完了条件**: AC-27（参考）
- **再現手順**:
  1. ビューポート `360×740` でプレイ画面を開き、`.screw-hit` の `getBoundingClientRect()` を計測する。
- **期待結果**: 参考幅でも可能なら `44px × 44px` 以上。
- **実測結果**: `svgRect = { w: 360, h: 424 }` と高さ制約で縮小し、`minScrewW = 41.07px, minScrewH = 41.07px`（1画面無スクロール `scrollHeight === 740` は維持）。なお主基準 `390×844` は `45.22px × 45.22px`、PC `1280×800` は `67.66px × 67.66px` で合格。
- **影響**: 高さ740px以下の極小端末でネジのタップ領域が約 `2.9px` 小さくなる。

### Bug 4: スマホ幅 `390×844` ヘッダー中央 HUD 指標の水平間隔が狭い
- **重大度**: **Low**（見た目・可読性の軽微改善余地。折り返し・重なり・はみ出し無し、非ブロック）
- **該当する完了条件**: AC-22（視覚品質）
- **再現手順**:
  1. `390×844` でプレイ画面を開き、ヘッダー中央（`面 01`, `残 18`, `手 0`, `ベスト -`）を確認する。
- **期待結果**: 各指標が十分な間隔でひと目で分離して読めること。
- **実測結果**: `qa_mobile_390x844.png` で `gap: 8px` のため数値 `01 18 0` が視覚的に接近している（`qa_mobile_clear.png` の `01 0 18 18 / ★3` もやや窮屈）。
- **影響**: 初見での数値識別がややしづらいが機能影響なし。

### Bug 5: クリアモーダル「次のステージ」ボタン末尾の矢印アイコンに関する設計書内矛盾
- **重大度**: **Low**（デザイン規律上の軽微な不整合、非ブロック）
- **該当する完了条件**: `docs/design.md:158` vs `docs/design.md:249`
- **再現手順**:
  1. `qa_mobile_clear.png` および `index.html:254-260` を確認する。
- **期待結果**: 設計方針と実装表現が一貫していること。
- **実測結果**: `docs/design.md:158` には「ボタン末尾の無意識な `→` 付与を行わない」と記載される一方、`docs/design.md:249` には `次のステージ | arrow-right` と記載され、実装は後者に従って `→` SVG アイコンを描画している。
- **影響**: 機能影響なし。意図的アイコンであれば設計書 158 行目の注記整理、削除するなら `index.html:256-259` 削除で整合する。

### Bug 6: `tests/logic.test.mjs` の AC-10 テスト名と実装アサーションの軽微な乖離
- **重大度**: **Low**（本体コードは正常動作、自動テスト網羅性の改善余地、非ブロック）
- **該当する完了条件**: AC-10（テスト証跡）
- **再現手順**:
  1. `tests/logic.test.mjs:259-292` のテスト本体を確認する。
- **期待結果**: テスト名「無制限 Undo（落下後・連鎖後・詰み後）と restart」どおり、連鎖直後・詰み直後の Undo も自動アサートされること。
- **実測結果**: 実際には `makeBasicStage()`（6本・連鎖なし・詰みなし）の連続 Undo と板落下後 Undo のみ検証している（QA が読み取り専用 Node スクリプトで詰み後 Undo の正常動作を確認済み）。
- **影響**: 将来のリファクタ時に連鎖後／詰み後 Undo の退行を自動検知できない。
- **QA 2周目ステータス**: **解消（クローズ）**

---

## QA 2周目 再検証結果（最新）

### 1. 指摘修正の検証結果（Bug 1 / Bug 2 / Bug 6）
| チケット | 1周目重大度 | 修正確認内容・実測証跡 | 2周目判定 |
|---|---|---|---|
| **Bug 1**（AC-33 favicon 404） | Medium | `index.html:7` にインライン SVG data URI の `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,...">` を確認。`qa_browser_report_r2.json` で **`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`** を実測確認（完全0件）。 | **解消（AC-33 合格）** |
| **Bug 2**（AC-17 `bars_weave` 等 `bar` 欠落） | Medium | 新40ステージ実測で `bars_weave`: **`bar` 75/82枚 (91.5%)**, `roundedRect` 7枚 (8.5%), `lShape` 0枚。`frame_stack`: `lShape` 49/90枚 (54.4%), `roundedRect` 26枚 (28.9%), **`bar` 15/90枚 (16.7%・全15本 `rotation` 0°/90°)**。`scattered_layers`: `roundedRect` 34 (37.0%), `bar` 29 (31.5%), `lShape` 29 (31.5%)。`tests/stages.test.mjs:108-141` に比率アサーションも追加・PASS。 | **解消（AC-17 合格）** |
| **Bug 6**（AC-10 テスト網羅性） | Low | `tests/logic.test.mjs:285-355` に連鎖後 Undo（`bufferToBox` 後の全状態復元）および詰み後 Undo（`deadlock`→`playing`・全状態復元）の明示アサーションを追加・PASS。 | **解消（クローズ）** |

### 2. 自動テスト再実行結果（`node --test`・2周目）
```text
✔ AC-18: 同一シード再生成でバイト完全一致 (87.7875ms)
✔ AC-16: roundedRect の点包含判定と角丸境界・inset (1.092083ms)
✔ AC-16: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス (0.77325ms)
✔ AC-16: lShape 4向き（TL/TR/BL/BR）の包含判定・直交6頂点SVGパス (0.229916ms)
✔ AC-16: 覆い判定・可視率・完全隠蔽板禁止・距離検査 (0.969208ms)
✔ AC-01: 箱優先（同色2箱時は左優先）と状態不変性 (1.141792ms)
✔ AC-02: 空き穴移動（最左 null スロット格納） (0.503167ms)
✔ AC-03: 空き穴満杯時の拒否（状態・手数・history 不変） (0.110834ms)
✔ AC-04: 覆われたネジの拒否 (0.113209ms)
✔ AC-05 / AC-06: 箱完成・補充・予告進行および単発/多段連鎖自動移動（左から順） (0.363333ms)
✔ AC-06: 非左詰め（抜けた穴を null のまま保持し、新ネジは最左 null へ格納） (0.154916ms)
✔ AC-07 / AC-09: 板の落下と覆い解除およびクリア判定・星評価 (0.440958ms)
✔ AC-08: 詰み判定（成立・非成立） (0.866375ms)
✔ AC-10 / AC-11: 無制限 Undo（落下後・連鎖後・詰み後）と restart (0.583333ms)
✔ AC-12: ヒント優先1（板落下優先→最少板→ID昇順）・優先2（空き穴行き） (0.399125ms)
✔ AC-13: logic/geometry が DOM 非依存で Node 実行可能 (0.072166ms)
✔ AC-14: 全40ステージが解の一例で空き穴0回クリア可能 (6.384458ms)
✔ AC-15: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合 (0.503917ms)
✔ AC-16: 全40ステージが幾何制約に完全適合 (6.69425ms)
✔ AC-17: レイアウト型3系統分散・必須メタ情報・難易度閾値適合 (0.472458ms)
ℹ tests 20 / pass 20 / fail 0 / cancelled 0 / skipped 0 / todo 0 / duration_ms 157.454292
```

### 3. 新40ステージ実測統計（`js/stages.js`, `GENERATOR_META`: seed `20261227`, trials `50`, totalTries `763`）
| 帯 | 面数 | ネジ数 (min/med/max) | 板数 (min/med/max) | 重なり深さ (min/med/max) | 覆われ割合 (min/med/max) | 初期箱入り率 (min/med/max) | 素朴戦略詰み率 (min/med/max) | 空き穴中央値 (min/med/max) | レイアウト型分布 |
|---|---:|---|---|---|---|---|---|---|---|
| 帯1 (1-5) | 5 | 12 / 18 / 18 | 3 / 4 / 4 | 2 / 3 / 3 | 0.1111 / 0.1667 / 0.4444 | 0.6 / 0.7 / 0.75 | 0 / 0 / 0 | 0 / 0 / 1 | bars_weave:2, frame_stack:2, scattered_layers:1 |
| 帯2 (6-15) | 10 | 21 / 21 / 27 | 4 / 5 / 6 | 2 / 3 / 4 | 0.1905 / 0.2619 / 0.3333 | 0.381 / 0.5459 / 0.6316 | 0 / 0 / 0 | 0 / 0 / 0 | frame_stack:4, scattered_layers:3, bars_weave:3 |
| 帯3 (16-25) | 10 | 30 / 33 / 36 | 6 / 7 / 7 | 3 / 3 / 4 | 0.2121 / 0.2727 / 0.4167 | 0.3636 / 0.4227 / 0.5238 | 0 / 0 / 0 | 0 / 0 / 2.5 | scattered_layers:4, bars_weave:3, frame_stack:3 |
| 帯4 (26-35) | 10 | 36 / 40.5 / 42 | 7 / 8.5 / 9 | 3 / 3 / 5 | 0.2564 / 0.2857 / 0.4762 | 0.2727 / 0.3757 / 0.4828 | 0.04 / 0.13 / 0.2 | 0 / 0 / 1 | bars_weave:4, frame_stack:3, scattered_layers:3 |
| 帯5 (36-40) | 5 | 45 / 45 / 45 | 9 / 9 / 10 | 4 / 4 / 5 | 0.3333 / 0.4222 / 0.5333 | 0.2917 / 0.3214 / 0.4286 | 0.04 / 0.06 / 0.1 | 0 / 0 / 2 | frame_stack:2, scattered_layers:2, bars_weave:1 |

**新40ステージ レイアウト型ごとの実板形状数**：
| `layoutType` | 面数 | `roundedRect` | `bar` | `lShape` | `docs/design.md` 4.2節仕様 |
|---|---:|---:|---:|---:|---|
| `bars_weave` | 13 | 7 (8.5%) | **75 (91.5%)** | 0 (0.0%) | `bar` 85%以上＋補助 `roundedRect` → **達成** |
| `frame_stack` | 14 | 26 (28.9%) | **15 (16.7%)** | **49 (54.4%)** | `lShape` 約55%＋`roundedRect` 約30%＋`bar` 約15%（0°/90°のみ） → **達成** |
| `scattered_layers` | 13 | 34 (37.0%) | **29 (31.5%)** | **29 (31.5%)** | `roundedRect` 約40%＋`lShape` 約30%＋`bar` 約30% → **達成** |
| 合計 | 40 | 67 | 119 | 78 | 素材分布：`midWood`:64, `slate`:57, `darkWood`:49, `metal`:48, `lightWood`:46 |

※ `bars_weave` 13面全件の `bar` 本数：S01(4/4), S04(3/3), S08(6/6), S11(4/4), S14(5/5), S17(6/6), S20(6/7), S23(6/7), S26(7/8), S29(6/7), S32(6/7), S35(8/9), S38(8/9)。`frame_stack` の棒15本は全件 `rotation: 0` または `90`。

### 4. 実ブラウザ再検証・セキュリティスキャン結果（2周目）
- `qa_browser_report_r2.json`：
  - `consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`
  - `mobile390`: `stage: "01"`, `remaining: "18"`, `scrollHeight: 844 === innerHeight: 844`, `scrollWidth: 390 === innerWidth: 390`, `noScroll: true`, `minScrewW: 45.22`, `minScrewH: 45.22`, `minBtnW: 44`, `minBtnH: 44`, `activeBoxes: 2`, `previewChips: 3`, `bufferSlots: 5`, `faviconHref: "data:image/svg+xml,..."`
  - `barsWeaveStage`: `stageId: 1`, `layoutType: "bars_weave"`, `plateCounts: { bar: 4 }`
  - `stage1Clear`: `clearModalVisible: true`, `clearMoves: "18"`, `clearBufferUsed: "0"`, `clearStarsAria: "星3個獲得"`, `saved: { version: 1, unlockedMax: 2, records: { "1": { bestMoves: 18, bestStars: 3 } }, muted: false, showSymbols: true }`
  - `pc1280x800`: `stage: "01"`, `noScroll: true`, `minScrewW: 67.66`, `minScrewH: 67.66`
  - `deadlockModal`: `{ foundOnStage: false }`（ランダムプレイ未到達）
- コード衛生・外部通信スキャン：`http(s)://` は `index.html:7` の SVG data URI 名前空間および `js/main.js:19` の `SVG_NS` のみ。`fetch` / `XHR` / シークレット / `TODO` / `FIXME` / `console.log` / `innerHTML` / `eval` / `<canvas` / 物理エンジン すべて **0件**。

### 5. 視覚・アクセシビリティ再検証（2周目スクリーンショット4枚）
- **`qa_mobile_390x844.png`（新S01 `bars_weave`・記号OFF）**：
  - 視覚的な証拠から、アルミ金属ヘアライン板1枚＋木目板3枚の計4枚の棒状板が斜めに交差して重なり、1画面にスクロールなしで美しく収まっていることが観察される。
  - 視覚的な証拠から、最前面の暗木棒上に覆われゴーストネジ3本（藍青・破線リング）が半透明表示されていることが観察される。
  - **反証観察（重要：Bug 7 として起票）**：視覚的な証拠から、中心点が上板の外側にあるため「外せる（通常表示）」と判定されているネジのうち、**3か所**で視覚円の一部が上層の棒の下に潜っていることが観察される：
    1. **`s2`（`p0` 中木・山吹、`x=145.1, y=301.7`, `covered=false`）**：上層 `p2`（中木）と `p3`（暗木）の間に挟まれ、**視覚円の上側大半が隠れ、山吹色と溝の右端・下端の一部のみ露出**している。
    2. **`s6`（`p1` アルミ・山吹、`x=122.7, y=184.5`, `covered=false`）**：右縁の一部が `p2` の下にわずかに潜っている（判読十分）。
    3. **`s1`（`p0` 中木・朱赤、`x=257.6, y=262.6`, `covered=false`）**：下縁の一部が `p3` の下にわずかに潜っている（判読十分）。
- **`qa_mobile_symbols_on.png`（新S01・記号ON）**：
  - 視覚的な証拠から、箱2個（山吹◆・藍青▲）、予告3個（朱赤●・山吹◆・朱赤●）、全外せるネジ・ゴーストネジに単色 SVG 幾何記号が表示されていることが観察される。
  - 視覚的な証拠から、半隠れの **`s2`（山吹◆）** は記号ON時でも◆の左角〜上角が上層板に隠れ、右〜下の一部のみ見えている。
- **`qa_mobile_clear.png`（新S01クリアモーダル）**：
  - 視覚的な証拠から、ステージクリア見出し・星3個・手数18・空き穴使用0・「次のステージ」・「もう一度」・「ステージ選択」が重なりなく表示され、背後ヘッダーに「残 0 手 18 ベスト 18 / ★3」が正しく反映されていることが観察される。
- **`qa_pc_1280x800.png`（新S01 PC 2カラム・記号ON）**：
  - 視覚的な証拠から、アルミ板＋木目棒4枚の織り重ねが大きな2カラム右盤面に鮮明に描かれ、スクロールなしで収まっていることが観察される。半隠れの `s2` についても同様に一部のみ露出している。

### 6. 新規記録チケット（2周目・Low）

#### Bug 7: 中心点は上板外だが視覚円・ヒット円が上板と部分重複する外せるネジ（`.plate-path` がヒット領域を一部遮蔽）
- **重大度**: **Low**（非ブロック・強い改善推奨。`docs/requirements.md:133` の中心点基準仕様どおりであり、`.screw-hit` の矩形サイズは `45.22px >= 44px` で AC-27 基準を満たし、露出部分から操作可能・40/40 可解のため機能破綻ではない）
- **該当する完了条件**: AC-20 / AC-21 / AC-27（視覚・実効タップ品質）
- **再現手順**:
  1. 新S01（`bars_weave`）を `390×844` または `1280×800` で開き、`p0` の `s2`（`x=145.1, y=301.7`）を確認する。
  2. 全40ステージの外せるネジ総数873本に対し、上板との視覚円（`r=13`）・中心近傍（`r=6`）重なりを計測する。
- **期待結果**: 外せるネジの色・記号が明確に読め、上板によってタップイベントが奪われないこと。
- **実測結果**:
  - 新S01 `s2` は `isScrewCovered === false`（中心点が `p2`, `p3` 外）で仕様どおり外せる扱いだが、視覚円の大半が上層棒の下に潜っている（`qa_mobile_390x844.png`, `qa_mobile_symbols_on.png`, `qa_pc_1280x800.png`）。
  - 全40ステージ実測（`totalFree = 873`）：視覚円 `r=13` の一部重複 **`168本 (19.2%)`**、中心近傍 `r=6` まで接近 **`87本 (10.0%)`**、中心近傍16点中4〜8点が隠れる重度ケース **`59本 (6.8%)`**（例：S02 `s2` 外周10/16・内周7/16、S04 `s2` 外周9/16・内周8/16）。
  - `style.css:366-370` の `.plate-path` に `pointer-events: none` が設定されておらず、所属板 `<g class="plate-group">` 内（`js/main.js:728`）に配置された外せるネジの `.screw-hit`（`r=22`）のうち上板と重なる側がクリックイベントを奪われる。
- **影響**: プレイヤーが「外せるのに覆われて見える」「ネジの上側をタップしたのに反応しない」と感じる可能性がある。
- **推奨される最小改善案（今後の改善・人間判断時）**:
  1. **UI のみ（低リスク・即効）**：`style.css:366` の `.plate-path` に `pointer-events: none;` を追加する（これにより全873本で実効ヒット円 `r=22` が100%反応するようになる）。
  2. **視認性まで改善する場合**：生成スクリプトで「非覆われネジの中心が上板から一定距離以上離れる」制約を検討、または外せるネジの記号のみ視認配慮する。

### 7. QA 2周目 チケットステータス総括
- **解消済み（クローズ）**：Bug 1（Medium）, Bug 2（Medium）, Bug 6（Low）
- **残存（Low・非ブロック・記録のみ）**：
  - **Bug 3**（Low）：参考幅 `360×740` での最小ネジタップ領域 `41.07px`（主保証 `390×844` は `45.22px` 合格）
  - **Bug 4**（Low）：スマホ幅 `390×844` ヘッダー HUD 数値列の水平間隔がやや狭い
  - **Bug 5**（Low）：「次のステージ」ボタン末尾 `arrow-right` に関する `docs/design.md:158` vs `:249` の記述矛盾
  - **Bug 7**（Low・新規・改善推奨）：外せるネジの視覚・ヒット領域の部分重複（`.plate-path` の `pointer-events: none` 未設定）

---

## QA 差分再確認（工程5 必須-1修正 / コミット `1b4edc4`）

### 検証対象・証跡
- 対象コミット：`1b4edc4e5b3d50eb55c45c36f1c10a5715f2e1f4`（`style.css:370` に `.plate-path { pointer-events: none; }` の1行のみ追加。`git show 1b4edc4` で最小差分確認済み）
- 自動テスト：`node --test` **20 / 20 PASS**（fail 0, skipped 0, todo 0, 所要 `160.993958ms`）
- 実ブラウザヒットテスト実測（`qa_hittest_r3.json`）：
  - `platePathPointerEvents`: `"none"`
  - `freeScrewCount`: `15`
  - `totalSamples`: `135`
  - **`hitMatched`: `135` / `135`（`hitRate`: `100%`, `missedCount`: `0`, `missedSample`: `[]`）**
  - `scrollNoOverflow`: `true`

### Bug 7 ステータス更新
- **ヒット領域遮蔽（`.plate-path` が `.screw-hit` のクリックを奪う問題）**：**完全解消（実測 135/135 = 100% 命中）**。
- **視覚円 `r=13` の部分重複（中心点は上板外だが外周・記号の一部が上板下に潜る見た目）**：引き続き **Low（非ブロック・任意改善候補）** として記録継続。

### 差分再確認 総合判定
- **総合判定**：**合格**
- 重大度別残件：Critical **0** / High **0** / Medium **0** / Low **4**（Bug 3, Bug 4, Bug 5, Bug 7［視覚重複のみ］）
- 完了条件：AC-01〜AC-34 全 **34 / 34 合格**
- 書き込み権限遵守：`docs/qa-log.md` のみ更新（1・2周目履歴保持）。


---

# QA 検証ログ — ねじはずし工房（v2 仕様改訂 / 工程4：検証 1周目）

## 前提

### 読込済み入力ファイル（全文確認済み）
すべてプロジェクトフォルダ `/Volumes/RHSSD/02_開発/neji` 内（指定された隔離ブラウザ検証証跡・スクリーンショット6枚のみ例外参照）。
- `.agents/agents/qa.md`
- `docs/requirements.md`（v2 承認済み・AC-01〜AC-42）
- `docs/design.md`（v2 承認済み・1〜11章）
- `docs/qa-log.md`（既存 v1 記録・保持確認）
- 実装ファイル一式：`index.html`, `style.css`, `js/geometry.js`, `js/physics.js`, `js/logic.js`, `js/main.js`, `tools/generate-stages.mjs`, `tests/physics.test.mjs`, `tests/geometry.test.mjs`, `tests/logic.test.mjs`, `tests/stages.test.mjs`, `tests/generator.test.mjs`, `README.md`
- 隔離ヘッドレス Chrome / CDP 実測証跡（`http://127.0.0.1:8770/`）：
  - `v2_qa_browser_report.json`
  - `v2_mobile_390x844.png`
  - `v2_mobile_symbols_on.png`
  - `v2_mobile_swing.png`
  - `v2_mobile_resting.png`
  - `v2_mobile_clear.png`
  - `v2_pc_1280x800.png`

### 検証環境・対象
- **対象コミット**：`e941469`（`v2工程3完了: 2D剛体物理エンジン・広告ゲーム風リッチUI・物理対応40ステージ・テスト拡充`）
- **単体・結合テスト実行**：QA 自身で `node --test` を実行（29/29 PASS、所要 `496.032208ms`）
- **ステージ・衛生・コントラスト実測**：QA 自身で読み取り専用 Node コマンドおよび `grep` を実行
- **書き込み制限**：単一ライター原則に従い、`docs/qa-log.md` 末尾への追記のみ実施。既存 v1 記録・ソースコード・設計書・他役成果物は一切未変更。
- **サーバー管理**：本サブエージェント内では新規ローカル HTTP サーバーを起動していない。

## 決めたこと

- **検証対象と判定粒度**：`docs/requirements.md`（v2）の完了条件 **AC-01〜AC-42 全42件**を1件ずつ、実測コマンド出力・実ブラウザ JSON 数値・スクリーンショット6枚の直接視覚観察・コード確認に基づき「合格 / 不合格 / ブロック」で判定した。
- **重大度分類基準**：`.agents/agents/qa.md` に準拠（Critical / High / Medium = ブロック・差し戻し、Low = 記録のみ・非ブロック）。
- **Bug v2-1 の重大度判定（High）**：初期0手目の全画面（`v2_mobile_390x844.png`, `v2_mobile_symbols_on.png`, `v2_pc_1280x800.png`）で、未コンボ・物理イベント未発生にもかかわらず誤った **`×2` バッジ**と濃紺背景に対しコントラスト比 **`1.02:1〜1.19:1`**（ほぼ判読不能）の **`SWING` バッジ**が常時表示される不具合（`style.css:445` の `.state-badge { display: inline-flex; }` が `style.css:116` の `[hidden] { display: none; }` を詳細度同値の後勝ちで上書き）を確認。主要完了条件 **AC-27 / AC-30 / AC-37** に直結する視覚・情報整合・WCAG コントラスト違反であるため **High（ブロック・差し戻し）** と判定した。
- **総合判定（v2 QA 1周目）**：Critical **0** / High **1** / Medium **0** / Low **4**（AC-01〜AC-42：合格 **38** / 不合格 **3** / ブロック［工程待ち］ **1**）のため **不合格（差し戻し）** とする。

## 決めていないこと（未決事項）

- **v2 ブラウザレポート未収録の実測項目（2周目再検証で補足推奨）**：
  - `v2_qa_browser_report.json` には以下の個別実測フィールドが収録されていないため、QA 2周目の再撮影・再計測時に併せて確認することを推奨する（現時点ではコード・単体テスト・画像描画・v1 実績で補完確認済み）：
    - **AC-28**：覆われネジのタップ時のシェイク・理由トースト・状態不変（`ghostTap` ログ）
    - **AC-31**：詰みモーダル・ステージ選択画面（40面タイル・未解放選択不可）・ステージ40終端クリア（「全ステージ完了」無効化）の v2 実ブラウザ検証
    - **AC-32**：通常リロード後の永続化再読込および破損 JSON フォールバックの v2 実ブラウザ検証
    - **AC-35**：物理アニメーション再生中の連続タップ入力ロック（`rapidTapLock`）の v2 実ブラウザ検証
    - **AC-38**：ミュート切替トグル・設定保存の v2 実ブラウザ検証
- **レポート計測セレクタの軽微差異**：`v2_qa_browser_report.json` の `swingDemo.stateAttr: ""`・`restingDemo.stateP3: ""`・`allStates[].state: null`・`physicsBadge: ""` は、`.plate-group` に `data-state` 属性が未付与であることや取得タイミングに起因するレポート側の値であり、実際のスクリーンショット（`v2_mobile_swing.png`, `v2_mobile_resting.png`）では `SWING` / `REST` バッジと物理ポーズ・ヒンジリング・空き穴追従が正しく描画されていることを確認した。
- **クロスブラウザ（Safari / Firefox / 実機 iOS・Android）確認・実聴確認**：本環境は隔離ヘッドレス Chrome のみ。WebAudio 実聴・実機振動 API は人間による最終確認事項とする。
- **AC-42（ES-01 承認済み再コミット＆`git push`）**：完了前判定通過後に差分・対象ブランチを確認したうえで実行する工程待ち事項。

## サマリー（v2 QA 1周目）

- QA 周回数：**1 周目**（v2 仕様改訂）
- 完了条件（AC-01〜AC-42）実施件数：**42** / 合格：**38** / 不合格：**3**（AC-27, AC-30, AC-37） / ブロック（工程待ち）：**1**（AC-42）
- 自動テスト（`node --test`）：**29 / 29 PASS**（fail 0, cancelled 0, skipped 0, todo 0, 所要 `496.032208ms`）
- ブラウザコンソール衛生（`v2_qa_browser_report.json`）：`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`（**完全0件**）
- 重大度別件数：Critical **0** / High **1**（Bug v2-1） / Medium **0** / Low **4**（Bug v2-2, Bug v2-3, Bug v2-4, Bug v2-5）
- 総合判定：**不合格（差し戻し）**（Bug v2-1［High］の修正を要する）

---

## 1. 自動テスト実測ログ（`node --test`）

```text
✔ AC-24: 同一シード再生成でバイト完全一致（物理シミュレーション込み） (409.136208ms)
✔ AC-22: roundedRect の点包含判定と角丸境界・inset (1.61225ms)
✔ AC-22: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス (0.605959ms)
✔ AC-22: lShape 4向き（TL/TR/BL/BR）の包含判定・非重複2矩形・直交6頂点SVGパス (0.274667ms)
✔ AC-11 / AC-22: 凸多角形分解・重心計算・pose座標変換往復・動的覆い判定 (0.804708ms)
✔ AC-22: 覆い判定・可視率・完全隠蔽板禁止・距離検査 (1.528625ms)
✔ AC-01: 箱優先（同色2箱時は左優先）・コンボ増加・状態不変性 (5.704334ms)
✔ AC-02: 空き穴移動（最左 null スロット格納）とコンボリセット (1.37ms)
✔ AC-03: 空き穴満杯時の拒否（状態・物理ポーズ・手数・history 不変） (0.175291ms)
✔ AC-04: 覆われたネジの拒否 (0.186833ms)
✔ AC-05 / AC-06: 箱完成・補充・予告進行および単発/多段連鎖自動移動（左から順） (1.569875ms)
✔ AC-06: 非左詰め（抜けた穴を null のまま保持し、新ネジは最左 null へ格納） (1.421209ms)
✔ AC-11 / AC-13: 物理ぶら下がり・落下・クリア判定・星評価 (2.738917ms)
✔ AC-12: 詰み判定（成立・非成立） (1.154042ms)
✔ AC-14 / AC-15: 物理ポーズ・動的覆い・コンボ含む完全 Undo と restart (5.489625ms)
✔ AC-16: ヒント優先1（即落下→ぶら下がり→最少板→ID昇順）・優先2（空き穴行き） (0.44875ms)
✔ AC-17 / AC-18: logic/physics/geometry は DOM 非依存で決定論的 (0.18475ms)
✔ AC-07: 残りネジ2本以上の板は fixed を維持し動かない (1.169666ms)
✔ AC-08: 残り1本板は支点ピン誤差0.00pxでSVG +y方向へ回転し hanging になる (3.3315ms)
✔ AC-08: 1本支点ぶら下がりが初期非重複の他板と衝突停止する (1.715292ms)
✔ AC-09: 残り0本板が下方非重複プレートに着地・乗っかり（resting）する (0.92425ms)
✔ AC-09: 残り0本板が下端で傾き・滑りまたは落下消失（fallen）する (0.623291ms)
✔ AC-10: 支えプレートの回転・消失により resting 板が連鎖落下する (3.122ms)
✔ AC-11: ぶら下がり回転で下のネジが露出／新たに覆われる (1.196167ms)
✔ AC-17 / AC-19: 初期重なり板は ignorePlateIds により非爆発、同一操作列は完全決定論的 (1.452917ms)
✔ AC-20: 全40ステージが物理込みで解の一例により空き穴0回クリア可能 (298.034417ms)
✔ AC-21: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合 (0.543958ms)
✔ AC-22: 全40ステージが幾何制約に完全適合 (6.833875ms)
✔ AC-23: 物理対応レイアウト型3系統分散・物理指標＆難易度閾値適合 (0.695625ms)
ℹ tests 29 / suites 0 / pass 29 / fail 0 / cancelled 0 / skipped 0 / todo 0 / duration_ms 496.032208
```

## 2. v2 全40ステージ実測統計（`js/stages.js`）

- **`GENERATOR_META`**：`{"seed":20261229,"trials":25,"band":"all","limit":null,"totalTries":278}`（`elapsedMs`・`generatedAt` 等の時刻フィールド不含）
- **レイアウト型全体分布**：`shelf_cascade`: **13** / `pendulum_gate`: **14** / `bars_weave`: **13**（計40面）
- **板形状全体分布**：`bar`: 142 / `roundedRect`: 79 / `lShape`: 45（3種以内）
- **素材全体分布**：`lightWood`: 58 / `metal`: 57 / `darkWood`: 53 / `midWood`: 52 / `slate`: 46

| 帯 | 面数 | ネジ数 (min/med/max) | 板数 (min/med/max) | 重なり深さ | 覆われ割合 | 初期箱入り率 | 素朴詰み率 | 空き穴中央値 | `pivotSwingCount` | `plateLandingCount` | `swingUncoverCount` | `chainDropCount` | レイアウト分布 |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|
| 帯1 (1-5) | 5 | 15 / 15 / 18 | 3 / 3 / 4 | 2 / 2 / 2 | 0.0667 / 0.1111 / 0.1333 | 0.6429 / 0.6923 / 0.7857 | 0 / 0 / 0 | 0 / 0 / 0 | 3 / 4 / 7 | 0 / 0 / 0 | 0 / 1 / 3 | 0 / 0 / 0 | shelf:2, pend:2, bars:1 |
| 帯2 (6-15) | 10 | 21 / 27 / 27 | 5 / 5.5 / 6 | 2 / 2.5 / 3 | 0.1111 / 0.1574 / 0.3333 | 0.4444 / 0.5425 / 0.625 | 0 / 0 / 0.36 | 0 / 0 / 0 | 4 / 6 / 8 | 0 / 2 / 8 | 1 / 3 / 7 | 0 / 2 / 8 | pend:4, bars:3, shelf:3 |
| 帯3 (16-25) | 10 | 30 / 33 / 36 | 6 / 6.5 / 7 | 2 / 3 / 4 | 0.1212 / 0.1972 / 0.303 | 0.3333 / 0.4243 / 0.5 | 0 / 0 / 0.12 | 0 / 0 / 0 | 6 / 8 / 10 | 0 / 2.5 / 6 | 1 / 3.5 / 9 | 0 / 2.5 / 6 | bars:4, shelf:3, pend:3 |
| 帯4 (26-35) | 10 | 36 / 42 / 42 | 7 / 8 / 9 | 3 / 3 / 4 | 0.1538 / 0.2216 / 0.3333 | 0.3125 / 0.3769 / 0.5862 | 0.04 / 0.12 / 0.6 | 0 / 1 / 2 | 6 / 10 / 12 | 1 / 2 / 6 | 3 / 7 / 12 | 1 / 2 / 6 | shelf:4, pend:3, bars:3 |
| 帯5 (36-40) | 5 | 45 / 45 / 45 | 9 / 10 / 10 | 3 / 3 / 4 | 0.2 / 0.2222 / 0.3778 | 0.25 / 0.2778 / 0.4286 | 0.04 / 0.08 / 0.2 | 0 / 1 / 3 | 6 / 11 / 16 | 2 / 7 / 13 | 4 / 5 / 11 | 2 / 7 / 13 | pend:2, bars:2, shelf:1 |

※全数値が `docs/design.md` 5.4節の採用閾値帯内に収まることを確認（`tests/stages.test.mjs` PASS）。

---

## 3. 完了条件（AC-01〜AC-42）全42件の検証結果

| 完了条件 | 合否 | 証跡・観察事実 |
|---|---|---|
| **AC-01** 外すルール（箱優先） | 合格 | `node --test` PASS（`tests/logic.test.mjs`、同色2箱時は左優先 `index 0`・元状態不変・コンボ増加）。 |
| **AC-02** 外すルール（空き穴移動） | 合格 | `node --test` PASS（`tests/logic.test.mjs`、最左 `null` スロット格納・`bufferUsedCount+1`・`comboCount=0`）。 |
| **AC-03** 外すルール（空き穴満杯時の拒否） | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`blocked (bufferFull)` 返却、盤面・物理ポーズ・手数・`history` 不変）。 |
| **AC-04** 外すルール（動的覆われたネジの拒否） | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`blocked (covered)` 返却・状態不変）。 |
| **AC-05** 箱の完成と補充 | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`boxComplete`→`boxEnter`、予告3個進行）。 |
| **AC-06** 空き穴からの自動移動と連鎖 | 合格 | `node --test` PASS（`tests/logic.test.mjs`、左順 `["b1","b2","b3","c1","c2"]` 多段連鎖・非左詰め `null` 保持）。 |
| **AC-07** 物理状態（固定：`fixed`） | 合格 | `node --test` PASS（`tests/physics.test.mjs`、残り2本以上 `fixed`・`tx=ty=angle=0` 維持、`steps=0`）。 |
| **AC-08** 物理状態（1本支点ぶら下がり：`hanging`） | 合格 | `node --test` PASS（`tests/physics.test.mjs`、支点誤差 `< 1e-6 px`・SVG `+y` 回転・非重複他板と衝突停止）＋`v2_mobile_swing.png` 実画面確認（`p0` `rotate(100.90)`）。 |
| **AC-09** 物理状態（0本落下・乗っかり・消失） | 合格 | `node --test` PASS（`tests/physics.test.mjs`、`resting` 着地・傾き/滑り・`FALLEN_Y=490` 抜け `fallen`）＋`v2_mobile_resting.png` 実画面確認（`p3` `-139.24°` 着地）。 |
| **AC-10** 連鎖落下（サポート解除） | 合格 | `node --test` PASS（`tests/physics.test.mjs`、支え板 `fixed→hanging` および消失による `chainDroppedPlateIds` 発火と再落下着地/消失）。 |
| **AC-11** 動的覆い判定（`isScrewCovered`） | 合格 | `node --test` PASS（`tests/geometry.test.mjs`, `tests/physics.test.mjs`, `tests/logic.test.mjs`、回転・落下で「覆われ→露出」「露出→新たに覆われ」両方向確認）。 |
| **AC-12** 詰み判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs`、満杯かつ一致なし→`deadlock`、1本一致→`playing`）。 |
| **AC-13** クリア判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`status="clear"`, `stars` 評価）＋`v2_mobile_clear.png` 確認。 |
| **AC-14** 完全 Undo（物理ポーズ・状態含む） | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`resting→hanging→fixed` 復元・`comboCount`/`lastPhysicsTag`/動的覆い復元）＋`v2_qa_browser_report.json` `undoAfterSwing`（`movesAfterUndo: "4"`, `transformAfterUndo: ""`, `matchesInitial: true`）。 |
| **AC-15** 最初からやり直す | 合格 | `node --test` PASS（`tests/logic.test.mjs`、`restart` で全ポーズ・手数0・空き穴使用0・履歴空へ完全リセット）。 |
| **AC-16** ヒント判定 | 合格 | `node --test` PASS（`tests/logic.test.mjs`、優先1：即落下→ぶら下がり→最少板→ID昇順、優先2：空き穴行き明示）。 |
| **AC-17** 決定論性 | 合格 | `node --test` PASS（`tests/physics.test.mjs`, `tests/logic.test.mjs`、同一入力列で `poses` / `events` / `frames` が `deepEqual` 完全一致）。 |
| **AC-18** UI 非依存とイベント列／フレーム列 | 合格 | `node --test` PASS＋`grep` で `js/geometry.js`, `js/physics.js`, `js/logic.js` 内に `document|window|localStorage|navigator|AudioContext|requestAnimationFrame` **0件**。 |
| **AC-19** 物理テストスイート整備 | 合格 | `tests/physics.test.mjs` 新設・全8テストケース PASS（`fixed`/`hanging`/衝突停止/`resting`/傾き滑り/`fallen`/連鎖/動的覆い/`ignorePlateIds`/決定論性）。 |
| **AC-20** 40ステージ全件の物理込み可解性 | 合格 | `node --test` PASS（`tests/stages.test.mjs`、40/40 `ok=true, bufferUsedCount=0`, `298.03ms`）。 |
| **AC-21** 色本数・箱行列・5帯配分整合性 | 合格 | `node --test` PASS（`tests/stages.test.mjs`、全40面で5帯配分・3の倍数・各板2〜6本・隣接異色・全色使用・組数差 `<= 1`）。 |
| **AC-22** 幾何制約の完全適合 | 合格 | `node --test` PASS（`tests/geometry.test.mjs`, `tests/stages.test.mjs`、余白/距離/盤面内/可視率/形状3種/回転 `bar` のみ）。 |
| **AC-23** レイアウト型分散・物理＆難易度指標適合 | 合格 | `node --test` PASS（`tests/stages.test.mjs`）＋分布実測（`shelf_cascade:13, pendulum_gate:14, bars_weave:13`、全指標5.4節閾値内）。 |
| **AC-24** 生成の再現性（バイト完全一致） | 合格 | `node --test` PASS（`tests/generator.test.mjs`、`--seed 12345 --band 1 --limit 2 --trials 25` バイト完全一致、`elapsedMs`/`generatedAt` 不含）＋`GENERATOR_META` 確認。 |
| **AC-25** 単一モジュール共用 | 合格 | `grep` 確認：`js/logic.js`, `js/main.js`, `js/physics.js`, `tools/generate-stages.mjs`, `tests/*.test.mjs` が `js/geometry.js` / `js/physics.js` を import 共用（二重実装なし）。 |
| **AC-26** 広告ゲーム風リッチ UI（質感・装飾） | 合格 | `v2_mobile_390x844.png`, `v2_pc_1280x800.png` でロイヤルコバルト背景・ゴールド真鍮二重枠・4隅リベット・赤 `S01` リボン・3Dキャンディボタン・木目/金属パターン・光沢ドームネジ・空きネジ穴を視覚確認。外部素材/CDN/Canvas なし。 |
| **AC-27** リッチ情報表示・物理／演出フィードバック | **不合格** | 進捗バー（`0/18`, `5/18`, `7/21`, `18/18`）・リアルタイム星予報（`calcStars` 共用）・`v2_mobile_swing.png` の支点ヒンジリング・`SWING` / `REST` / `FALL` 状態は確認できたが、**初期0手目・未コンボ・物理イベント未発生時に `×2` バッジと判読不能な `SWING` バッジが常時表示される（Bug v2-1: High）**。 |
| **AC-28** ゴースト表示・動的覆われネジタップ反応 | 合格（注記） | `v2_mobile_390x844.png`, `v2_mobile_symbols_on.png`, `v2_mobile_resting.png` で破線リング半透明ゴーストと記号表示を確認。拒否・シェイク・理由表示はコード（`js/main.js:962-976, 1408-1415`）・単体 AC-04 で確認済み（v2 レポート上の個別 `ghostTap` 実測ログは未収録のため2周目で補足推奨）。 |
| **AC-29** ヒット遮蔽防止 | 合格 | `style.css:686` に `.plate-path { pointer-events: none; }`、実測 `platePathPointerEvents: "none"`、**`hitTest: 144 / 144 (100%, missed: 0)`**。 |
| **AC-30** プレイ画面の基本表示項目・箱・空き穴・操作ボタン | **不合格** | リボン・残・手・ベスト・箱2個・予告3個・空き穴5個・戻す/ヒント/やり直す/一覧/記号/音ボタンの表示は確認したが、**初期0手目で誤った `×2` コンボと未発生 `SWING` バッジがテレメトリ帯に露出している（Bug v2-1: High）**。 |
| **AC-31** 詰み／クリアモーダル・ステージ選択画面 | 合格（注記） | S01 クリアモーダル（`v2_mobile_clear.png`、`clearMoves: "18"`, `clearBufferUsed: "0"`, `clearStarsAria: "星3個獲得"`, `unlockedMax: 2`）を実測確認。詰みモーダル・ステージ選択40面・S40終端無効化はロジック／配線確認＋v1実測済み（v2 個別キャプチャは2周目補足推奨）。 |
| **AC-32** `localStorage` 保存とフォールバック | 合格（注記） | `storageBlocked` 非クラッシュ・`savedShowSymbols: true`・`unlockedMax: 2`、`js/main.js:111-139` の全読み書き `try/catch`＋`sanitizeSave` 確認済み（v2 リロード再読込・破損 JSON ログは2周目補足推奨）。 |
| **AC-33** レスポンシブ＆1画面無スクロール | 合格 | 実測：`390×844`（`844/844, 390/390, noScroll: true`）、`1280×800`（`800/800, noScroll: true`）、`1280×720`（`noScroll: true`）、参考 `360×740`（`noScroll: true`）。 |
| **AC-34** タップ領域 `>= 44px` | 合格 | `390×844`：全ネジ **`44.98×44.98px`**、全6ボタン `minBtnW=44, minBtnH=44`。`1280×800`：**`67.66×67.66px`**。（参考幅 `360×740` の `39.60px` は **Bug v2-4: Low**）。 |
| **AC-35** 物理アニメーション再生と入力ロック | 合格（注記） | `js/main.js:1119-1179, 1249-1433` でキーフレーム再生・`isAnimating` ロック・`try/finally` 安全解除を確認。`v2_mobile_swing.png` / `resting.png` で最終ポーズ確認済み（v2 再生中連打ログは2周目補足推奨）。 |
| **AC-36** `prefers-reduced-motion: reduce` 対応 | 合格 | `style.css:1310-1317` に `!important` リセット、実測 `reducedMotion: { matches: true, btnTransitionDur: "1e-05s" }`、`js/main.js:275-280, 993, 1039, 1250-1255` で演出簡略化確認。 |
| **AC-37** WCAG コントラスト・色覚多様性＆記号切替 | **不合格** | 7色パレット・記号 ON 描画（`v2_mobile_symbols_on.png`）自体は良好だが、**初期状態の `#badge-physics`（`SWING`）が透明背景（濃紺 `#102B5E/#0B1D3F`）に `#162033` 文字で描画され、実測コントラスト比 `1.19:1 / 1.02:1` と WCAG 基準を大幅下回る（Bug v2-1: High）**。 |
| **AC-38** WebAudio 効果音・ミュート保存・振動ガード | 合格 | 外部音源0件・`externalRequests: []`・`consoleErrors: []`、`js/main.js:192-273` で8種 WebAudio 合成＋コンボ音程シフト＋`navigator.vibrate` 存在/try-catch ガード確認。 |
| **AC-39** 必須スクリーンショット証跡の取得 | 合格 | ①初期 `v2_mobile_390x844.png`、②記号ON `v2_mobile_symbols_on.png`、③ぶら下がり `v2_mobile_swing.png`、④乗っかり `v2_mobile_resting.png`、⑤クリア `v2_mobile_clear.png`、⑥PC `v2_pc_1280x800.png` の全6枚を取得・直接視覚確認済み。 |
| **AC-40** スコープ外不存在・技術構成遵守 | 合格 | vanilla HTML/CSS/JS（ES Modules）のみ、相対パス構成、`grep` で外部素材・CDN・フォント・Canvas・外部物理エンジン・広告/課金/ガチャ/ランキング/時間制限 **0件**。 |
| **AC-41** セキュリティ・コード衛生 | 合格 | `grep` で外部API・個人情報・シークレット・個人絶対パス・TODO/FIXME・`console.log`・XSS 危険構文 **0件**、`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`。 |
| **AC-42** README・単一ライター・再コミット＆プッシュ | ブロック（工程待ち） | `README.md` 必須3項目（ローカル起動・物理対応ステージ再生成＆テスト・GitHub Pages 有効化）、単一ライター遵守、`.agents/skills/frontend-design/LICENSE.txt` 保持、`git status --short` クリーンを確認済み。ES-01 承認済み再コミット＆`git push` は完了前判定通過後のため未実行（工程待ち）。 |

---

## 4. 視覚・アクセシビリティ検証結果（反証視点・全6枚実視確認）

- **`v2_mobile_390x844.png`（初期画面・390×844・記号OFF）**：
  - 視覚的な証拠から、ロイヤルコバルト背景・金真鍮二重枠・4隅リベット・赤リボン `S01`・縦積み数値チップ（`残 18`, `手 0`, `ベスト -`）・艶アイボリー箱トレー（箱2個・予告3個）・空き穴5個・3Dキャンディボタン3個（戻す／ヒント／やり直す）が1画面にスクロールなしで収まっていることが観察される。
  - **【反証検出・High：Bug v2-1】** 視覚的な証拠から、進捗 `0/18`・手数 `0` にもかかわらず、テレメトリ帯右端に**紫色の `×2` バッジ**と、**濃紺背景上に暗色文字でほぼ読めない `SWING` バッジ枠**が常時表示されていることが観察される。
  - 反証観察（Low：Bug v2-5）：左上板 `p2` の右外縁と隣接する青▲ネジの円外周がわずかに接近・接触気味に見える（中心点は外側・`hitTest 144/144` で操作問題なし）。
- **`v2_mobile_symbols_on.png`（初期画面・390×844・記号ON）**：
  - 視覚的な証拠から、ヘッダー右から2番目の記号トグルボタンが金色（アクティブ）になり、盤面の外せるネジ・ゴースト破線リング内のネジ・箱2個・予告箱3個すべてに単色幾何記号（●▲◆）が高コントラストで描画されていることが観察される。
  - **【反証検出・High：Bug v2-1】** 同様にテレメトリ帯右端に誤った `×2` と暗色 `SWING` が露出している。
- **`v2_mobile_swing.png`（S01 手5・`hanging` 状態）**：
  - 視覚的な証拠から、中央の濃いウォルナット棒板（`p0`）が上側の山吹◆ネジを支点として真下よりやや右（`rotate(100.90)`）へぶら下がり、下の受け板の上端に接触して停止していることが観察される。
  - 視覚的な証拠から、支点ネジを囲むゴールド真鍮の**支点ヒンジリング**（二重円＋4隅の白ビス印）と、板の回転に追従した**空きネジ穴2個**（暗穴＋明るい縁）が鮮明に視認できる。
  - 視覚的な証拠から、アクティブ状態となったテレメトリ帯右端の `×5`（紫）および `SWING`（青・白文字、`6.34:1`）はくっきりと判読できる。
- **`v2_mobile_resting.png`（S06 手7・`resting` 状態）**：
  - 視覚的な証拠から、テレメトリ帯右端に `×7`（紫）と `REST`（緑・白文字、`6.23:1`）が表示されている。
  - 視覚的な証拠から、盤面下部のアルミ金属カプセル棒（`p3`）が `-139.24°` 回転した姿勢で下のアルミ L字板（`p4`）の上端に着地・乗っかりして静止し、2個の空きネジ穴も回転後の板上に追従していることが観察される。
  - 視覚的な証拠から、上部の回転棒の背後に隠れたスレート板・茶色L字板のネジ3本が破線リング付き半透明ゴースト（記号付き）で表示されている。
  - 反証観察（Low：Bug v2-5）：左上寄りスレート板の青▲ゴーストの下縁が回転棒の下端にわずかに重なっている。
- **`v2_mobile_clear.png`（S01 クリアモーダル・390×844）**：
  - 視覚的な証拠から、緑リボン見出し「ステージクリア」、星3個、手数 `18`、空き穴使用 `0`、3Dボタン「次のステージ →」「もう一度」「ステージ選択」が重なり・はみ出しなく美しく表示されていることが観察される。背後のヘッダーも `残 0` / `手 18` / `ベスト 18/★3`・`18/18`・`×18`・`FALL` へ正しく更新されている。
  - 「次のステージ →」末尾の矢印アイコンは v2 設計書 `docs/design.md:53, 298` で Bug 5 解消済み（意図的配置）。
  - 反証観察（Low：Bug v2-2）：アイボリーカード面（`#FFF8E7`）上の塗りつぶし星（`#FFD24C`）は実測コントラスト比 **`1.36:1`** と柔らかいため、濃い真鍮色の細い縁取り等があるとさらに際立つ。
- **`v2_pc_1280x800.png`（PC 2カラム・記号ON）**：
  - 視覚的な証拠から、左情報・操作カラム（テレメトリ帯・箱トレー・空き穴・3Dボタン）と右大盤面が1画面にスクロールなしで整然と収まり、ネジ実測 `67.66px`・記号表示も非常に明瞭である。
  - **【反証検出・High：Bug v2-1】** 左カラム最上部のテレメトリ帯右端に、スマホ初期画面と同じく誤った **`×2` バッジ**と暗色文字で判読不能な **`SWING` バッジ**が露出していることが観察される。

---

## 5. リグレッション・セキュリティ確認結果

- **既存機能リグレッション**：`node --test` **29/29 PASS**（v1 機能＋v2 物理機能すべて正常）。
- **機微情報・外部URL・スコープ外**：**合格**（`http(s)://` は SVG 名前空間のみ。`fetch`/`XHR`/`WebSocket`/シークレット/絶対パス/`<canvas`/外部物理エンジン/広告/課金/ガチャ/ランキング/時間制限 **0件**）。
- **XSS・コード衛生**：**合格**（`innerHTML`/`outerHTML`/`eval`/`new Function`/`TODO`/`FIXME`/`console.log` **0件**。`Date.now()` は `tools/generate-stages.mjs:946, 1016` の標準出力ログ計測のみ、`performance.now()` は `js/main.js:1015, 1067, 1150` のUIアニメ経過時間のみ）。
- **単一モジュール共用・DOM 非依存**：**合格**（`js/geometry.js`, `js/physics.js`, `js/logic.js` に DOM API 依存 **0件**、`import` 共用確認済み）。
- **`LICENSE.txt` 保持**：**合格**（`.agents/skills/frontend-design/LICENSE.txt` 保持確認済み）。
- **コンソールエラー0件**：**合格**（`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`）。
- **入力検証**：**合格**（`sanitizeSave` 型・値域チェック＋`try/catch`、`tools/generate-stages.mjs` CLI 引数検証済み）。
- **認証境界**：該当なし。

---

## 6. 不具合チケット一覧（v2 QA 1周目）

### Bug v2-1: 初期0手目で `×2` バッジと暗色 `SWING` バッジが非表示にならず常時表示される（CSS 詳細度上書き＋コントラスト比 `1.02〜1.19:1`）
- **重大度**: **High**（ブロック・修正必須／差し戻し）
- **該当する完了条件**: **AC-27**（コンボ／物理状態バッジ）、**AC-30**（プレイ画面基本表示整合）、**AC-37**（WCAG コントラスト比）
- **再現手順**:
  1. ローカル HTTP サーバー経由でプレイ画面（`S01`、初期0手目）を `390×844` または `1280×800` で開く。
  2. テレメトリ帯（`#telemetry-strip`）右端の `#badge-combo` と `#badge-physics` を確認する。
- **期待結果**:
  - コンボ `0`（`< 2`）および物理イベント未発生（`lastPhysicsTag === ""`）の初期状態では、両バッジとも `hidden` により**完全に非表示**であること。
  - バッジ表示時は `.badge-swing` / `.badge-drop` / `.badge-rest` / `.badge-fall` / `.badge-combo` の背景色と高コントラスト文字色（`>= 4.5:1`）が必ず適用されること。
- **実測結果**:
  - `v2_mobile_390x844.png`, `v2_mobile_symbols_on.png`, `v2_pc_1280x800.png` の全3枚で、進捗 `0/18`・手数 `0` にもかかわらず紫の `×2` と透明背景・暗色文字の `SWING` が常時表示されている。
  - **原因箇所**：
    - `index.html:99-100`：`<span id="badge-combo" class="state-badge badge-combo tabular" hidden>×2</span>`、`<span id="badge-physics" class="state-badge" hidden>SWING</span>`（ロジック `js/main.js:559-575` は正しく `.hidden = true` を設定している）。
    - `style.css:114-118` の `[hidden] { display: none; }`（詳細度 `(0,1,0)`）より後に定義された **`style.css:444-458` の `.state-badge { display: inline-flex; }`（詳細度 `(0,1,0)`）がカスケード後勝ちで上書き**し、`hidden` 属性が無効化されている。
    - `#badge-physics` 初期状態は `.badge-swing` クラスを持たず背景透明（濃紺 `#102B5E`〜`#0B1D3F`）に `body` 文字色 `#162033` で描画されるため、実測コントラスト比 **`#162033` vs `#102B5E` = `1.19:1`**、**`#162033` vs `#0B1D3F` = `1.02:1`** とほぼ判読不能。
- **影響**: 初期画面から誤ったコンボ状態（`×2`）と判読不能な物理状態（`SWING`）がユーザーに見え続け、ゲーム状態表示の信頼性とアクセシビリティ（WCAG コントラスト）を損なう。
- **最小修正範囲**:
  - `style.css:116` を `[hidden] { display: none !important; }`（または `.state-badge[hidden] { display: none; }`）へ修正し、`display` 指定を持つ他クラスからの後勝ち上書きを防止する。
  - 併せて `index.html:99-100` の初期ダミーテキスト `×2` / `SWING` を空文字にしてもよい（任意、推奨）。

### Bug v2-2: クリアモーダルの獲得星アイコン（`#FFD24C`）とアイボリー背景（`#FFF8E7`）のコントラスト比が低い
- **重大度**: **Low**（非ブロック・記録のみ）
- **該当する完了条件**: AC-37（参考：非テキスト UI 要素の視認性改善候補）
- **再現手順**: `S01` クリア後、`v2_mobile_clear.png` の星3個アイコンを確認し、`#FFD24C` vs `#FFF8E7` のコントラスト比を算出する。
- **期待結果**: よりくっきりとした星評価の視認性。
- **実測結果**: 実測コントラスト比 **`1.36:1`**（形状・3個並列・`aria-label="星3個獲得"` はあるため判別は可能だが、背景とやや馴染む）。
- **影響**: 軽微。濃い真鍮色（`#7A4A00` 等）の細い `stroke` を付けると視認性が向上する。

### Bug v2-3: 進捗バー塗り 1%〜54% の中間域で白文字とシアン塗り（`#22D3EE`）が重なった際のコントラスト低下リスク
- **重大度**: **Low**（非ブロック・記録のみ）
- **該当する完了条件**: AC-37（参考）
- **再現手順**: `style.css:397-410` および `js/main.js:549` を確認し、`#FFFFFF` vs `#22D3EE` のコントラスト比を算出する。
- **期待結果**: 進捗バーのすべての%位置で高い可読性を維持すること。
- **実測結果**: `#FFFFFF` vs `#22D3EE` = **`1.81:1`**（`text-shadow: 0 1px 2px rgba(9, 24, 54, 0.95)` で補助されており、`>= 55%` では `is-high-fill` で `#162033` = **`9.02:1`** に切り替わる。現状の撮影枚 `0/18`, `5/18`, `7/21`, `18/18` では判読良好）。
- **影響**: 軽微（`40〜54%` 帯で白文字にシアン塗りが跨る際に見づらくなる可能性）。

### Bug v2-4: 参考幅 `360×740` で最小ネジタップ領域が `39.60px`（`< 44px`）
- **重大度**: **Low**（非ブロック・記録のみ）
- **該当する完了条件**: AC-34（参考）
- **再現手順**: `360×740` ビューポートで `.screw-hit` を計測する（`v2_qa_browser_report.json` `mobile360x740`）。
- **期待結果**: 可能なら参考幅でも `44px × 44px` 以上。
- **実測結果**: `minScrewW: 39.6, minScrewH: 39.6`（`noScroll: true` 維持。主保証 `390×844` は **`44.98px`**、`1280×800` は **`67.66px`** で合格）。
- **影響**: 高さ740px以下の極小端末でタップ領域が約 `4.4px` 小さい。

### Bug v2-5: 中心点は上板外だが視覚円の一部が隣接上板とわずかに重なる外せるネジ（ヒット遮蔽は解消済み）
- **重大度**: **Low**（非ブロック・記録のみ）
- **該当する完了条件**: AC-26 / AC-28 / AC-29（視覚のみ）
- **再現手順**: `v2_mobile_390x844.png`（`p2` 右縁と隣接青▲ネジ）および `v2_mobile_resting.png`（青▲ゴースト下端と回転後板）を確認する。
- **期待結果**: 視覚的にも上板と非重複でさらに見やすいこと。
- **実測結果**: 外周がわずかに接近・重なっているが、`platePathPointerEvents: "none"` および実ブラウザ **`hitTest: 144/144 (100%, missed: 0)`** によりタップ遮蔽はゼロ。
- **影響**: 軽微な見た目のみ（機能・操作影響なし）。


---

## v2 QA 2周目 再検証結果（Bug v2-1 修正確認・最新）

### 前提
- 確認した入力ファイル：`git show 8af6f2d`（`style.css:117`, `index.html:99-100`）、`docs/requirements.md`（AC-01〜AC-42）、`docs/design.md`、隔離ヘッドレス Chrome 実測証跡（`v2_qa_browser_report_r2.json`、`v2_mobile_390x844.png`、`v2_pc_1280x800.png`）。
- 書き込み制限：`docs/qa-log.md` 末尾への追記のみ実施。既存記録・ソースコード・他役成果物は未変更。

### 決めたこと
- Bug v2-1（High）の修正差分（`[hidden] { display: none !important; }`＋初期バッジテキスト空化）が最小限かつ適切であり、実ブラウザ JSON・更新スクリーンショット2枚の両方で初期0手目の誤表示・コントラスト違反が完全解消されたことを実測確認した。
- **AC-27 / AC-30 / AC-37 を「合格」へ更新**し、AC-28（`ghostTap`）・AC-30（`hint`）・AC-38（`mute`）も 2周目実測ログで補強確認した。
- Critical **0** / High **0** / Medium **0** / Low **4**（Bug v2-2〜v2-5 は非ブロック確定ルールに準拠）のため、**v2 QA 2周目の総合判定を「合格」**とする。

### 決めていないこと（未決事項）
- **AC-42（ES-01 承認済み再コミット＆`git push`）**：完了前判定通過後に差分・対象ブランチを確認したうえで実行する工程待ち事項。
- **2周目レポート外の個別確認（補完済み・参考注記）**：AC-31（詰みモーダル／ステージ選択40面／S40終端）・AC-32（通常リロード後再読込／破損 JSON）・AC-35（物理アニメ再生中の連打ロック）は、v2 個別 JSON ログ未収録（単体テスト・コード配線・v1 実測・v2 画像で補完確認済み）。クロスブラウザ（Safari / Firefox / 実機）および WebAudio 実聴確認は人間最終確認事項として継続。

### サマリー（最新：v2 QA 2周目）
- QA 周回数：**2 周目**（v2 仕様改訂）
- 対象コミット：`8af6f2d`（`v2工程4差し戻し修正(Bug v2-1): [hidden]に!important付与と初期バッジ文字削除`）
- 完了条件（AC-01〜AC-42）集計：**42件中 合格 41 / 不合格 0 / ブロック（工程待ち） 1（AC-42）**
- 自動テスト（`node --test`）：**29 / 29 PASS**（fail 0, cancelled 0, skipped 0, todo 0, 所要 `611.128417ms`）
- ブラウザコンソール衛生（`v2_qa_browser_report_r2.json`）：`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`（**完全0件**）
- 重大度別残件数：Critical **0** / High **0** / Medium **0** / Low **4**（Bug v2-2, Bug v2-3, Bug v2-4, Bug v2-5 ／ 解消済み：**Bug v2-1 [High]**）
- 総合判定：**合格**

### 1. 修正コミット確認（`git show 8af6f2d`）
- `style.css:117`：`.view[hidden], .modal-backdrop[hidden], [hidden] { display: none !important; }`（後続 `.state-badge { display: inline-flex; }` 等による詳細度上書きを完全防止）。
- `index.html:99-100`：`#badge-combo` と `#badge-physics` の初期ダミーテキスト（`×2` / `SWING`）を空文字化。
- 最小2ファイル・3行のクリーンな修正差分であることを確認。

### 2. 自動テスト再実行結果（`node --test`）
```text
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 611.128417
```

### 3. 実ブラウザ再検証結果（`v2_qa_browser_report_r2.json`・`http://127.0.0.1:8771/`）
| 検証項目 | 関連AC | 実測結果 | 判定 |
|---|---|---|---|
| 初期0手目バッジ（`390×844`） | AC-27, AC-30, AC-37 | `comboHidden: true, comboDisplay: "none", comboText: ""`, `physicsHidden: true, physicsDisplay: "none", physicsText: ""`, `noScroll: true` | 合格 |
| 初期0手目バッジ（`1280×800`） | AC-27, AC-30, AC-37 | `comboDisplay: "none", physicsDisplay: "none", noScroll: true` | 合格 |
| 1手目後のコンボバッジ制御 | AC-27 | `moves: "1", remaining: "17", comboHidden: true, comboDisplay: "none", comboText: ""`（表示時計算色：`rgb(255,255,255)` on `rgb(126,34,163)`＝`7.94:1`） | 合格 |
| 覆われネジタップ反応（`ghostTap`） | AC-28 | `before: {rem:"18",moves:"0"} → after: {rem:"18",moves:"0"}`, `toast: "上の板に覆われているため外せません"`, `hasShake: true` | 合格 |
| ヒント表示（`hint`） | AC-30（AC-16連動） | `hintNodes: 1`, `toast: "このネジはいまの箱に入ります"` | 合格 |
| ミュート切替・保存（`mute`） | AC-38（AC-32連動） | `ariaPressed: "true", savedMuted: true` | 合格 |
| コンソール／ネットワーク衛生 | AC-38, AC-41 | `consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []` | 合格 |

### 4. 視覚確認（2周目更新スクリーンショット2枚・反証視点）
- **`v2_mobile_390x844.png`（初期0手目・390×844・記号OFF）**：
  - 視覚的な証拠から、テレメトリ帯右端にあった誤った **`×2` バッジ**と暗色文字で判読不能だった **`SWING` バッジ**が完全に消え、`0/18` 進捗バーと `予報 ★★★` のみが整然と表示されていることが観察される。レイアウト崩れ・重なり・スクロールは観察されない。
- **`v2_pc_1280x800.png`（初期0手目・PC 2カラム・記号ON）**：
  - 視覚的な証拠から、左カラム最上部のテレメトリ帯右端でも `×2` および `SWING` バッジが完全に非表示となり、1画面無スクロール・記号ON視認性・ロイヤルコバルト×ゴールド真鍮枠の統一感が良好に保たれていることが観察される。

### 5. AC 更新・チケットステータス総括
- **合格へ更新**：**AC-27**, **AC-30**, **AC-37**（**Bug v2-1 [High] 解消・クローズ**）
- **2周目実測で補強確認**：**AC-28**（`ghostTap`）, **AC-30**（`hint`）, **AC-38**（`mute`）
- **工程待ち（非不具合）**：**AC-42**（ES-01 承認済み再コミット＆`git push` は完了前判定通過後に実行）
- **残存チケット（Low のみ・非ブロック・記録継続）**：
  - **Bug v2-2 [Low]**：クリアモーダル獲得星アイコン（`#FFD24C`）vs アイボリー背景（`#FFF8E7`）＝ `1.36:1`
  - **Bug v2-3 [Low]**：進捗バー 1%〜54% 中間域の白文字 vs シアン塗り（`#22D3EE`）＝ `1.81:1`（`text-shadow` 補助あり、`>=55%` は `9.02:1`）
  - **Bug v2-4 [Low]**：参考幅 `360×740` での最小ネジタップ領域 `39.60px`（主保証 `390×844` は `44.98px`、`1280×800` は `67.66px` で合格）
  - **Bug v2-5 [Low]**：中心点は上板外だが視覚円の一部が隣接上板とわずかに重なる箇所（`.plate-path { pointer-events: none; }` かつ `hitTest 144/144 (100%)` で操作影響なし）


---

# QA 検証ログ — ねじはずし工房（v3 UX 改善・工程4：検証 1周目）

## 前提

### 読込済み入力ファイル（全文確認済み）
すべてプロジェクトフォルダ `/Volumes/RHSSD/02_開発/neji` 内（指定された隔離ヘッドレス Chrome 検証証跡 JSON 2件・スクリーンショット 3枚のみ例外参照）。
- `.agents/agents/qa.md`
- `docs/requirements.md`（v3：AC-01〜AC-42）
- `docs/design.md`（v3：1〜11章）
- v3 変更対象4ファイル全文：`index.html`（351行）, `style.css`（1,319行）, `js/main.js`（1,910行）, `README.md`（113行）
- 既存検証ログ：`docs/qa-log.md`（v1・v2 全記録を保持）
- 隔離ヘッドレス Chrome / CDP 実測証跡（`http://127.0.0.1:8772/`）：
  - `/Users/gassy0514/.gemini/antigravity/brain/78c87e1b-cb03-47b1-a16d-9c104ccf61bf/scratch/v3_qa_browser_report.json`（1回目）
  - `/Users/gassy0514/.gemini/antigravity/brain/78c87e1b-cb03-47b1-a16d-9c104ccf61bf/scratch/v3_qa_browser_report_r2.json`（最新コミット `3e4a72c` 再実測）
  - `/Users/gassy0514/.gemini/antigravity/brain/78c87e1b-cb03-47b1-a16d-9c104ccf61bf/v3_mobile_390x844.png`
  - `/Users/gassy0514/.gemini/antigravity/brain/78c87e1b-cb03-47b1-a16d-9c104ccf61bf/v3_mobile_reveal.png`
  - `/Users/gassy0514/.gemini/antigravity/brain/78c87e1b-cb03-47b1-a16d-9c104ccf61bf/v3_pc_1280x800.png`

### 検証環境・対象
- 対象コミット：`HEAD = 3e4a72c`（`218ee10..HEAD` 範囲、最新修正コミット `3e4a72c`: `v3バグ修正: RAF進捗pを[0,1]へクランプしapplyFrameガードを追加`、`cfe8365`: `飛翔演出と揺れ・着地物理の同時並行開始`、`a5139e1`: `v3工程3完了`）
- 差分ファイル（`git diff --stat 218ee10..HEAD -- ':!docs'`）：`README.md`, `index.html`, `js/main.js`, `style.css` の4ファイルのみ（429 insertions / 127 deletions）。`js/physics.js`, `js/geometry.js`, `js/logic.js`, `js/stages.js`, `tools/generate-stages.mjs`, `tests/*` は無変更。
- 自動テスト：`node --test`（Node 標準テストランナー）を QA 自身で再実行。
- 書き込み制限：単一ライター原則に従い、本ファイル `docs/qa-log.md` 末尾への追記のみ実施。他ファイルは一切変更しない。
- サーバー管理：本サブエージェント内ではローカル HTTP サーバーを起動していない（外部送信・push・公開・デプロイ未実行）。

## 決めたこと

- **検証対象と判定粒度**：`docs/requirements.md`（v3）の全完了条件 **AC-01〜AC-42（42件）** を1件ずつ、実測コマンド出力・実ブラウザ JSON 2件・スクリーンショット 3枚・Node 読み取り専用状態検証に基づいて「合格 / 不合格 / ブロック（工程待ち）」で判定した。
- **v3 改訂対象 AC の重点確認**：**AC-04 / AC-11 / AC-28 / AC-29 / AC-34 / AC-35 / AC-36 / AC-37 / AC-39 / AC-41 / AC-42** を中心に、r1・r2 の両ブラウザレポートおよび視覚反証観察で裏取りした。
- **r1→r2 差分評価**：r1（`v3_qa_browser_report.json`）で `afterRevealStep8` が `s4Present: false, s6Present: false` であった点は、最新コミット `3e4a72c`（RAF 進捗 `p` の `[0, 1]` クランプ＋`applyFrame` ガード）適用後の r2（`v3_qa_browser_report_r2.json`）で **`s4Present: true, s6Present: true, domScrewCount: 9`、`p0Transform` `rotate(100.90)`、`p2Transform` `rotate(43.82)`、`pageExceptions: []`** および `v3_mobile_reveal.png` 視覚証拠で完全解消を確認した。
- **重大度分類と総合判定**：Critical **0** / High **0** / Medium **0** / Low **5**（v2 継続4件：`Bug v2-2`〜`Bug v2-5` ＋ v3 新規1件：`Bug v3-1`）。Low のみは非ブロック確定ルールに準拠するため、**v3 QA 1周目の総合判定を「合格」**とする（AC-42 は ES-01 未承認・ローカルコミット停止待ちのため「ブロック（工程待ち・非不具合）」）。

## 決めていないこと（未決事項）

- **AC-42（ES-01：`git push` 可否のユーザー確認）**：現在 `## main...origin/main [ahead 6]`（ローカルコミット停止・リモート未 push）。完了前判定通過後にユーザーへ `git push` の可否を確認する運用待ち事項。
- **v3 新規スクリーンショットの範囲**：AC-39 必須5種のうち、v3 改訂箇所に直結する ①初期スマホ（覆われネジ非表示：`v3_mobile_390x844.png`）・②ぶら下がり＋覆い解除（`v3_mobile_reveal.png`）・⑤PC `1280×800`（`v3_pc_1280x800.png`）を v3 で新規撮影確認済み。③乗っかり（`resting`）および ④クリアモーダルは変更非該当のため v2 取得画像（`v2_mobile_resting.png`, `v2_mobile_clear.png`）を継続証跡とし、クリアモーダルは v3 実測 JSON（`afterClear.clearModalVisible: true`）で再確認済み。
- **クロスブラウザ・実機確認（継続）**：隔離ヘッドレス Chrome のみ実測済み。Safari / Firefox / 実機での WebAudio 実聴および `navigator.vibrate` 確認は人間最終確認事項とする。

## サマリー（最新：v3 QA 1周目）

- QA 周回数：**1 周目**（v3 UX 改善）
- 対象コミット：`3e4a72c`（`HEAD -> main`, `origin/main` より ahead 6 / 未 push）
- 完了条件（AC-01〜AC-42）集計：**42件中 合格 41 / 不合格 0 / ブロック（工程待ち・非不具合） 1（AC-42）**
- 自動テスト（`node --test`）：**29 / 29 PASS**（fail 0, cancelled 0, skipped 0, todo 0, 所要 `507.926333ms`）
- ブラウザコンソール衛生（`v3_qa_browser_report_r2.json`）：`consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`（**完全0件**）
- 重大度別残件数：Critical **0** / High **0** / Medium **0** / Low **5**（`Bug v2-2`, `Bug v2-3`, `Bug v2-4`, `Bug v2-5`, `Bug v3-1`）
- 総合判定：**合格**（Low 残件5件は記録のみ・非ブロック）

---

### 1. 自動テスト・差分・キーワード・衛生スキャン実測結果

#### `node --test` 実行ログ（抜粋・全件 PASS）
```text
✔ AC-24: 同一シード再生成でバイト完全一致（物理シミュレーション込み） (421.864042ms)
✔ AC-22: roundedRect の点包含判定と角丸境界・inset (1.238916ms)
✔ AC-22: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス (0.593875ms)
✔ AC-22: lShape 4向き（TL/TR/BL/BR）の包含判定・非重複2矩形・直交6頂点SVGパス (0.626375ms)
✔ AC-11 / AC-22: 凸多角形分解・重心計算・pose座標変換往復・動的覆い判定 (0.7825ms)
✔ AC-22: 覆い判定・可視率・完全隠蔽板禁止・距離検査 (1.849583ms)
✔ AC-01: 箱優先（同色2箱時は左優先）・コンボ増加・状態不変性 (5.823208ms)
✔ AC-02: 空き穴移動（最左 null スロット格納）とコンボリセット (1.666292ms)
✔ AC-03: 空き穴満杯時の拒否（状態・物理ポーズ・手数・history 不変） (0.192041ms)
✔ AC-04: 覆われたネジの拒否 (0.185167ms)
✔ AC-05 / AC-06: 箱完成・補充・予告進行および単発/多段連鎖自動移動（左から順） (0.842459ms)
✔ AC-06: 非左詰め（抜けた穴を null のまま保持し、新ネジは最左 null へ格納） (1.447ms)
✔ AC-11 / AC-13: 物理ぶら下がり・落下・クリア判定・星評価 (3.393ms)
✔ AC-12: 詰み判定（成立・非成立） (1.130833ms)
✔ AC-14 / AC-15: 物理ポーズ・動的覆い・コンボ含む完全 Undo と restart (3.93025ms)
✔ AC-16: ヒント優先1（即落下→ぶら下がり→最少板→ID昇順）・優先2（空き穴行き） (0.616167ms)
✔ AC-17 / AC-18: logic/physics/geometry は DOM 非依存で決定論的 (0.219333ms)
✔ AC-07: 残りネジ2本以上の板は fixed を維持し動かない (1.457ms)
✔ AC-08: 残り1本板は支点ピン誤差0.00pxでSVG +y方向へ回転し hanging になる (1.91775ms)
✔ AC-08: 1本支点ぶら下がりが初期非重複の他板と衝突停止する (2.430667ms)
✔ AC-09: 残り0本板が下方非重複プレートに着地・乗っかり（resting）する (0.798125ms)
✔ AC-09: 残り0本板が下端で傾き・滑りまたは落下消失（fallen）する (1.495666ms)
✔ AC-10: 支えプレートの回転・消失により resting 板が連鎖落下する (4.805625ms)
✔ AC-11: ぶら下がり回転で下のネジが露出／新たに覆われる (1.340375ms)
✔ AC-17 / AC-19: 初期重なり板は ignorePlateIds により非爆発、同一操作列は完全決定論的 (1.792959ms)
✔ AC-20: 全40ステージが物理込みで解の一例により空き穴0回クリア可能 (307.402375ms)
✔ AC-21: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合 (0.539167ms)
✔ AC-22: 全40ステージが幾何制約に完全適合 (8.757291ms)
✔ AC-23: 物理対応レイアウト型3系統分散・物理指標＆難易度閾値適合 (0.341916ms)
ℹ tests 29 / pass 29 / fail 0 / cancelled 0 / skipped 0 / todo 0 / duration_ms 507.926333
```

#### 差分範囲・旧キーワード・外部 URL・衛生スキャン
- `git diff --stat 218ee10..HEAD -- ':!docs'`：`README.md` (5行変更), `index.html` (2行変更), `js/main.js` (535行変更), `style.css` (14行変更) の4ファイルのみ。v3 不変ファイル（`js/physics.js`, `js/geometry.js`, `js/logic.js`, `js/stages.js`, `tools/generate-stages.mjs`, `tests/*`）は完全無変更。
- 旧キーワード不在確認（`grep -rnE "layer-ghosts|layerGhosts|screw-ghost|isAnimating" index.html style.css js/ tools/ tests/ README.md`）：**0 hits（完全不在）**。
- 外部 URL スキャン（`grep -rnE "https?://" index.html style.css js/ tools/ tests/`）：`index.html:7`（favicon data URI 内 SVG 名前空間）および `js/main.js:20`（`SVG_NS`）の **2件のみ**（外部通信ゼロ）。
- コード衛生スキャン（`TODO|FIXME|console\.log|innerHTML|outerHTML|eval\(|new Function|<canvas|fetch\(|XMLHttpRequest|/Users/|/Volumes/`）：**0 hits**。
- リモート未 push 確認（`git status -sb`）：`## main...origin/main [ahead 6]`、作業ツリークリーン。

#### S01 初期・8手目のロジック真値照合（QA 読み取り専用 Node 検証）
- 初期：`total: 18`, `free: 16`, `covered: [s4(p1,c2), s6(p1,c0)]`
- 8手目終了（`s1.solution[7] = s9` → `screwToBox,plateSwing`）：
  - `moves: 8`, `rem: 10`, `free: 9`, **`covered: [s5(p1,c1)]`**（`p2` 回転により `s5` が新たに覆われた）
  - `s4 remaining? true`, `s6 remaining? true`（ともに露出へ遷移）
  - 板状態：`p0 (bar, z=0, rem=1, hanging, 100.90°)`, `p1 (lShape, z=1, rem=3, fixed, 0.00°)`, `p2 (roundedRect, z=2, rem=1, hanging, 43.82°)`, `p3 (roundedRect, z=3, rem=5, fixed, 0.00°)`

---

## 完了条件の検証結果（v3 全42件）

| 完了条件 | 合否 | 証跡・観察事実 |
|---|---|---|
| **AC-01** 外すルール（箱優先） | 合格 | `node --test` PASS（`tests/logic.test.mjs`, 5.82ms）。v3 不変。 |
| **AC-02** 外すルール（空き穴移動） | 合格 | `node --test` PASS（1.67ms）。v3 不変。 |
| **AC-03** 外すルール（空き穴満杯時の拒否） | 合格 | `node --test` PASS（0.19ms）。v3 不変。 |
| **AC-04**［v3対象］動的覆われたネジの拒否ガード維持 | 合格 | `node --test` PASS（`AC-04: 覆われたネジの拒否`, 0.19ms）。`js/logic.js` は `218ee10..HEAD` で無変更のため防御的 `blocked (covered)` ガード・単体テスト互換を維持。 |
| **AC-05** 箱の完成と補充 | 合格 | `node --test` PASS（0.84ms）。v3 不変。 |
| **AC-06** 空き穴からの自動移動と連鎖 | 合格 | `node --test` PASS（0.84ms / 1.45ms）。v3 不変。 |
| **AC-07** 物理状態（固定：`fixed`） | 合格 | `node --test` PASS（1.46ms）。v3 不変。 |
| **AC-08** 物理状態（1本支点ぶら下がり：`hanging`） | 合格 | `node --test` PASS（1.92ms / 2.43ms）。`v3_mobile_reveal.png` でも `p0`・`p2` の支点回転と衝突停止を視覚確認。 |
| **AC-09** 物理状態（0本落下・乗っかり・消失） | 合格 | `node --test` PASS（0.80ms / 1.50ms）。v3 不変。 |
| **AC-10** 連鎖落下（サポート解除） | 合格 | `node --test` PASS（4.81ms）。v3 不変。 |
| **AC-11**［v3対象］動的覆い判定（`isScrewCovered`） | 合格 | `node --test` PASS（`AC-11 / AC-22`, `AC-11 / AC-13`, `AC-11: ぶら下がり回転で下のネジが露出／新たに覆われる`, 1.34ms）。実ブラウザ r2 `revealAfterStep8` で `s4Present: true, s6Present: true, domScrewCount: 9`（露出2本出現＋`s5` 新規覆われ非表示）を確認。 |
| **AC-12** 詰み判定 | 合格 | `node --test` PASS（1.13ms）。v3 不変。 |
| **AC-13** クリア判定 | 合格 | `node --test` PASS（3.39ms）＋実ブラウザ r2 `afterClear`（`moves: "18", remaining: "0", clearModalVisible: true`）。 |
| **AC-14** 完全 Undo（物理ポーズ・状態含む） | 合格 | `node --test` PASS（3.93ms）＋r1 `undoDuringAnim`（`moves: "0", remaining: "18", fallingChildren: 0, fxChildren: 0`）。 |
| **AC-15** 最初からやり直す | 合格 | `node --test` PASS（3.93ms）＋`js/main.js:1753-1763` で `cancelAllAnimationsAndFx()` 実行確認。 |
| **AC-16** ヒント判定 | 合格 | `node --test` PASS（0.62ms）＋`js/main.js:1765-1781` で `flushPendingAnimation()` 後即時実行確認。 |
| **AC-17** 決定論性 | 合格 | `node --test` PASS（0.22ms / 1.79ms）。v3 不変。 |
| **AC-18** UI 非依存とイベント列／フレーム列 | 合格 | `node --test` PASS（0.22ms）。v3 不変。 |
| **AC-19** 物理テストスイート整備 | 合格 | `node --test` `tests/physics.test.mjs` 全件 PASS。v3 不変。 |
| **AC-20** 40ステージ全件の物理込み可解性 | 合格 | `node --test` PASS（307.40ms）。`js/stages.js` 無変更。 |
| **AC-21** 色本数・箱行列・5帯配分整合性 | 合格 | `node --test` PASS（0.54ms）。`js/stages.js` 無変更。 |
| **AC-22** 幾何制約の完全適合 | 合格 | `node --test` PASS（8.76ms）。`js/stages.js` 無変更。 |
| **AC-23** 物理対応レイアウト型分散・指標適合 | 合格 | `node --test` PASS（0.34ms）。`js/stages.js` 無変更。 |
| **AC-24** 生成の再現性（バイト完全一致） | 合格 | `node --test` PASS（421.86ms）。`tools/generate-stages.mjs` 無変更。 |
| **AC-25** 単一モジュール共用 | 合格 | `js/geometry.js`, `js/physics.js` 無変更・二重実装なし。 |
| **AC-26** 広告ゲーム風・情報量多めのリッチ UI | 合格 | 外部素材ゼロ・純 CSS/SVG/Lucide のみ。`v3_mobile_390x844.png`, `v3_mobile_reveal.png`, `v3_pc_1280x800.png` でロイヤルコバルト×ゴールド二重枠・リベット・リボン・3Dボタン・木目板・光沢ドームネジを確認。 |
| **AC-27** リッチ情報表示・物理／演出フィードバック | 合格 | `v3_mobile_reveal.png` で進捗バー `8/18`・星予報 `★★★`・コンボバッジ `×8`・物理状態バッジ `SWING`・`p0`/`p2` 支点ヒンジリング・空きネジ穴追従を視覚確認。初期0手目の誤バッジ非表示も `v3_mobile_390x844.png` / `v3_pc_1280x800.png` で維持確認。 |
| **AC-28**［v3対象］覆われたネジの完全非表示・露出時の出現 | 合格 | 旧 `#layer-ghosts`/`.screw-ghost` 0 hits。r1 `initialHiddenCheck`：`ghostLayerExists: false, ghostClassCount: 0, totalDomScrews: 16, s4Present: false, s6Present: false, coveredAriaLeak: 0`。r1 `hiddenWithSymbolsOn`：`domScrewCount: 16, s4Present: false, s6Present: false, symbolCountInBoard: 0`。r2 `revealAfterStep8`：`s4Present: true, s6Present: true, domScrewCount: 9`（新規覆われ `s5` は非描画）。`v3_mobile_390x844.png` / `v3_pc_1280x800.png` / `v3_mobile_reveal.png` で視覚確認済み。 |
| **AC-29**［v3対象］ヒット遮蔽防止 | 合格 | `style.css:686` `.plate-path { pointer-events: none; }`、`index.html:234` `#layer-falling` に `pointer-events="none"`、`style.css:700` `.falling-layer { pointer-events: none; }`。r1 `fallingLayerPointerEvents: "none", fallingHasScrewNodes: 0`、r2 `fallingInteractive: 0, p0InPlates: false`、落下中タップ `moves: 15→16`。 |
| **AC-30** プレイ画面の基本表示項目・箱・空き穴・操作ボタン | 合格 | 3枚の v3 スクショすべてで S01・残・手・ベスト・箱2・予告3・空き穴5・戻す/ヒント/やり直す/一覧/記号/音ボタンを確認。r1 `afterRevealStep8` で `btnUndoDisabled: false, btnHintDisabled: false, btnRestartDisabled: false`。 |
| **AC-31** 詰み／クリアモーダル・ステージ選択画面 | 合格 | クリアモーダル：r1・r2 `afterClear`（`moves: "18", remaining: "0", clearModalVisible: true, unlockedMax: 2`）。詰みモーダル・ステージ選択40面は v3 無変更（v1/v2 実測・単体テスト継承）。 |
| **AC-32** `localStorage` 保存とフォールバック | 合格 | r1/r2 `unlockedMax: 2` 保存確認。`js/main.js:70-139` の `try/catch`・`sanitizeSave` 保護は無変更維持。 |
| **AC-33** レスポンシブ＆1画面無スクロール | 合格 | r1/r2 とも `390×844` `noScroll: true`、`1280×800` `noScroll: true`。v3 スクショ3枚でもスクロール・はみ出し・崩れなし。 |
| **AC-34**［v3対象］タップ領域 `>= 44px` | 合格 | r1 `initialHiddenCheck`：`390×844` で `minScrewW: 44.98, minScrewH: 44.98`（`>= 44px`）。参考幅 `360×740` は v2 継続 `Bug v2-4`（Low）。 |
| **AC-35**［v3対象］非ブロッキング操作応答・確定同期・連打／確定後ガード | 合格 | ①落下中即タップ（r2 `tapDuringFall`）：`movesBeforeFall: 14`→80ms後 `movesAt80ms: 15, fallingCount: 1, fallingInteractive: 0, p0InPlates: false`→即タップで `movesAfterTap: 16, fallingCount: 2`。②飛翔×揺れ並列起動＆連打（r2 `rapid50msFly`：`moves: 2, remaining: 16, fxChildrenCount: 5`、`parallelSwingStart`：`p0Before: ""`→80ms後 `p0At80ms: "translate(201.61 210.45) rotate(6.34) translate(-199.80 -204.10)", movedBeforeFlyEnds: true`）。③同一ネジ連打＆クリア後整理（r1 `sameScrewDoubleTap`：`before: 0, after: 1, delta: 1`、r2 `afterClear`：`fallingLeft: 0, fxLeft: 0`）。④演出中 Undo（r1 `undoDuringAnim`：`moves: "0", remaining: "18", fallingChildren: 0, fxChildren: 0`）＋`js/main.js:1736-1882` で `isAnimating` ロック不在・即時応答確認。 |
| **AC-36**［v3対象］`prefers-reduced-motion: reduce` 対応 | 合格 | `style.css:1312-1319` に `!important` 付きリセット維持。r1 `reducedMotionNoFallClone`：`matches: true, fallingChildren: 0, moves: "15"`。出現アニメ `.is-revealed` も `!reduced` ガード（`js/main.js:921`）＋CSS `!important` で抑止。 |
| **AC-37**［v3対象］WCAG コントラスト・色覚多様性パレット＆記号切替 | 合格 | 7色パレット・コントラスト値は v2 から無変更。`v3_mobile_reveal.png`・`v3_pc_1280x800.png` で露出ネジ・箱・予告箱に単色 SVG 記号表示を確認。r1 `hiddenWithSymbolsOn`：`domScrewCount: 16, s4Present: false, s6Present: false, symbolCountInBoard: 0`（非表示の覆われネジは記号漏洩ゼロ）。 |
| **AC-38** WebAudio 効果音・ミュート保存・振動ガード | 合格 | r1/r2 `externalRequests: []`, `consoleErrors: []`, `pageExceptions: []`。`navigator.vibrate` 安全ガード維持（`js/main.js:266-272`）。 |
| **AC-39**［v3対象］必須スクリーンショット証跡の取得 | 合格 | v3 新規3枚取得確認：①初期スマホ（`v3_mobile_390x844.png`・隠れネジ非表示）、②ぶら下がり＋覆い解除（`v3_mobile_reveal.png`・`hanging`＋ヒンジリング＋`s4`/`s6` 出現）、⑤PC `1280×800`（`v3_pc_1280x800.png`・隠れネジ非表示＋記号ON）。③乗っかり（`v2_mobile_resting.png`）・④クリアモーダル（`v2_mobile_clear.png`）は変更非該当のため v2 画像継続証跡＋v3 JSON `afterClear.clearModalVisible: true` で確認済み。 |
| **AC-40** スコープ外不存在・技術構成遵守 | 合格 | vanilla HTML/CSS/JS（ES Modules）のみ。外部素材・CDN・Canvas・外部物理エンジン・広告・課金等ゼロ。相対パス構成維持。 |
| **AC-41**［v3対象］セキュリティ・コード衛生 | 合格 | 衛生スキャン全0 hits、外部URLは SVG 名前空間2件のみ。r2 `consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`, `externalRequests: []`。 |
| **AC-42**［v3対象］README・単一ライター・ローカルコミット停止（ES-01） | **ブロック（工程待ち・非不具合）** | `README.md` に必須3項目（起動／再生成／Pages）と v3 動作記述（12〜13, 39行目）あり（見出し `## 特徴（v2）` のみ **Bug v3-1 [Low]**）。単一ライター遵守（差分4ファイルのみ）・無承認削除なし・`git status -sb` で `main...origin/main [ahead 6]`（ローカルコミット停止・`git push` 未実行、ユーザー ES-01 承認待ち）。 |

---

## エッジケース・エラー状態の検証結果

| 検証項目 | 合否 | 証跡・観察事実 |
|---|---|---|
| 初期状態で記号表示 ON にした際の隠れネジ漏洩 | 合格 | r1 `hiddenWithSymbolsOn`：`domScrewCount: 16, s4Present: false, s6Present: false, symbolCountInBoard: 0`。 |
| 同一ネジ連打（二重加算防止） | 合格 | r1 `sameScrewDoubleTap`：`before: 0, after: 1, delta: 1`。 |
| 50ms 間隔の別ネジ連続タップ（並行飛翔 FX） | 合格 | r2 `rapid50msFly`：`moves: 2, remaining: 16, fxChildrenCount: 5`。 |
| 飛翔演出中に揺れ開始（並列起動・t=80ms） | 合格 | r2 `parallelSwingStart`：`p0Before: ""` → `p0At80ms: "translate(201.61 210.45) rotate(6.34) translate(-199.80 -204.10)"`（`movedBeforeFlyEnds: true`）。 |
| プレート落下離脱中（80ms）の下層ネジ即タップ | 合格 | r2 `tapDuringFall`：`movesAt80ms: 15, fallingCount: 1, fallingInteractive: 0, p0InPlates: false` → 即タップ `movesAfterTap: 16, fallingCount: 2`。 |
| Undo 中の演出・落下クローン即リセット | 合格 | r1 `undoDuringAnim`：`moves: "0", remaining: "18", fallingChildren: 0, fxChildren: 0`。 |
| クリア後の背景落下・FX 自動クリーンアップ | 合格 | r2 `afterClear`：`moves: "18", remaining: "0", clearModalVisible: true, fallingLeft: 0, fxLeft: 0, unlockedMax: 2`。 |
| `prefers-reduced-motion: reduce` 時の落下クローン抑止 | 合格 | r1 `reducedMotionNoFallClone`：`matches: true, fallingChildren: 0, moves: "15"`。 |
| r1→r2 で修正確認された RAF 負進捗クランプ | 合格 | コミット `3e4a72c` にて `spawnParticles`, `spawnFallingPlateAnim`, `spawnFlyingScrewFx`, `animatePhysicsFrames` すべての `p` を `Math.max(0, Math.min(1, ...))` にクランプ＋`applyFrame` の `!frame \|\| !frame.poses` ガード追加。r2 で `pageExceptions: []`、`revealAfterStep8` 正常通過。 |

---

## 視覚・アクセシビリティ検証結果（反証視点・v3 スクリーンショット3枚）

- **`v3_mobile_390x844.png`（スマホ縦・初期0手目・記号OFF）**：
  - 視覚的な証拠から、ロイヤルコバルト背景・ゴールド真鍮二重枠・4隅リベット・`S01` リボン・`残 18 / 手 0 / ベスト -`・進捗バー `0/18`・`予報 ★★★`・箱2個（朱赤・藍青）・予告3個（山吹・朱赤・山吹）・空き穴5個・3D操作ボタン3個が1画面にスクロールなしで収まり、折り返しやはみ出しがないことが観察される。
  - 視覚的な証拠から、テレメトリ帯右端の誤バッジ（`×2` / `SWING`）は非表示であり、**盤面上の半透明ゴーストネジは一切描画されていない**ことが観察される（露出16本のみ：上左板5・L字板2・中央斜め棒板3・下横板6、`s4`・`s6` の色・形・破線リングはいずれも見えない）。
  - 反証観察：視覚的な証拠から、上左板 `p2` の右縁にL字板 `p1` 上の青いネジの左端がわずかに接しているが、`.plate-path { pointer-events: none; }` により操作遮蔽はない（既知 `Bug v2-5 [Low]` と同系・軽微）。

- **`v3_mobile_reveal.png`（スマホ縦・8手目・`hanging`＋覆い解除・記号ON）**：
  - 視覚的な証拠から、ヘッダー右から2番目の記号ボタンが金色アクティブになり、進捗バー `8/18`・`予報 ★★★`・紫のコンボバッジ **`×8`**・青の物理状態バッジ **`SWING`** が明瞭に表示されていることが観察される。
  - 視覚的な証拠から、箱トレーは山吹`◆`（`2/3`）・朱赤`●`（`0/3`）、予告は `次 ◆ ▲ [破線空スロット]` となっており、残10本（箱内残り1＋3＋待ち2箱×3＝10）と整合していることが観察される。
  - 視覚的な証拠から、上左板 `p2` が青`▲`を支点（ゴールドのヒンジリング付き）に時計回りへ大きくぶら下がり、中央の暗木棒板 `p0` も山吹`◆`を支点（ゴールドのヒンジリング付き）にほぼ垂直へぶら下がって下板 `p3` 上端で停止していることが観察される。両板の空きネジ穴（暗木棒は明色縁付き）も板の回転角に追従している。
  - 視覚的な証拠から、**初期画面で完全に隠れていた L字板 `p1` の `s4`（山吹`◆`）と `s6`（朱赤`●`）が初めて明瞭に出現**し、一方 `p2` の右下回転によって新たに覆われた `s5`（藍青`▲`）はゴースト表示されることなく完全に非表示であることが観察される。
  - 反証観察：視覚的な証拠から、進捗バー `8/18` の白文字とシアン塗り境界が重なっている（既知 `Bug v2-3 [Low]`、黒系 `text-shadow` 補助で判読可能）。`s6`（朱赤`●`）の左下も `p2` 回転角から十分に離れており視認崩れ・重なり崩れは観察されない。

- **`v3_pc_1280x800.png`（PC 2カラム・初期0手目・記号ON）**：
  - 視覚的な証拠から、ヘッダーに「ねじはずし工房」ブランド名と `S01` リボン・`残 18 / 手 0 / ベスト -`・金色の記号ONボタン・ミュートボタンが整列し、左カラム（テレメトリ・箱/予告・空き穴・3Dボタン3個）と右の大型 SVG 盤面が1画面にスクロールなしで収まっていることが観察される。
  - 視覚的な証拠から、盤面の露出16本すべてと箱2個・予告3個に単色 SVG 記号（`●` / `▲` / `◆`）が鮮明に描画され、**隠れネジ（`s4`・`s6`）やゴースト破線リングは一切存在しない**ことが観察される。
  - 反証観察：レイアウト崩れ・文字切れ・重なり・横スクロールは観察されない。

---

## リグレッション・セキュリティ確認結果

- **既存機能リグレッション**：**合格**（`node --test` 全29件 PASS、変更ファイルは `index.html`, `style.css`, `js/main.js`, `README.md` の4点のみ、`js/physics.js` / `js/geometry.js` / `js/logic.js` / `js/stages.js` / `tools/generate-stages.mjs` / `tests/*` は無変更）。
- **機微情報露出なし**：**合格**（秘密情報・API キー・個人パス 0件）。
- **外部通信・外部素材なし**：**合格**（`externalRequests: []`, `https?://` は SVG 名前空間2件のみ）。
- **XSS・コード衛生**：**合格**（`innerHTML` / `outerHTML` / `eval` / `new Function` / `TODO` / `FIXME` / `console.log` / `<canvas` すべて0件）。
- **コンソールエラー0件**：**合格**（r1/r2 ともに `consoleErrors: []`, `pageExceptions: []`, `notFoundUrls: []`）。
- **認証境界**：該当なし。

---

## 不具合チケット一覧（v3 新規＋継続残件サマリー）

### Bug v3-1: `README.md:5` の見出し表記が `## 特徴（v2）` のまま残存
- **重大度**: **Low**（非ブロック・文書表記のみの軽微な不整合）
- **該当する完了条件**: AC-42（参考・ドキュメント整合）
- **再現手順**:
  1. `README.md` の 5〜13 行目を確認する。
- **期待結果**: 本文 12〜13 行目に v3 変更内容（覆われたネジ完全非表示・落下中即タップ可）が追記されているため、見出しも `## 特徴` または `## 特徴（v3）` 等で整合していること。
- **実測結果**: `README.md:5` の見出しが `## 特徴（v2）` のままになっている。
- **影響**: 機能・ユーザー操作・必須3手順（起動・再生成・GitHub Pages）への影響なし。

### 継続残件チケット（v2 から継承・すべて Low／非ブロック）
- **Bug v2-2 [Low]**：クリアモーダル獲得星アイコン（`#FFD24C`）vs アイボリー背景（`#FFF8E7`）＝ `1.36:1`
- **Bug v2-3 [Low]**：進捗バー 1%〜54% 中間域の白文字 vs シアン塗り（`#22D3EE`）＝ `1.81:1`（`v3_mobile_reveal.png` の `8/18` でも再現、`text-shadow` 補助あり・`>=55%` は `9.02:1`）
- **Bug v2-4 [Low]**：参考幅 `360×740` での最小ネジタップ領域 `39.60px`（主保証 `390×844` は `44.98px`、`1280×800` は `67.66px` で合格）
- **Bug v2-5 [Low]**：中心点は上板外だが視覚円の一部が隣接上板縁と近接・わずかに重なる箇所（v3 では覆われネジ完全非表示によりゴースト重なり分は解消、`.plate-path { pointer-events: none; }` により操作遮蔽なし）

> 解消済み（クローズ維持）：v1 `Bug 1`（Medium）, `Bug 2`（Medium）, `Bug 6`（Low）／ v2 `Bug v2-1`（High）


---

## v3 QA 差分再確認（工程5差し戻し修正 `必須-v3-1`：`7ac7dd8`）

### 前提
- 確認した入力・コマンド：`git show 7ac7dd8`、`node --check js/main.js`、`node --test`、`git status -sb`。
- 対象コミット：`7ac7dd8`（`v3工程5差し戻し修正(必須-v3-1): showStageSelectViewでviewState確定同期と再描画`）。
- 書き込み制限：`docs/qa-log.md` 末尾への追記のみ実施。既存記録・ソースコード・他役成果物は未変更。

### 決めたこと
- `git show 7ac7dd8` の変更が `js/main.js:1877-1879` の3行追加のみに厳格限定され、演出中ステージ選択→「プレイへ戻る」遷移時の表示不整合（`viewState` 未同期）を解消していることを確認した。
- 構文チェック（`node --check js/main.js`）・自動テスト（`node --test` 全29件 PASS）・退行確認の結果に基づき、Critical **0** / High **0** / Medium **0** / Low **5** のまま、**総合判定を「合格」**とする。

### 決めていないこと（未決事項）
- **AC-42（ES-01：`git push` 可否のユーザー確認）**：`git status -sb` で `## main...origin/main [ahead 9]`（ローカルコミット停止・リモート未 push）。完了前判定通過後のユーザー確認待ち事項として継続。
- **クロスブラウザ・実機確認（継続）**：隔離ヘッドレス Chrome のみ実測済み。Safari / Firefox / 実機確認は人間最終確認事項として継続。

### サマリー（最新：v3 QA 差分再確認）
- QA 種別：**差分再確認**（工程5必須指摘 `必須-v3-1` 修正確認）
- 対象コミット：`7ac7dd8`（`origin/main` より ahead 9 / 未 push）
- 完了条件（AC-01〜AC-42）集計：**42件中 合格 41 / 不合格 0 / ブロック（工程待ち・非不具合） 1（AC-42）**
- 重大度別残件数：Critical **0** / High **0** / Medium **0** / Low **5**（`Bug v2-2`, `Bug v2-3`, `Bug v2-4`, `Bug v2-5`, `Bug v3-1`）
- 総合判定：**合格**（退行なし・Low 残件5件は非ブロック）

### 検証証跡
- **差分確認（`git show 7ac7dd8`）**：`js/main.js:1877-1879` の3行追加のみ（他ファイル変更なし）。
  ```js
  function showStageSelectView() {
    cancelAllAnimationsAndFx();
  +  prevVisibleScrewIds = null;
  +  viewState = cloneDisplayState(gameState);
  +  renderAll();
    closeModals();
    renderStageGrid();
    dom.playView.hidden = true;
  ```
  - `cancelAllAnimationsAndFx()` による演出停止・レイヤークリア直後に `prevVisibleScrewIds = null` で誤出現アニメを抑止し、`viewState = cloneDisplayState(gameState)` と `renderAll()` で確定状態へ同期描画する。演出途中にステージ選択を開いて `showPlayView()` で戻った際の表示ズレ・残存状態の不整合が解消されることをロジック確認。
- **構文チェック（`node --check js/main.js`）**：**`SYNTAX OK`**（終了コード `0`）。
- **自動テスト再実行（`node --test`）**：**`29 / 29 PASS`**（fail 0, cancelled 0, skipped 0, todo 0, duration `468.670708ms`）。
- **リモート状態（`git status -sb`）**：`## main...origin/main [ahead 9]`（未 push・ES-01 停止維持）。
