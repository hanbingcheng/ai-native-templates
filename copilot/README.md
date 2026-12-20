# Copilot カスタマイズ テンプレート（第12・13章用）

このフォルダは、第12章「GitHub Copilot Chat で進める開発」で紹介したカスタマイズを
**コピペで使える実物** にしたものです。

## 使い方

自分のリポジトリのルートで、`.github/` を丸ごとコピーします。

```powershell
Copy-Item -Recurse -Force .\templates\copilot\.github .\
```

（PowerShell では隠しフォルダでも `Copy-Item` でコピーできます。Git Bash なら `cp -r templates/copilot/.github .`）

## 中身

```
.github/
├── copilot-instructions.md          # リポジトリ全体のルール（毎回）
├── instructions/
│   ├── backend.instructions.md      # src/**/*.js を触るとき
│   ├── tests.instructions.md        # テストファイルを触るとき
│   └── docs.instructions.md         # docs/**/*.md を触るとき
├── skills/
│   ├── pbi-to-spec/SKILL.md         # PBI → 仕様書
│   │   └── references/pbi-template.md
│   ├── design-docs/SKILL.md         # 基本設計・詳細設計
│   ├── test-design/SKILL.md         # 試験設計
│   │   └── references/test-design-template.md
│   ├── unit-test/SKILL.md           # UT
│   └── integration-test/SKILL.md    # 結合試験
├── agents/
│   ├── designer.agent.md            # 設計担当
│   └── reviewer.agent.md            # レビュー担当
└── prompts/
    ├── create-pbi.prompt.md         # /create-pbi
    └── verify-report.prompt.md      # /verify-report
```

## コピー後にやること

1. `copilot-instructions.md` の「プロジェクト概要」「ディレクトリ」「コマンド」を自分のリポジトリに合わせて書き換える
2. `docs/` のフォルダ構成（`docs/pbi/`、`docs/design/basic/` など）を用意する
3. チャットで `/pbi-to-spec` や `/test-design` を呼び出して動作を確認する
4. 自分のチームの規約に合わないルールは **消す**（足すより消すほうが効く）

> 注意: 形式や frontmatter の項目は VS Code / GitHub Copilot のバージョンで変わることがあります。
> うまく認識されないときは、チャットの「カスタマイズ（Configure Chat）」画面から作った雛形と見比べてください。
