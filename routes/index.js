var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Видеомонтаж' });
});

/* Страница монтажа */
router.get('/montage', function(req, res, next) {
  res.render('video', {
    title: 'Основы монтажа',
    picture: '/images/montage.png',
    desc: 'Монтаж — это сборка фильма из отдельных планов. От ритма, стыков и пауз зависит, как зритель почувствует историю.'
  });
});

/* Страница цвета */
router.get('/color', function(req, res, next) {
  res.render('video', {
    title: 'Цветокоррекция',
    picture: '/images/color.png',
    desc: 'Цветокоррекция задаёт настроение кадра: баланс белого, контраст, насыщенность и цветовой стиль.'
  });
});

/* Страница звука */
router.get('/sound', function(req, res, next) {
  res.render('video', {
    title: 'Звуковой дизайн',
    picture: '/images/sound.png',
    desc: 'Звук — половина кино: чистый диалог, шумовая среда, музыка и точные звуковые акценты.'
  });
});

module.exports = router;
