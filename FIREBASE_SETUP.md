# Royal Catering System - Firebase Setup Guide

## Overview
This is a modern, mobile-first Catering Reservation & Ordering System built with vanilla HTML/CSS/JavaScript and Firebase backend.

## Prerequisites
- A Google account
- Basic understanding of Firebase console
- Web browser

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `royal-catering` (or your preferred name)
4. Accept terms and click **Continue**
5. (Optional) Enable Google Analytics - you can disable for now
6. Click **Create project**
7. Wait for project creation to complete

## Step 2: Register Web App

1. In your Firebase project dashboard, click the **Web icon** (</>)
2. Register app:
   - App nickname: `Royal Catering Web`
   - Check **"Also set up Firebase Hosting"** (optional)
   - Click **Register app**
3. **IMPORTANT:** Copy the Firebase configuration object
   - It will look like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```

## Step 3: Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click **Get started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password**:
   - Click on Email/Password
   - Toggle **Enable**
   - Click **Save**

## Step 4: Create Firestore Database

1. In Firebase Console, go to **Build > Firestore Database**
2. Click **Create database**
3. Select **Start in production mode** (we'll add rules next)
4. Choose a location closest to your users (e.g., `asia-south1` for India)
5. Click **Enable**

## Step 5: Configure Firestore Security Rules

1. In Firestore Database, go to **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
    }
    
    // Products collection - read by all, write by admin only
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Cart collection - users can only access their own cart
    match /cart/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders collection
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                    (resource.data.userId == request.auth.uid || 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Logs collection - write only, no updates/deletes
    match /logs/{logId} {
      allow read: if request.auth != null && 
                    get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow create: if true;
      allow update, delete: if false;
    }
  }
}
```

3. Click **Publish**

## Step 6: Update Firebase Configuration in Code

1. Open the file: `/catering-system/js/firebase-config.js`
2. Replace the placeholder configuration with your actual Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",              // Replace with your actual values
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

## Step 7: Add Sample Products (Optional)

1. In Firebase Console, go to **Firestore Database**
2. Click **Start collection**
3. Collection ID: `products`
4. Add sample documents manually or use the provided sample data script

### Sample Product Structure:
```json
{
  "name": "Royal Wedding Package",
  "description": "Exquisite multi-cuisine wedding feast with 25+ dishes including appetizers, main course, desserts, and beverages",
  "price": 850,
  "category": "Wedding",
  "imageURL": "https://images.unsplash.com/photo-1672477179695-7276b0602fa9",
  "availability": true,
  "createdAt": {"Current timestamp"}
}
```

## Step 8: Test Your Application

1. Open `index.html` in a web browser
2. Register a new account with email: `jhakariayusuf04@gmail.com` (this will be admin)
3. Register another account with any other email (this will be a regular user)
4. Test the following:
   - Browse products
   - Add items to cart
   - Place an order
   - Admin: Add/edit/delete products
   - Admin: View and manage orders

## Admin Account

- **Admin Email:** jhakariayusuf04@gmail.com
- The first user registered with this email will automatically get admin role
- Admin can:
  - Add, edit, and delete catering packages
  - View all orders
  - Change order status (Pending → Confirmed → Completed)
  - View system logs

## Firestore Collections Structure

### 1. users
- `uid` (document ID)
- `name`: string
- `email`: string
- `phone`: string
- `role`: "user" | "admin"
- `address`: string
- `createdAt`: timestamp

### 2. products
- Auto-generated ID
- `name`: string
- `description`: string
- `price`: number
- `category`: string (Wedding, Birthday, Corporate, Festival)
- `imageURL`: string
- `availability`: boolean
- `createdAt`: timestamp

### 3. cart
- `userId` (document ID)
- `items`: array of objects
  - `productId`: string
  - `name`: string
  - `price`: number
  - `imageURL`: string
  - `quantity`: number
- `total`: number
- `updatedAt`: timestamp

### 4. orders
- Auto-generated ID
- `userId`: string
- `items`: array
- `totalAmount`: number
- `status`: "Pending" | "Confirmed" | "Completed"
- `eventDate`: string (date)
- `location`: string
- `numberOfGuests`: number
- `createdAt`: timestamp

### 5. logs
- Auto-generated ID
- `action`: string
- `userId`: string
- `role`: string
- `timestamp`: timestamp
- `details`: object

## Common Issues & Solutions

### Issue 1: "Firebase config not found"
**Solution:** Make sure you've updated `firebase-config.js` with your actual Firebase credentials.

### Issue 2: "Permission denied" errors
**Solution:** Check that Firestore security rules are published correctly.

### Issue 3: Admin features not showing
**Solution:** Ensure you registered with the exact admin email: `jhakariayusuf04@gmail.com`

### Issue 4: Products not loading
**Solution:** Make sure you've added products to Firestore database or use admin panel to add them.

## Deployment Options

### Option 1: Firebase Hosting (Recommended)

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
   cd catering-system
   firebase init hosting
   ```
   - Select your Firebase project
   - Set public directory as: `.` (current directory)
   - Configure as single-page app: No
   - Don't overwrite index.html

4. Deploy:
   ```bash
   firebase deploy --only hosting
   ```

### Option 2: Any Static Hosting

You can deploy the `/catering-system` folder to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Or any web server

## Security Best Practices

1. **Never commit Firebase config to public repositories** (it's already in the code but secured by security rules)
2. **Enable App Check** in Firebase Console for production
3. **Monitor usage** in Firebase Console
4. **Set up billing alerts** to avoid unexpected costs
5. **Regularly review Firestore security rules**

## Features Summary

✅ User authentication (email/password)
✅ Browse catering packages with category filter
✅ Add items to cart with quantity management
✅ Place orders with event details
✅ View order history and status
✅ User profile management
✅ Admin product management (CRUD)
✅ Admin order management
✅ Comprehensive logging system
✅ Mobile-first responsive design
✅ Smooth animations and transitions
✅ Indian traditional aesthetic (lavender & gold theme)

## Support

For Firebase documentation:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

## Next Steps

1. Customize the design and colors to match your brand
2. Add more product categories
3. Implement payment gateway integration
4. Add email notifications
5. Implement real-time order tracking
6. Add customer reviews and ratings
7. Create mobile apps using Firebase SDKs

---

**Note:** This system is production-ready but you may want to add additional features like payment processing, email notifications, and advanced analytics based on your business needs.