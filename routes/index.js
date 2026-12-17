var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Видеомонтаж' });
});

/* Страница монтажа */
router.get('/montage', function(req, res, next) {
  res.send("<h1>Страница Монтажа</h1>");
});

/* Страница цвета */
router.get('/color', function(req, res, next) {
  res.send("<h1>Страница Цветокоррекции</h1>");
});

/* Страница звука */
router.get('/sound', function(req, res, next) {
  res.send("<h1>Страница Звука</h1>");
});

module.exports = router;
