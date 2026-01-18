# Firebaseデプロイ手順

## 🚀 Firestoreルールとインデックスをデプロイ

### ステップ1: Firebase CLIのインストール

```bash
npm install -g firebase-tools
```

### ステップ2: Firebaseにログイン

```bash
firebase login
```

ブラウザが開き、Googleアカウントでログインします。

### ステップ3: Firebaseプロジェクトの初期化

プロジェクトのルートディレクトリで以下を実行：

```bash
firebase init firestore
```

以下のように選択：
1. **既存のプロジェクトを使用** を選択
2. プロジェクト一覧から **pair-doer** を選択
3. Firestore Rulesファイル: **firestore.rules** (デフォルトのままEnter)
4. Firestore Indexesファイル: **firestore.indexes.json** (デフォルトのままEnter)

### ステップ4: ルールとインデックスをデプロイ

```bash
firebase deploy --only firestore
```

または、個別にデプロイ：

```bash
# ルールのみ
firebase deploy --only firestore:rules

# インデックスのみ
firebase deploy --only firestore:indexes
```

---

## ✅ デプロイ成功の確認

デプロイが成功すると、以下のようなメッセージが表示されます：

```
✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/pair-doer/overview
```

---

## 🔍 Firebase Consoleで確認

1. [Firebase Console](https://console.firebase.google.com/) を開く
2. プロジェクト「pair-doer」を選択
3. 「Firestore Database」→「ルール」タブ
4. デプロイしたルールが反映されているか確認

---

## 📝 現在のルールの主な機能

### セキュリティ機能：
- ✅ すべての操作に認証が必要
- ✅ ユーザーは自分のデータのみ編集可能
- ✅ ペアメンバーのみペア情報を更新可能

### マッチング用の緩和：
- ✅ 認証済みユーザーは全ユーザーのプロフィールを閲覧可能（マッチング用）
- ✅ 認証済みユーザーは全てのゴールを閲覧可能（検索用）
- ✅ ペア情報は認証済みユーザーが閲覧可能

---

## ⚠️ トラブルシューティング

### エラー: "Permission denied"
→ ルールが正しくデプロイされているか確認

### エラー: "The query requires an index"
→ インデックスをデプロイ: `firebase deploy --only firestore:indexes`

### エラー: "Firebase project not found"
→ プロジェクトを再初期化: `firebase init`

---

## 🔄 ルールを更新する場合

1. `firestore.rules` ファイルを編集
2. 再度デプロイ: `firebase deploy --only firestore:rules`
3. ブラウザでページをリロード

---

## 🆘 ヘルプコマンド

```bash
# 現在のプロジェクトを確認
firebase use

# プロジェクト一覧
firebase projects:list

# 現在のルールを確認
firebase firestore:rules:get

# ヘルプ
firebase help
```
