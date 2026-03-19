const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Simple mock AI responses
const mockResponses = {
  'playwright': 'Playwright is a powerful browser automation framework. Here are 3 key points:\n• Cross-browser testing: Supports Chrome, Firefox, Safari, and Edge\n• Developer-friendly API: Simple and intuitive automation commands\n• Fast and reliable: Built for modern web applications with intelligent waits',
  'default': 'Playwright is an excellent choice for test automation. It provides powerful capabilities for web testing, debugging, and automation with a seamless developer experience.'
};

// API endpoint to handle chat messages
app.post('/api/chat', (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Simulate AI response based on keywords
  let aiResponse;
  if (message.toLowerCase().includes('playwright')) {
    aiResponse = mockResponses['playwright'];
  } else {
    aiResponse = mockResponses['default'];
  }

  res.json({ response: aiResponse });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`AI Chat App running on http://localhost:${PORT}`);
});
