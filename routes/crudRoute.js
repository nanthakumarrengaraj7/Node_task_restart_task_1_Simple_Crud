// crudRoute.js
const express = require('express');
const { create, fetch, update, deleteUser } = require('../controllers/crudController');
const route = express.Router();

route.post('/create', create);
route.get('/fetch', fetch);
route.put('/update/:id', update);
route.delete('/delete/:id', deleteUser);

module.exports = route;