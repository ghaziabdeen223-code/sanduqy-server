const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Sanduqy Server Shagal ✅');
});

app.post('/pay', (req, res) => {
  console.log('Daf3 jadeed:', req.body);
  res.json({ success: true, message: 'Tamam, وصل الدفع' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Shagal on ' + PORT));
