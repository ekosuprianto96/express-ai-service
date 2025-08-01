// auto loading env
require('@dotenvx/dotenvx').config()

// initials application
const express = require('express');
const app = express();

// use json response
app.use(express.json());
// use body parsing by form-url-encoded
app.use(express.urlencoded());


app.listen(process.env.EX_APP_PORT || 3000, () => {
    console.log(`Aplication ${process.env.EX_APP_NAME} running on ${process.env.EX_APP_URL} | version : ${process.env.EX_APP_VERSION}`);
});