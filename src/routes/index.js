const express = require('express');
const router = express.Router();

const carRoutes = require('./carROUTES.JS');

router.use('/cars', carRoutes);

module.exports = router;