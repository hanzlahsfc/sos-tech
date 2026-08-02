const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('*', (req, res) => {
  if (req.path.endsWith('.html') || req.path === '/') {
    const file = req.path === '/' ? 'index.html' : req.path.replace('/', '');
    res.sendFile(path.join(__dirname, file));
  } else {
    res.sendFile(path.join(__dirname, req.path + '.html'), err => {
      if (err) res.sendFile(path.join(__dirname, '404.html'));
    });
  }
});

app.listen(PORT, () => console.log(`SOS Tech running on port ${PORT}`));
