# 🔥 Firebase Setup Guide - Eslam Unlock Services

## 🚀 Complete Firebase Integration Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Name it "eslam-unlock-services" 
4. Enable Google Analytics (optional)
5. Create project

### 2. Enable Authentication

1. In Firebase Console → Authentication
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"
5. Go to "Users" tab
6. Click "Add user"
7. Create admin user with:
   - **Email**: `admin@eslamunlock.com`
   - **Password**: `SecurePassword123!`

### 3. Setup Firestore Database

1. In Firebase Console → Firestore Database
2. Click "Create database"
3. Choose "Start in production mode"
4. Select your region
5. Create database

**Security Rules** (Go to Rules tab):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to services for everyone
    match /services/{serviceId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'admin@eslamunlock.com';
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 4. Setup Storage

1. In Firebase Console → Storage
2. Click "Get started"
3. Choose "Start in production mode"
4. Select your region

**Storage Rules** (Go to Rules tab):
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /services/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'admin@eslamunlock.com';
    }
  }
}
```

### 5. Get Firebase Config

1. In Firebase Console → Project Settings (gear icon)
2. Scroll to "Your apps" section
3. Click "Add app" → Web (</>) 
4. Register app with nickname "Eslam Unlock Web"
5. Copy the Firebase config object

### 6. Configure Environment Variables

1. Open your `.env` file in the project root
2. Replace the placeholder values with your Firebase config:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here

# Admin Configuration (you can change these)
VITE_ADMIN_EMAIL=admin@eslamunlock.com
VITE_ADMIN_PASSWORD=SecurePassword123!

# WhatsApp Configuration
VITE_WHATSAPP_NUMBER=1234567890
```

**Example Firebase Config:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",                    // → VITE_FIREBASE_API_KEY
  authDomain: "project.firebaseapp.com",   // → VITE_FIREBASE_AUTH_DOMAIN
  projectId: "project-id",                 // → VITE_FIREBASE_PROJECT_ID
  storageBucket: "project.appspot.com",    // → VITE_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789",          // → VITE_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123:web:abc123"               // → VITE_FIREBASE_APP_ID
};
```

### 7. Test the Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Go to `http://localhost:5174/login`

3. Login with:
   - **Email**: `admin@eslamunlock.com`
   - **Password**: `SecurePassword123!`

4. You should be redirected to `/admin` dashboard

5. Click "Add Sample Data" to populate your database

### 8. Admin Dashboard Features

✅ **Dashboard Overview**
- Service statistics
- Recent services
- Quick actions

✅ **Manage Services**
- Add new services with image uploads
- Edit existing services
- Delete services
- Real-time search and filtering
- Service status management (Active/Inactive)

✅ **Public Integration**
- Services auto-sync to public page
- WhatsApp integration
- Real-time updates

### 9. Deployment Setup

**For Vercel:**
1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically

**For Netlify:**
1. Connect GitHub repo
2. Set environment variables
3. Build command: `npm run build`
4. Publish directory: `dist`

### 🔒 Security Best Practices

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Use strong passwords** for admin account
3. **Enable 2FA** on your Firebase account
4. **Regularly review** Firebase security rules
5. **Monitor usage** in Firebase Console

### 📞 Support

If you need help with Firebase setup:
- Check Firebase documentation
- Verify environment variables are correct
- Ensure Firebase services are enabled
- Check browser console for errors

### 🎯 Next Steps

After Firebase setup is complete:
1. Customize admin credentials in `.env`
2. Add your WhatsApp number
3. Upload service images
4. Test the complete workflow
5. Deploy to production

---

**🔥 Your admin panel will be live at: `/admin`**  
**🌐 Public services page at: `/`**