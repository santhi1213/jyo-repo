// controllers/userController.js
// Home route
exports.home = (req, res) => {
 res.send('Welcome to Express Routing Example');
};
// Route parameters
exports.getUserById = (req, res) => {
 const userId = req.params.id;
 res.send(`User ID from route param: ${userId}`);
};
// Query parameters
exports.searchUser = (req, res) => {
 const { name, age } = req.query;
 res.send(`Query parameters received - Name: ${name}, Age: ${age}`);
};
// URL building
exports.buildUrl = (req, res) => {
 const userId = 123;
 const baseUrl = `${req.protocol}://${req.get('host')}`;
 const url = `${baseUrl}/users/${userId}?ref=homepage`;
 res.send(`Built URL: ${url}`);
};