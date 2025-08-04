const express = require('express');
const indexRoutes = require('./Routes/index.Routes'); // Assume your route file is here

const app = express();

app.use((req, res, next) => {
    console.log("this middleware between app and routes ");
    next(); // Call next() to pass control to the next middleware or route handler
})

app.use('/', indexRoutes); // Use the Router exported from index.Routes

module.exports = app;
