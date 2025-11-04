const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
require('dotenv').config();

const sampleMenuItems = [
  {
    name: "Classic Pancakes",
    description: "Fluffy pancakes served with maple syrup and butter",
    type: "breakfast",
    price: 9.99,
    dateAdded: new Date('2024-01-15'),
    photoUrl: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop",
    photoAlt: "Stack of fluffy pancakes with butter and maple syrup"
  },
  {
    name: "Avocado Toast",
    description: "Toasted sourdough bread topped with fresh avocado, cherry tomatoes, and feta cheese",
    type: "breakfast",
    price: 12.99,
    dateAdded: new Date('2024-02-01'),
    photoUrl: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
    photoAlt: "Avocado toast with tomatoes and feta"
  },
  {
    name: "Eggs Benedict",
    description: "Poached eggs on English muffins with ham and hollandaise sauce",
    type: "breakfast",
    price: 14.99,
    dateAdded: new Date('2024-01-30'),
    photoUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop",
    photoAlt: "Eggs Benedict with hollandaise sauce"
  },
  {
    name: "Green Smoothie Bowl",
    description: "Healthy smoothie bowl with spinach, banana, and granola toppings",
    type: "breakfast",
    price: 11.99,
    dateAdded: new Date('2024-03-01'),
    photoUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop",
    photoAlt: "Green smoothie bowl with granola and fruit"
  },
  {
    name: "Caesar Salad",
    description: "Fresh romaine lettuce with Caesar dressing, parmesan cheese, and croutons",
    type: "lunch",
    price: 13.99,
    dateAdded: new Date('2024-01-20'),
    photoUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    photoAlt: "Caesar salad with parmesan and croutons"
  },
  {
    name: "Grilled Chicken Sandwich",
    description: "Grilled chicken breast with lettuce, tomato, and mayo on a brioche bun",
    type: "lunch",
    price: 15.99,
    dateAdded: new Date('2024-01-10'),
    photoUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop",
    photoAlt: "Grilled chicken sandwich on brioche bun"
  },
  {
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, mozzarella, and fresh basil",
    type: "lunch",
    price: 16.99,
    dateAdded: new Date('2024-02-05'),
    photoUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    photoAlt: "Margherita pizza with fresh basil"
  },
  {
    name: "Beef Steak",
    description: "8oz grilled sirloin steak with roasted vegetables and mashed potatoes",
    type: "dinner",
    price: 28.99,
    dateAdded: new Date('2024-01-25'),
    photoUrl: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop",
    photoAlt: "Grilled beef steak with vegetables"
  },
  {
    name: "Salmon Fillet",
    description: "Pan-seared salmon with lemon butter sauce and steamed broccoli",
    type: "dinner",
    price: 24.99,
    dateAdded: new Date('2024-02-10'),
    photoUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    photoAlt: "Pan-seared salmon with lemon butter sauce"
  },
  {
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center, served with vanilla ice cream",
    type: "dinner",
    price: 9.99,
    dateAdded: new Date('2024-02-15'),
    photoUrl: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
    photoAlt: "Chocolate lava cake with vanilla ice cream"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/menu-app');
    console.log('Connected to MongoDB');

    await MenuItem.deleteMany({});
    console.log('Cleared existing menu items');

    await MenuItem.insertMany(sampleMenuItems);
    console.log(`Inserted ${sampleMenuItems.length} menu items with photos`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
