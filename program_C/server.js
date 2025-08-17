// Import express and path
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
// ------------------- Built-in Middleware -------------------
app.use(express.json()); // To parse JSON bodies
app.use('/public', express.static(path.join(__dirname, 'public'))); // Static files
// ------------------- Global Logging Middleware -------------------
app.use((req, res, next) => {
 console.log(`[LOG] ${req.method} request for ${req.url}`);
 next();
});
// ------------------- Route-Specific Middleware -------------------
const routeMiddleware = (req, res, next) => {
 console.log('Route-specific middleware triggered');
 next();
};
// ------------------- Routes -------------------
app.get('/', (req, res) => {
 res.send('Hello from the Home Page!');
});
app.get('/about', routeMiddleware, (req, res) => {
 res.send('Welcome to the About Page!');
});
app.get('/contact', (req, res) => {
 res.send('This is the Contact Page.');
});

// ------------------- Async Middleware with try-catch -------------------
const asyncMiddleware = async (req, res, next) => {
 try {
 if (req.query.error) {
 throw new Error('Something went wrong in async task');
 }
 // Simulate async delay
 await new Promise(resolve => setTimeout(resolve, 500));
 res.send('Async task completed successfully');
 } catch (err) {
 next(err);
 }
};
app.get('/async', asyncMiddleware);

// ------------------- Sample POST Route -------------------
app.post('/data', (req, res) => {
 const body = req.body;
 res.send(`Received data: ${JSON.stringify(body)}`);
});
// ------------------- Route that throws an error -------------------
app.get('/error', (req, res, next) => {
 const err = new Error('This is a test error');
 next(err);
});
// ------------------- Error-handling Middleware -------------------
app.use((err, req, res, next) => {
 console.error('[ERROR]', err.message);
 res.status(500).json({
 success: false,
 message: err.message,
 });
});
// ------------------- Start the Server -------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});