// connectDB.js
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();

const dbConnect = mongoose.connect(process.env.DB_URL)
    .then((con) => {
        console.log(`Db Connected Successfully`, con.connection.host);
    })
    .catch(() => {
        console.log(`Db Not Connected`);

    })

module.exports = dbConnect;