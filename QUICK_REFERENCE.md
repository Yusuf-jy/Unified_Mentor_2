# 🚀 Quick Reference Guide - Royal Catering System

## 🔥 Firebase Setup (5 Minutes)

### Step 1: Create Firebase Project
```
1. Go to: https://console.firebase.google.com
2. Click "Create a project"
3. Name: "royal-catering"
4. Click "Continue" → "Create project"
```

### Step 2: Enable Services
```
Authentication:
1. Click "Authentication" → "Get started"
2. Select "Email/Password" → Enable → Save

Firestore:
1. Click "Firestore Database" → "Create database"
2. Select "Production mode"
3. Choose location → Enable
```

### Step 3: Get Config
```
1. Project Overview → Add app → Web (</>)
2. App nickname: "Royal Catering"
3. Copy firebaseConfig object
4. Paste in: js/firebase-config.js
```

### Step 4: Security Rules
```
In Firestore → Rules tab, paste rules from FIREBASE_SETUP.md
Click "Publish"
```

## 📝 Configuration File

**Location:** `/catering-system/js/firebase-config.js`

```javascript
// Replace these values with your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSy...",                    // From Firebase Console
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

## 👤 User Roles

### Regular User
- **Email:** Any email
- **Auto-assigned role:** user
- **Permissions:** Browse, cart, order, profile

### Admin
- **Email:** jhakariayusuf04@gmail.com
- **Auto-assigned role:** admin
- **Permissions:** All user features + admin dashboard

### Change Admin Email
Edit `/pages/register.html` line ~87:
```javascript
const ADMIN_EMAIL = 'your-admin@email.com';
```

## 📂 File Locations

| File | Purpose | Location |
|------|---------|----------|
| Firebase Config | API credentials | `js/firebase-config.js` |
| Admin Email | Set admin email | `pages/register.html` |
| Security Rules | Firestore rules | Firebase Console → Firestore → Rules |
| Sample Data | Product examples | `SAMPLE_DATA.js` |
| Main Page | Landing page | `index.html` |
| Setup Guide | Visual guide | `SETUP.html` |

## 🎨 Customization

### Change Colors
In each HTML file, find `tailwind.config` and update:
```javascript
colors: {
    primary: '#YOUR_COLOR',      // Change lavender
    secondary: '#YOUR_COLOR',    // Change gold
    background: '#YOUR_COLOR'    // Change ivory
}
```

### Change Fonts
In each HTML file, update Google Fonts link:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap">
```

Then update tailwind.config:
```javascript
fontFamily: {
    heading: ["'Your Heading Font'", 'serif'],
    body: ["'Your Body Font'", 'sans-serif']
}
```

### Add Category
1. **Products page:** Add button to category filter
2. **Admin page:** Add option to category dropdown
3. **Sample data:** Add products with new category

## 🗄️ Database Structure Quick Reference

### Collections

```
users/
  {userId}/
    - name, email, phone, role, address, createdAt

products/
  {productId}/
    - name, description, price, category, imageURL, availability, createdAt

cart/
  {userId}/
    - items[], total, updatedAt

orders/
  {orderId}/
    - userId, items[], totalAmount, status, eventDate, location, numberOfGuests, createdAt

logs/
  {logId}/
    - action, userId, role, timestamp, details
```

## 🛠️ Common Tasks

### Add Sample Products
```
Method 1: Manual (Firebase Console)
1. Firestore Database → Start collection → "products"
2. Add documents from SAMPLE_DATA.js

Method 2: Admin Panel
1. Login as admin
2. Admin Dashboard → Add Product
3. Fill form → Save
```

### View Logs
```
Firebase Console → Firestore Database → logs collection
Or: Create admin page to display logs
```

### Reset User Password
```
Login page → (Add forgot password link)
Or: Firebase Console → Authentication → Users → Edit
```

### Change Order Status
```
Admin Dashboard → Orders tab → Select status dropdown
Options: Pending, Confirmed, Completed
```

## 🚀 Deployment

### Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
cd catering-system
firebase init hosting
# Select: Existing project
# Public directory: . (current)
# Single page: No

# Deploy
firebase deploy --only hosting
```

### Netlify
```
1. Drag /catering-system folder to Netlify
2. Site is live!
```

### Custom Domain
```
Firebase Hosting:
1. Hosting → Add custom domain
2. Follow DNS instructions

Netlify:
1. Domain settings → Add custom domain
2. Update DNS records
```

## 🐛 Troubleshooting

### Error: "Firebase config not found"
**Solution:** Update `js/firebase-config.js` with your credentials

### Error: "Permission denied"
**Solution:** Publish Firestore security rules from FIREBASE_SETUP.md

### Error: "Admin features not showing"
**Solution:** Ensure you registered with exact admin email

### Error: "Products not loading"
**Solution:** Add products via admin dashboard or Firebase console

### Error: "Cart not updating"
**Solution:** Check browser console, verify user is logged in

## 📊 Sample Product Format

```javascript
{
  name: "Package Name",
  description: "Detailed description of the package",
  price: 500,  // Price per plate in rupees
  category: "Wedding",  // Wedding, Birthday, Corporate, Festival
  imageURL: "https://...",
  availability: true
}
```

## 🔗 Important URLs

### Development
- Landing Page: `index.html`
- Setup Guide: `SETUP.html`
- Admin Panel: `pages/admin.html`

### Firebase Console
- Project: https://console.firebase.google.com
- Authentication: Project → Build → Authentication
- Firestore: Project → Build → Firestore Database
- Security Rules: Firestore → Rules tab

## 📞 Quick Help

### Can't login?
- Check email/password
- Verify Firebase Authentication is enabled
- Check browser console for errors

### Products not showing?
- Add products via admin panel
- Or manually in Firestore console
- Check availability is set to true

### Admin access denied?
- Use exact admin email: jhakariayusuf04@gmail.com
- Or change in register.html
- Check user document has role: "admin"

### Cart not working?
- Ensure user is logged in
- Check Firestore security rules
- Verify cart collection exists

## 🎯 Testing Checklist

```
[ ] Firebase configured
[ ] Can register new user
[ ] Can login
[ ] Can browse products
[ ] Can filter by category
[ ] Can add to cart
[ ] Cart badge updates
[ ] Can update quantities
[ ] Can place order
[ ] Order appears in My Orders
[ ] Can update profile
[ ] Admin can login
[ ] Admin can add product
[ ] Admin can edit product
[ ] Admin can delete product
[ ] Admin can view all orders
[ ] Admin can update order status
```

## 🎨 Design Token Reference

```css
/* Colors */
Primary: #6A4C93 (Lavender)
Secondary: #D4AF37 (Gold)
Background: #FFFFF0 (Ivory)
Foreground: #2D2D2D (Dark Gray)
Accent: #F3E5F5 (Light Purple)

/* Fonts */
Heading: 'Playfair Display', serif
Body: 'Manrope', sans-serif
Accent: 'Rozha One', serif

/* Breakpoints */
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px

/* Shadows */
Dreamy: 0 10px 40px -10px rgba(106, 76, 147, 0.2)
Sharp: 4px 4px 0px 0px #D4AF37
```

## 📚 Documentation Files

1. **README.md** - Complete overview
2. **FIREBASE_SETUP.md** - Detailed setup guide
3. **SAMPLE_DATA.js** - Product examples
4. **PROJECT_SUMMARY.md** - Technical summary
5. **QUICK_REFERENCE.md** - This file

## 🎁 Bonus Tips

### Performance
- Images are from Unsplash (optimized)
- Firebase CDN is fast
- Tailwind CSS via CDN (no build needed)

### Security
- Never expose Firebase config (secured by rules)
- Use environment variables for production
- Enable App Check in Firebase Console

### SEO
- Add meta tags to each page
- Use semantic HTML
- Add alt tags to images

### Analytics
- Enable Google Analytics in Firebase
- Track conversions
- Monitor user behavior

## 🏆 Launch Checklist

```
[ ] Firebase project created
[ ] Firebase config updated
[ ] Security rules published
[ ] Sample products added
[ ] Admin account created
[ ] Test order placed
[ ] Mobile tested
[ ] Desktop tested
[ ] Documentation reviewed
[ ] Domain configured (optional)
[ ] SSL enabled
[ ] Backup strategy planned
[ ] Analytics enabled (optional)
```

## 💡 Pro Tips

1. **Backup:** Export Firestore data regularly
2. **Monitor:** Check Firebase usage dashboard
3. **Update:** Keep Firebase SDK versions current
4. **Test:** Try all features after deployment
5. **Mobile:** Test on real devices
6. **Performance:** Use Firebase Performance Monitoring

## 🎉 You're Ready!

Your Royal Catering System is complete and ready to launch. Follow these steps:

1. ✅ Configure Firebase (5 minutes)
2. ✅ Test all features (10 minutes)
3. ✅ Add sample products (5 minutes)
4. ✅ Deploy to hosting (5 minutes)
5. 🚀 Launch your catering business!

**Total setup time: ~25 minutes** ⏱️

---

**Need help?** Check FIREBASE_SETUP.md for detailed instructions!
