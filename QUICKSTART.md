# クイックスタート / Quick Start / Início Rápido

## 🚀 最短での起動方法 / Fastest Way to Get Started / Maneira Mais Rápida de Começar

### ステップ 1: Firebase プロジェクト作成 / Step 1: Create Firebase Project / Passo 1: Criar Projeto Firebase

1. [Firebase Console](https://console.firebase.google.com/) で新規プロジェクト作成
   Create new project at Firebase Console
   Crie um novo projeto no Firebase Console

2. Authentication (メール/パスワード) を有効化
   Enable Authentication (Email/Password)
   Ative Authentication (E-mail/Senha)

3. Firestore Database を作成
   Create Firestore Database
   Crie o Firestore Database

### ステップ 2: 認証情報を設定 / Step 2: Set Credentials / Passo 2: Configurar Credenciais

プロジェクトルートに `.env.local` を作成:
Create `.env.local` in project root:
Crie `.env.local` na raiz do projeto:

```env
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### ステップ 3: セキュリティルールをデプロイ / Step 3: Deploy Security Rules / Passo 3: Implantar Regras de Segurança

```bash
firebase login
firebase init firestore
firebase deploy --only firestore
```

### ステップ 4: アプリを起動 / Step 4: Start App / Passo 4: Iniciar App

```bash
npm install
npm run dev
```

### 完了！ / Done! / Pronto!

ブラウザで http://localhost:5173 を開く
Open http://localhost:5173 in browser
Abra http://localhost:5173 no navegador

---

## 📝 初回ログイン / First Login / Primeiro Login

1. 「Register」をクリック / Click "Register" / Clique em "Register"
2. 表示名、メール、パスワードを入力 / Enter display name, email, password / Digite nome, e-mail, senha
3. 自動的にダッシュボードへ / Auto redirect to dashboard / Redirecionamento automático para o painel

---

## 🎯 使い方の流れ / Usage Flow / Fluxo de Uso

1. **ペアを探す / Find Partner / Encontrar Parceiro**
   - 「Find Partner」タブへ
   - Go to "Find Partner" tab
   - Vá para a aba "Find Partner"

2. **手動マッチング / Manual Match / Correspondência Manual**
   - 目標カテゴリーを選択してユーザーを検索
   - Select goal category and search users
   - Selecione categoria de objetivo e pesquise usuários

3. **自動マッチング / Auto Match / Correspondência Automática**
   - 目標を選んでキューに参加
   - Choose goal and join queue
   - Escolha objetivo e entre na fila

4. **日報を投稿 / Post Report / Publicar Relatório**
   - ペア詳細ページで「Write Report」
   - Click "Write Report" in pair detail
   - Clique em "Write Report" nos detalhes da dupla

5. **コメントで励まし合う / Encourage Each Other / Encoraje um ao Outro**
   - パートナーの日報にコメント
   - Comment on partner's reports
   - Comente nos relatórios do parceiro

---

## 🌍 言語切り替え / Language Switch / Troca de Idioma

ヘッダーの言語セレクターで切り替え可能：
Use language selector in header:
Use o seletor de idioma no cabeçalho:

- 🇬🇧 English
- 🇯🇵 日本語
- 🇧🇷 Português

設定は自動保存されます / Settings auto-saved / Configurações salvas automaticamente

---

## ⚠️ 注意事項 / Important Notes / Notas Importantes

### Firebase の無料枠 / Firebase Free Tier / Nível Gratuito do Firebase

- 認証: 無制限 / Unlimited / Ilimitado
- Firestore 読み取り: 50,000/日 / 50,000/day / 50,000/dia
- Firestore 書き込み: 20,000/日 / 20,000/day / 20,000/dia

個人利用や小規模チームなら無料で十分使えます。
Sufficient for personal or small team use.
Suficiente para uso pessoal ou pequena equipe.

### 開発環境 / Development / Desenvolvimento

`.env.local` は Git にコミットしないでください。
Do NOT commit `.env.local` to Git.
NÃO faça commit do `.env.local` no Git.

---

## 🐛 問題が起きたら / If Issues Occur / Se Houver Problemas

1. `.env.local` の設定を確認 / Check `.env.local` / Verifique `.env.local`
2. Firebase Console で設定を確認 / Check Firebase Console / Verifique Firebase Console
3. ブラウザコンソールのエラーを確認 / Check browser console / Verifique console do navegador
4. `npm install` を再実行 / Re-run `npm install` / Execute `npm install` novamente

詳細は SETUP_GUIDE.md を参照してください。
See SETUP_GUIDE.md for details.
Consulte SETUP_GUIDE.md para detalhes.
