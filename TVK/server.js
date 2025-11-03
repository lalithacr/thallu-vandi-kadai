const express = require('express');
const path = require('path');
const app = express();

// Serve all static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Default route to your main page (index.html or menu.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html')); // or 'menu.html'
});

// Start the server on port 8080
app.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080');
});