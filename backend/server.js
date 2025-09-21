const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db'); 
const authRoute = require('./auth'); // import routes after express

const app = express(); // initialize app BEFORE using it

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoute);

// Test route
app.get('/', (req, res) => {
    res.send('✅ Backend is running and connected to MongoDB!');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
