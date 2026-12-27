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
