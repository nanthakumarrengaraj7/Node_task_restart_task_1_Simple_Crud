// crudModel.js
const mongoose = require('mongoose');

const crudSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
})

const crudModel = mongoose.model('crud', crudSchema);

module.exports = crudModel;
