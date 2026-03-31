# 🍽️ Royal Catering - Premium Indian Traditional Catering System

A modern, mobile-first Catering Reservation & Ordering System built with vanilla HTML, Tailwind CSS, JavaScript, and Firebase backend. Inspired by premium catering platforms with a focus on Indian traditional catering culture.

![Royal Catering](https://images.unsplash.com/photo-1690107751548-da27acf0b37b?w=800)

## ✨ Features

### 🎭 For Customers
- **Browse Catering Packages** - Explore authentic Indian catering options across multiple categories
- **Smart Filtering** - Filter packages by Wedding, Birthday, Corporate, and Festival categories
- **Shopping Cart** - Add, remove, and manage quantities with real-time total calculation
- **Order Management** - Place orders with event details (date, location, guest count)
- **Order Tracking** - View order history and real-time status updates
- **Profile Management** - Update personal information, phone, and address
- **Secure Authentication** - Email/password-based registration and login

### 👨‍💼 For Admins
- **Product Management** - Full CRUD operations for catering packages
- **Order Management** - View all orders and update status (Pending → Confirmed → Completed)
- **Inventory Control** - Toggle product availability
- **Dashboard Analytics** - Monitor orders and product performance
- **System Logs** - Complete action logging for audit trails

### 🎨 Design Features
- **Indian Traditional Aesthetic** - Lavender (#6A4C93) and Gold (#D4AF37) color scheme
- **Mobile-First** - Fully responsive design optimized for all devices
- **Smooth Animations** - Fade-in effects, hover transitions, and micro-interactions
- **Glassmorphism** - Modern glass effects with backdrop blur
- **Professional Typography** - Playfair Display (headings) + Manrope (body)
- **Accessibility** - WCAG compliant with proper contrast and focus states

## 🏗️ Technology Stack

- **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript (ES6+)
- **Backend:** Firebase (Authentication, Firestore Database)
- **Fonts:** Google Fonts (Playfair Display, Manrope)
- **Icons:** Font Awesome 6.4.0
- **Animations:** CSS transitions & Tailwind utilities

## 📁 Project Structure

```
catering-system/
├── index.html              # Landing page with hero, services, packages
├── css/
│   └── style.css          # Custom styles and animations
├── js/
│   ├── firebase-config.js # Firebase configuration
│   ├── auth.js            # Authentication logic
│   └── logger.js          # Logging system
├── pages/
│   ├── login.html         # User login
│   ├── register.html      # User registration
│   ├── products.html      # Browse catering packages
│   ├── cart.html          # Shopping cart
│   ├── orders.html        # Order history
│   ├── profile.html       # User profile
│   └── admin.html         # Admin dashboard
├── FIREBASE_SETUP.md      # Complete Firebase setup guide
├── SAMPLE_DATA.js         # Sample catering packages
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- A Google account
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection

### Installation

1. **Clone or Download** this project
   ```bash
   cd catering-system
   ```

2. **Set up Firebase** (detailed instructions in `FIREBASE_SETUP.md`)
   - Create Firebase project
   - Enable Authentication (Email/Password)
   - Create Firestore Database
   - Configure Security Rules
   - Get Firebase configuration

3. **Update Firebase Config**
   - Open `js/firebase-config.js`
   - Replace placeholder values with your Firebase config:
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT_ID.appspot.com",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

4. **Open in Browser**
   ```bash
   # Simply open index.html in your browser
   # Or use a local server (recommended):
   python -m http.server 8000
   # Then visit: http://localhost:8000
   ```

5. **Create Admin Account**
   - Register with email: `jhakariayusuf04@gmail.com` (automatically gets admin role)
   - Or modify admin email in `pages/register.html`

6. **Add Sample Products**
   - Login as admin
   - Go to Admin Dashboard
   - Add products using the form
   - Or use sample data from `SAMPLE_DATA.js`

## 👤 User Roles

### Regular User
- Browse and filter catering packages
- Add items to cart
- Place orders with event details
- View order history and status
- Manage profile information

### Admin (jhakariayusuf04@gmail.com)
- All user features
- Add, edit, delete catering packages
- View all customer orders
- Update order status
- Access system logs

## 🗃️ Database Structure

### Collections

#### users
```javascript
{
  uid: "string",
  name: "string",
  email: "string",
  phone: "string",
  role: "user" | "admin",
  address: "string",
  createdAt: timestamp
}
```

#### products
```javascript
{
  name: "string",
  description: "string",
  price: number,
  category: "Wedding" | "Birthday" | "Corporate" | "Festival",
  imageURL: "string",
  availability: boolean,
  createdAt: timestamp
}
```

#### cart
```javascript
{
  userId: "string",
  items: [
    {
      productId: "string",
      name: "string",
      price: number,
      imageURL: "string",
      quantity: number
    }
  ],
  total: number,
  updatedAt: timestamp
}
```

#### orders
```javascript
{
  userId: "string",
  items: array,
  totalAmount: number,
  status: "Pending" | "Confirmed" | "Completed",
  eventDate: "string",
  location: "string",
  numberOfGuests: number,
  createdAt: timestamp
}
```

#### logs
```javascript
{
  action: "string",
  userId: "string",
  role: "string",
  timestamp: timestamp,
  details: object
}
```

## 🔐 Security Features

- **Firebase Authentication** - Secure email/password authentication
- **Firestore Security Rules** - Role-based access control
- **Data Validation** - Client-side and server-side validation
- **Audit Logging** - All actions logged to Firestore
- **Admin Protection** - Admin routes protected with role checks

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🎨 Color Palette

```css
Primary (Lavender):     #6A4C93
Secondary (Gold):       #D4AF37
Background (Ivory):     #FFFFF0
Foreground (Dark):      #2D2D2D
Accent (Light Purple):  #F3E5F5
```

## 📋 Logged Actions

The system logs the following actions:
- User registration
- User login/logout
- Add to cart
- Remove from cart
- Update cart quantity
- Place order
- Profile update
- Product create/update/delete (admin)
- Order status update (admin)

## 🌐 Deployment

### Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy --only hosting
```

### Other Options
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

## 🔧 Customization

### Change Admin Email
Edit `pages/register.html`:
```javascript
const ADMIN_EMAIL = 'your-admin@email.com';
```

### Change Color Theme
Update in all HTML files (tailwind.config):
```javascript
colors: {
    primary: '#YOUR_COLOR',
    secondary: '#YOUR_COLOR'
}
```

### Add New Category
1. Update category filter in `products.html`
2. Add option in admin form (`admin.html`)
3. Update sample data if needed

## 🐛 Troubleshooting

### Firebase Config Error
- Ensure you've replaced all placeholder values in `firebase-config.js`
- Check Firebase Console for correct credentials

### Products Not Loading
- Verify Firestore Database is created
- Check security rules are published
- Add products through admin panel

### Admin Access Denied
- Ensure you registered with exact admin email
- Check user document in Firestore has `role: "admin"`

### Cart Not Updating
- Check browser console for errors
- Verify user is authenticated
- Check Firestore security rules

## 📚 Documentation

- [Firebase Setup Guide](FIREBASE_SETUP.md) - Complete Firebase configuration
- [Sample Data](SAMPLE_DATA.js) - Pre-made catering packages
- [Firebase Docs](https://firebase.google.com/docs)

## 🎯 Future Enhancements

- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email notifications for orders
- [ ] SMS notifications
- [ ] Real-time order tracking
- [ ] Customer reviews and ratings
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] PWA support for offline access
- [ ] Image upload for products
- [ ] Discount codes and promotions

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📞 Support

For issues and questions:
- Check [FIREBASE_SETUP.md](FIREBASE_SETUP.md) for setup help
- Review troubleshooting section above
- Check Firebase Console for errors
- Verify all configuration steps

## 🙏 Acknowledgments

- Design inspired by premium catering platforms
- Images from Unsplash
- Icons from Font Awesome
- Fonts from Google Fonts
- Backend powered by Firebase

---

**Built with ❤️ for Indian Traditional Catering**

*Atithi Devo Bhava* - Guest is God
