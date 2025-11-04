const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const compression = require('compression');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(compression());
app.use(cors());
app.use(express.json());

// Add request timeout middleware
app.use((req, res, next) => {
  req.setTimeout(3000, () => {
    res.status(408).json({ message: 'Request timeout' });
  });
  next();
});

// MongoDB connection with optimized settings
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/menu-app';

mongoose.connect(MONGODB_URI, {
  maxPoolSize: 5, // Reduced pool size
  serverSelectionTimeoutMS: 2000, // Faster timeout
  socketTimeoutMS: 20000, // Reduced socket timeout
  connectTimeoutMS: 5000, // Add connection timeout
  heartbeatFrequencyMS: 2000 // More frequent heartbeat
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/menu', require('./routes/menu'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Menu API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
