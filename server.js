const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from the pages directory
app.use(express.static(path.join(__dirname, 'pages')));

// Redirect root to home.html if it exists
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'home.html'));
});

// Simple 404 handler for other routes
app.use((req, res) => {
	res.status(404).send('Not found');
});

app.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);
});

module.exports = app;
