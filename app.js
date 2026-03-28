// app.js
const express = require('express');
const dbConnect = require('./connectDB');
const route = require('./routes/crudRoute');
const dotenv = require('dotenv').config();

const app = express();
app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`app listening on the port ${process.env.PORT}`);
});

// dbConnect();

app.use('/api', route);