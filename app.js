require.config({ paths: { 'vs': 'https://unpkg.com/monaco-editor@0.45.0/min/vs' } });

require(['vs/editor/editor.main'], function() {
  const editor = monaco.editor.create(document.getElementById('editor-container'), {
    value: '// Write your code here\nconsole.log("Hello, World!");',
    language: 'javascript',
    theme: 'vs-dark'
  });

  document.getElementById('analyze-btn').addEventListener('click', () => {
    const code = editor.getValue();
    fetch('http://localhost:3000/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    })
    .then(res => res.json())
    .then(data => {
      document.getElementById('output').textContent = 'Analysis: ' + data.explanation;
    })
    .catch(err => {
      document.getElementById('output').textContent = 'Error: ' + err.message;
    });
  });

  document.getElementById('debug-btn').addEventListener('click', () => {
    const code = editor.getValue();
    fetch('http://localhost:3000/debug', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    })
    .then(res => res.json())
    .then(data => {
      const output = 'Errors: ' + data.errors.join(', ') + '\nSuggestions: ' + data.suggestions.join(', ');
      document.getElementById('output').textContent = output;
    })
    .catch(err => {
      document.getElementById('output').textContent = 'Error: ' + err.message;
    });
  });

  document.getElementById('generate-btn').addEventListener('click', () => {
    const level = document.getElementById('level-select').value;
    fetch('http://localhost:3000/generate-exercise', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level })
    })
    .then(res => res.json())
    .then(data => {
      document.getElementById('output').textContent = 'Exercise: ' + data.exercise;
    })
    .catch(err => {
      document.getElementById('output').textContent = 'Error: ' + err.message;
    });
  });

  document.getElementById('tutorial-btn').addEventListener('click', () => {
    const topic = document.getElementById('tutorial-select').value;
    fetch('http://localhost:3000/tutorial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    })
    .then(res => res.json())
    .then(data => {
      document.getElementById('output').textContent = 'Tutorial Steps:\n' + data.steps.join('\n');
    })
    .catch(err => {
      document.getElementById('output').textContent = 'Error: ' + err.message;
    });
  });
});
