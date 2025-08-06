const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Contact form handler
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  const log = `\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n----------------------\n`;
  fs.appendFileSync('messages.txt', log, 'utf8');
  res.send('<h2>Thanks! Your message was received.</h2>');
});

// Home page route only — avoid wildcard '*'
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// If needed: add more specific routes manually
// app.get('/resume', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'janu.pdf'));
// });

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
