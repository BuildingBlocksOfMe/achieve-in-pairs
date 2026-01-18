# セットアップガイド / Setup Guide / Guia de Configuração

このドキュメントでは、ペアで達成アプリケーションのセットアップ方法を説明します。

This document explains how to set up the Achieve in Pairs Application.

Este documento explica como configurar a aplicação Alcance em Dupla.

---

## 🇯🇵 日本語版

### 1. Firebase プロジェクトの作成

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. 「プロジェクトを追加」をクリック
3. プロジェクト名を入力（例：achieve-in-pairs）
4. Google アナリティクスの設定（オプション）
5. プロジェクトを作成

### 2. Firebase Authentication の設定

1. Firebase Console で左メニューから「Authentication」を選択
2. 「始める」をクリック
3. 「Sign-in method」タブを選択
4. 「メール/パスワード」を有効化

### 3. Firestore Database の設定

1. Firebase Console で左メニューから「Firestore Database」を選択
2. 「データベースの作成」をクリック
3. 「本番モードで開始」を選択（後でルールを更新します）
4. ロケーションを選択（例：asia-northeast1）
5. 「有効にする」をクリック

### 4. Firebase の認証情報を取得

1. Firebase Console の左メニューから「プロジェクトの設定」（歯車アイコン）
2. 「全般」タブの「マイアプリ」セクション
3. 「ウェブアプリに Firebase を追加」をクリック
4. アプリのニックネームを入力
5. 表示された設定情報をコピー

### 5. 環境変数の設定

プロジェクトのルートディレクトリに `.env.local` ファイルを作成：

```env
VITE_FIREBASE_API_KEY=取得したAPIキー
VITE_FIREBASE_AUTH_DOMAIN=プロジェクトID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=プロジェクトID
VITE_FIREBASE_STORAGE_BUCKET=プロジェクトID.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=送信者ID
VITE_FIREBASE_APP_ID=アプリID
```

### 6. Firestore セキュリティルールのデプロイ

```bash
# Firebase CLI をインストール（未インストールの場合）
npm install -g firebase-tools

# Firebase にログイン
firebase login

# Firebase プロジェクトを初期化
firebase init

# Firestore を選択し、既存のプロジェクトを選択
# firestore.rules と firestore.indexes.json を選択

# ルールとインデックスをデプロイ
firebase deploy --only firestore
```

### 7. アプリケーションの起動

```bash
# 依存関係がインストール済みでない場合
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスしてアプリを確認できます。

---

## 🇬🇧 English Version

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., achieve-in-pairs)
4. Configure Google Analytics (optional)
5. Create project

### 2. Configure Firebase Authentication

1. In Firebase Console, select "Authentication" from left menu
2. Click "Get started"
3. Select "Sign-in method" tab
4. Enable "Email/Password"

### 3. Configure Firestore Database

1. In Firebase Console, select "Firestore Database" from left menu
2. Click "Create database"
3. Select "Start in production mode" (we'll update rules later)
4. Choose location (e.g., us-central1)
5. Click "Enable"

### 4. Get Firebase Configuration

1. In Firebase Console, go to "Project settings" (gear icon)
2. Under "General" tab, find "Your apps" section
3. Click "Add Firebase to your web app"
4. Enter app nickname
5. Copy the configuration object

### 5. Set Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 6. Deploy Firestore Security Rules

```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase project
firebase init

# Select Firestore and choose existing project
# Select firestore.rules and firestore.indexes.json

# Deploy rules and indexes
firebase deploy --only firestore
```

### 7. Run the Application

```bash
# Install dependencies if not already installed
npm install

# Start development server
npm run dev
```

Access the app at `http://localhost:5173` in your browser.

---

## 🇧🇷 Versão em Português

### 1. Criar Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Digite o nome do projeto (ex: achieve-in-pairs)
4. Configure o Google Analytics (opcional)
5. Crie o projeto

### 2. Configurar Firebase Authentication

1. No Firebase Console, selecione "Authentication" no menu esquerdo
2. Clique em "Começar"
3. Selecione a aba "Método de login"
4. Ative "E-mail/Senha"

### 3. Configurar Firestore Database

1. No Firebase Console, selecione "Firestore Database" no menu esquerdo
2. Clique em "Criar banco de dados"
3. Selecione "Iniciar no modo de produção" (atualizaremos as regras depois)
4. Escolha a localização (ex: southamerica-east1)
5. Clique em "Ativar"

### 4. Obter Credenciais do Firebase

1. No Firebase Console, vá para "Configurações do projeto" (ícone de engrenagem)
2. Na aba "Geral", encontre a seção "Seus apps"
3. Clique em "Adicionar Firebase ao seu app da Web"
4. Digite o apelido do app
5. Copie o objeto de configuração

### 5. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
VITE_FIREBASE_API_KEY=sua_chave_api
VITE_FIREBASE_AUTH_DOMAIN=seu_id_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_id_projeto
VITE_FIREBASE_STORAGE_BUCKET=seu_id_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_id_remetente
VITE_FIREBASE_APP_ID=seu_id_app
```

### 6. Implantar Regras de Segurança do Firestore

```bash
# Instalar Firebase CLI (se não estiver instalado)
npm install -g firebase-tools

# Fazer login no Firebase
firebase login

# Inicializar projeto Firebase
firebase init

# Selecionar Firestore e escolher projeto existente
# Selecionar firestore.rules e firestore.indexes.json

# Implantar regras e índices
firebase deploy --only firestore
```

### 7. Executar a Aplicação

```bash
# Instalar dependências se ainda não estiverem instaladas
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse o aplicativo em `http://localhost:5173` no seu navegador.

---

## トラブルシューティング / Troubleshooting / Solução de Problemas

### Firebase 接続エラー / Firebase Connection Error / Erro de Conexão Firebase

- `.env.local` ファイルが正しく設定されているか確認
- Firebase Console でプロジェクトが有効になっているか確認
- ブラウザのコンソールでエラーメッセージを確認

### Check if `.env.local` file is properly configured
### Verify that the project is enabled in Firebase Console
### Check browser console for error messages

### Verifique se o arquivo `.env.local` está configurado corretamente
### Verifique se o projeto está ativado no Firebase Console
### Verifique o console do navegador para mensagens de erro

---

## サポート / Support / Suporte

問題が発生した場合は、GitHub Issues でお知らせください。

If you encounter any issues, please report them on GitHub Issues.

Se você encontrar algum problema, relate-o no GitHub Issues.
