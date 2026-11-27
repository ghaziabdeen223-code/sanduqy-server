const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('سيرفر صندوقي شغال ✅');
});

app.post('/pay', (req, res) => {
  console.log("وصل دفع جديد:", req.body);
  res.json({ success: true, message: "تم استلام طلب الدفع" });
});

app.post('/transfer-to-winner', (req, res) => {
  console.log("تحويل للفائز:", req.body);
  res.json({ success: true, message: "تم تحويل للفائز" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("شغال على " + PORT));
