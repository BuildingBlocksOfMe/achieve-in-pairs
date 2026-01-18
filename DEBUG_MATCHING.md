# マッチング機能のデバッグガイド

マッチングが動作しない場合、以下を確認してください。

## 🔍 確認手順

### 1. ブラウザのコンソールを開く

1. ブラウザで F12 キーを押す
2. 「Console」タブを選択
3. エラーメッセージを確認

**よくあるエラー:**
- `Missing or insufficient permissions` → Firestoreのルールの問題
- `The query requires an index` → Firestoreのインデックスが必要

---

### 2. Firebase Console でFirestoreのルールを確認

#### オプションA: テストモード（開発用）

**⚠️ 注意: 開発中のみ使用。本番環境では絶対に使用しないこと！**

1. [Firebase Console](https://console.firebase.google.com/) を開く
2. プロジェクト「pair-doer」を選択
3. 左メニューから「Firestore Database」を選択
4. 「ルール」タブをクリック
5. 以下のルールに変更:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

6. 「公開」をクリック

#### オプションB: 本番用ルール（推奨）

`firestore.rules` ファイルのルールをデプロイ:

```bash
firebase login
firebase init firestore
# プロジェクト「pair-doer」を選択
# firestore.rules を使用: Yes
# firestore.indexes.json を使用: Yes

firebase deploy --only firestore:rules
```

---

### 3. Firestoreのインデックスを作成

自動マッチング用のインデックスが必要です。

#### 方法1: 自動作成（推奨）
1. ブラウザコンソールでインデックスエラーを確認
2. エラーメッセージ内のリンクをクリック
3. Firebase Console でインデックスが自動作成される

#### 方法2: 手動デプロイ
```bash
firebase deploy --only firestore:indexes
```

---

### 4. 自動マッチングの動作確認

#### テスト手順:
1. **ユーザー1でログイン**
   - 「Find Partner」→「Auto Matching」タブ
   - 目標カテゴリーを選択（例: 禁煙）
   - 「Join Matching Queue」をクリック
   - 「You're in the matching queue」が表示される

2. **別のブラウザ（またはシークレットモード）でユーザー2を作成**
   - 新しいアカウントを登録
   - 「Find Partner」→「Auto Matching」タブ
   - 同じカテゴリーを選択
   - 「Join Matching Queue」をクリック

3. **マッチング成立**
   - 両方のユーザーで「Dashboard」に戻る
   - 「My Pairs」セクションに新しいペアが表示される

---

## 🐛 よくある問題と解決方法

### 問題1: Permission Denied エラー
**原因:** Firestoreのセキュリティルールが厳しすぎる

**解決方法:**
- 開発中: テストモードに変更（上記参照）
- 本番用: `firestore.rules` をデプロイ

### 問題2: Index Required エラー
**原因:** 複合クエリに必要なインデックスがない

**解決方法:**
```bash
firebase deploy --only firestore:indexes
```

または、エラーメッセージのリンクから自動作成

### 問題3: マッチングキューに参加できない
**原因:** ネットワークエラーまたはFirebase設定ミス

**確認事項:**
- `.env.local` ファイルが正しく設定されているか
- Firebase Console でプロジェクトが有効か
- ブラウザコンソールのエラーメッセージ

### 問題4: 2人目がキューに参加してもマッチングしない
**原因:** リアルタイム更新の遅延

**解決方法:**
- ページをリロード
- ダッシュボードに戻って確認
- 数秒待ってから確認

---

## 🔧 デバッグ用コマンド

### Firebaseの状態確認
```bash
firebase projects:list
firebase use pair-doer
```

### Firestoreルールの確認
```bash
firebase firestore:rules:get
```

### ローカルでルールをテスト
```bash
firebase emulators:start --only firestore
```

---

## 📝 チェックリスト

開発前に確認:
- [ ] Firebase Console でプロジェクト「pair-doer」を確認
- [ ] Authentication（メール/パスワード）が有効
- [ ] Firestore Database が作成済み
- [ ] Firestoreルールがデプロイまたはテストモード
- [ ] `.env.local` ファイルが正しく設定

マッチング前に確認:
- [ ] 2つの異なるアカウントでログイン
- [ ] ブラウザコンソールにエラーなし
- [ ] 同じカテゴリーまたは「どの目標カテゴリーともマッチング」にチェック

---

## 🆘 それでも動かない場合

1. ブラウザコンソールのエラーメッセージをコピー
2. Firebase Console で Firestore の「データ」タブを確認
   - `users` コレクションにユーザーが作成されているか
   - `matchingQueue` コレクションにエントリがあるか
3. ブラウザのキャッシュをクリアして再試行
