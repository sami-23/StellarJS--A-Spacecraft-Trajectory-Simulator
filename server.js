const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true, 
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB Connected');
}).catch(err => {
  console.error(err);
});

app.get('/', (req, res) => {
  res.send('Welcome to StellarJS API');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});