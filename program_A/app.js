// app.js
const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoute');
const logger = require('./middleware/logger');

// Middleware
app.use(logger);
app.use(express.json()); // to parse JSON body

// Routes
app.use('/', userRoutes);

// Error handling middleware (optional)
app.use((req, res) => {
  res.status(404).send('Route not found');
});

// Start server
const PORT = 2000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
