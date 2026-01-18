# Achieve in Pairs (ペアで達成 / Alcance em Dupla)

A web application that helps people achieve their goals by pairing them with accountability partners. Users can match with partners who share similar goals (quit smoking, diet, exercise, study, etc.), report daily progress, and encourage each other through comments.

## 🌟 Features

- **User Authentication**: Secure email/password authentication with Firebase
- **Multilingual Support**: Available in English, Japanese (日本語), and Portuguese (Português)
- **Pair Matching**:
  - Manual matching: Search and send pair requests to other users
  - Auto matching: Join a queue and get automatically matched with users who have similar goals
- **Daily Reports**: Share your daily progress with your accountability partner
- **Comments & Support**: Encourage each other through comments on daily reports
- **Real-time Updates**: All data syncs in real-time using Firestore

## 🎯 Goal Categories

- Quit Smoking (禁煙 / Parar de Fumar)
- Quit Drinking (禁酒 / Parar de Beber)
- Diet & Weight Loss (ダイエット / Dieta)
- Exercise (運動 / Exercício)
- Study & Learning (勉強 / Estudo)
- Reading (読書 / Leitura)
- Meditation (瞑想 / Meditação)
- Other (その他 / Outro)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Create a Firebase project:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Enable Firestore Database

4. Set up environment variables:
   - Create a `.env.local` file in the root directory
   - Add your Firebase configuration:
   
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

5. Deploy Firestore security rules:
```bash
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📦 Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase in your project:
```bash
firebase init
```

4. Build and deploy:
```bash
npm run build
firebase deploy
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router v6
- **Authentication**: Firebase Authentication
- **Database**: Cloud Firestore
- **Internationalization**: react-i18next
- **Hosting**: Firebase Hosting

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # Login, Register components
│   ├── matching/       # User matching components
│   ├── reports/        # Daily report components
│   └── common/         # Header, Loading, LanguageSwitcher
├── contexts/           # React Context (AuthContext)
├── hooks/              # Custom React hooks
├── i18n/               # Internationalization config and translations
│   └── locales/        # Translation files (en, ja, pt)
├── pages/              # Page components (Home, Dashboard, Matching, PairDetail)
├── services/           # Firebase and business logic services
├── App.jsx             # Main app component with routing
└── main.jsx            # Application entry point
```

## 🔒 Security

Firestore security rules ensure:
- Users can only read/write their own data
- Pair members can only access their pair's data
- Reports are only visible to pair members
- Comments require authentication

## 🌍 Language Support

The app automatically detects and saves the user's language preference. Users can switch languages at any time using the language selector in the header.

Supported languages:
- English (en) - Default
- 日本語 (ja)
- Português (pt)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Known Issues

- Auto-matching requires periodic checking (consider implementing Cloud Functions for real-time matching)
- No notification system yet (future enhancement)
- Profile image upload not implemented

## 🔮 Future Enhancements

- Push notifications for new comments and matches
- Achievement badges and streaks
- Calendar view for daily reports
- Profile image upload
- Group accountability (more than 2 people)
- Progress charts and statistics
- Export reports feature
