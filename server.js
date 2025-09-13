const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoint to analyze code and provide explanation
app.post('/analyze', (req, res) => {
  const { code } = req.body;
  // Mock explanation logic
  const explanation = `This code has ${code.split('\n').length} lines. It is a sample explanation.`;
  res.json({ explanation });
});

// Endpoint to debug code and provide error detection and suggestions
app.post('/debug', (req, res) => {
  const { code } = req.body;
  // Simple error detection for JS code using eval in try-catch (not secure for production)
  try {
    new Function(code);
    res.json({ errors: [], suggestions: ['No syntax errors detected.'] });
  } catch (err) {
    res.json({ errors: [err.message], suggestions: ['Check syntax near the error.'] });
  }
});

// Endpoint to generate programming exercise based on difficulty level
app.post('/generate-exercise', (req, res) => {
  const { level } = req.body;
  // Mock exercise generation
  let exercise = '';
  if (level === 'easy') {
    exercise = 'Write a function to add two numbers.';
  } else if (level === 'medium') {
    exercise = 'Write a function to check if a string is a palindrome.';
  } else if (level === 'hard') {
    exercise = 'Write a function to perform merge sort on an array.';
  } else {
    exercise = 'Please specify a valid difficulty level: easy, medium, or hard.';
  }
  res.json({ exercise });
});

// Endpoint to provide interactive tutorial steps
app.post('/tutorial', (req, res) => {
  const { topic } = req.body;
  // Mock tutorial steps
  const tutorials = {
    'variables': [
      'Step 1: Understand what variables are.',
      'Step 2: Learn how to declare variables in JavaScript.',
      'Step 3: Practice using variables in simple programs.'
    ],
    'functions': [
      'Step 1: Understand what functions are.',
      'Step 2: Learn how to declare and call functions.',
      'Step 3: Practice writing functions with parameters and return values.'
    ]
  };
  const steps = tutorials[topic] || ['Topic not found. Please choose variables or functions.'];
  res.json({ steps });
});

app.listen(port, () => {
  console.log(`AI Code Assistant server running at http://localhost:${port}`);
});
