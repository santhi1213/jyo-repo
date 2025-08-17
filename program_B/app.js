const express = require('express');
const app = express();
const port = 3000;
// Middleware to parse JSON bodies
app.use(express.json());
// In-memory data store
let users = [
 { id: 1, name: 'Jyothi', email: 'jyothi@example.com' },
 { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];
let nextId = 3;
app.get('/', (req, res) => {
    res.send('this is GET Mothod')
});
// POST: Create a new user
app.post('/users', (req, res) => {
 const { name, email } = req.body;
 if (!name || !email) {
 return res.status(400).json({ error: 'Name and email are required' });
 }
 const user = { id: nextId++, name, email };
 users.push(user);
 res.status(201).json(user);
});
// GET: Retrieve all users
app.get('/users', (req, res) => {
 res.json(users);
});
// GET: Retrieve a specific user by ID
app.get('/users/:id', (req, res) => {
 const user = users.find(u => u.id === parseInt(req.params.id));
 if (!user) {
     return res.status(404).json({ error: 'User not found' });
 }
 res.json(user);
});
// DELETE: Delete a user by ID
app.delete('/users/:id', (req, res) => {
 const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
 if (userIndex === -1) {
 return res.status(404).json({ error: 'User not found' });
 }
 users.splice(userIndex, 1);
 res.status(204).send();
});
// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});