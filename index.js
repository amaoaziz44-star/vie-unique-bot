const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Bot Vie Unique est en vie !');
});

app.post('/webhook', (req, res) => {
  console.log('Nouveau message recu');
  console.log(req.body);
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Bot Vie Unique tourne sur le port ' + PORT);
});
