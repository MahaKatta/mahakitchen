
# Firebase Setup for Maha Kitchen

To connect this frontend to a real Firebase backend, follow these steps:

## 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click "Add project" and name it `maha-kitchen`.
3. (Optional) Enable Google Analytics.

## 2. Enable Authentication
1. Navigate to **Authentication** > **Sign-in method**.
2. Enable **Google** sign-in provider.
3. Configure your project's support email.

## 3. Setup Firestore Database
1. Navigate to **Cloud Firestore**.
2. Click **Create database**.
3. Choose "Start in production mode" or "test mode".
4. Create the following collections:
   - `menu`: To store food items.
   - `users`: To store user profiles.
   - `orders`: To store customer orders.
   - `enquiries`: To store contact form messages.

## 4. Firestore Security Rules
Add these rules for basic security (adjust as needed):
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /menu/{document=**} {
      allow read: if true;
      allow write: if request.auth.token.email == 'mahakitchen485@gmail.com';
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /orders/{document=**} {
      allow read, create: if request.auth != null;
      allow update, delete: if request.auth.token.email == 'mahakitchen485@gmail.com';
    }
    match /enquiries/{document=**} {
      allow create: if true;
      allow read: if request.auth.token.email == 'mahakitchen485@gmail.com';
    }
  }
}
```

## 5. Hosting Deployment
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase login`.
3. Run `firebase init`.
4. Select "Hosting", "Firestore", "Storage".
5. For hosting, use `dist` (or `build`) as the public directory.
6. Build your project: `npm run build`.
7. Deploy: `firebase deploy`.
