const express = require('express');
const Router = express.Router();


Router.use('/', (req, res, next) => {
  console.log("API route accessed");
  next(); // Call next() to pass control to the next middleware or route handler
});


Router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API!' });
});

module.exports = Router;
