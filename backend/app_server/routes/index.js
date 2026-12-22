var express = require('express');
var router = express.Router();
var mainController = require('../controller/main');

/* GET home page. */
router.get(ctrlMain.index);
router.get('/Location',ctrlMain.locationinfo);
router.get('/reviews',ctrlMain.reviews);
router.get('/about',ctrlMain.about);

module.exports = router;
return router;
