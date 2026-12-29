# atcoder-ts

AtCoder の問題を TypeScript で解いたコードを管理するリポジトリです。

## 方針

- AC したコードだけを置く
- コンテストごとにフォルダを分ける

## フォルダ構成

```
abc/
  490/
    a.ts        ABC 490 の A 問題
template.ts     入力を読み込むひな形
```

## 環境

- Node.js
- TypeScript 5.9（AtCoder のバージョンに合わせています）
- tsx（TypeScript をそのまま実行する道具）

## 使い方

パッケージを入れる

```bash
npm install
```

新しい問題を始める

```bash
mkdir -p abc/490
cp template.ts abc/490/a.ts
```

型をチェックする

```bash
npm run check
```

入力を渡して実行する

```bash
echo "1500 300 2 3" | npx tsx abc/490/a.ts
```