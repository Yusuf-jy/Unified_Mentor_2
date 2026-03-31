// Sample Catering Packages Data
// Copy and paste these into Firestore manually or use Firebase Admin SDK

const sampleProducts = [
  {
    name: "Royal Wedding Package",
    description: "Exquisite multi-cuisine wedding feast with 25+ dishes including appetizers, main course, desserts, and beverages. Perfect for 500+ guests.",
    price: 850,
    category: "Wedding",
    imageURL: "https://images.unsplash.com/photo-1672477179695-7276b0602fa9?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Grand Wedding Thali",
    description: "Traditional Indian wedding thali with authentic North and South Indian dishes. Includes welcome drinks, appetizers, main course, and desserts.",
    price: 750,
    category: "Wedding",
    imageURL: "https://images.unsplash.com/photo-1680359873864-43e89bf248ac?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Premium Birthday Celebration",
    description: "Fun and delicious birthday party package with kid-friendly and adult options. Includes snacks, main course, birthday cake, and beverages.",
    price: 450,
    category: "Birthday",
    imageURL: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Kids Party Special",
    description: "Specially curated menu for children's birthday parties with pizzas, burgers, nuggets, fries, juices, and themed decorations.",
    price: 350,
    category: "Birthday",
    imageURL: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Corporate Executive Package",
    description: "Professional catering for corporate meetings and conferences. Includes continental breakfast, lunch buffet, snacks, and beverages.",
    price: 550,
    category: "Corporate",
    imageURL: "https://images.unsplash.com/photo-1555244162-803834f70033?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Business Lunch Combo",
    description: "Quick and efficient lunch solution for office teams. Includes starters, main course, rice/bread, and dessert.",
    price: 320,
    category: "Corporate",
    imageURL: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Diwali Festival Feast",
    description: "Traditional Diwali special menu with authentic Indian sweets, snacks, and festive dishes. Perfect for celebrations.",
    price: 650,
    category: "Festival",
    imageURL: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Holi Colors Celebration",
    description: "Vibrant Holi festival menu with colorful snacks, thandai, gujiya, and traditional North Indian delicacies.",
    price: 480,
    category: "Festival",
    imageURL: "https://images.unsplash.com/photo-1601050690597-df0568f70950?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  },
  {
    name: "Navratri Satvik Thali",
    description: "Pure vegetarian satvik menu following Navratri fasting guidelines. Includes vrat-friendly dishes prepared with rock salt and special ingredients.",
    price: 420,
    category: "Festival",
    imageURL: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&q=85",
    availability: true
  }
];

// Instructions to add these products:
// 1. Go to Firebase Console → Firestore Database
// 2. Create a collection named 'products'
// 3. For each product above, click 'Add document'
// 4. Use 'Auto-ID' for document ID
// 5. Add each field (name, description, price, etc.)
// 6. For createdAt, click 'Add field' → Field type: timestamp → Use current timestamp

// OR use this as admin and add through Admin Dashboard after logging in

console.log('Sample products data ready for Firebase import');
console.log(JSON.stringify(sampleProducts, null, 2));