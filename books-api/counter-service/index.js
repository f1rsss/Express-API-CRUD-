const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_FILE = path.join(__dirname, 'data', 'counters.json');

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });

function loadCounters() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function saveCounters(counters) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(counters, null, 2));
}

app.post('/counter/:bookId/incr', (req, res) => {
  const { bookId } = req.params;
  const counters = loadCounters();
  counters[bookId] = (counters[bookId] || 0) + 1;
  saveCounters(counters);
  res.json({ bookId, count: counters[bookId] });
});

app.get('/counter/:bookId', (req, res) => {
  const { bookId } = req.params;
  const counters = loadCounters();
  res.json({ bookId, count: counters[bookId] || 0 });
});

app.listen(PORT, () => {
  console.log(`Counter service running on port ${PORT}`);
});