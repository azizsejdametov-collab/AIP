var express = require('express');
var router = express.Router();
var Video = require('../models/video').Video;
var checkAuth = require("../middlewares/checkAuth.js");

/* GET videos listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с videos');
});

/* Страница видеоурока */
router.get("/:nick", checkAuth, async function(req, res, next) {
  var videos = await Video.find({nick: req.params.nick});
  console.log(videos)
  if (!videos.length) return next(new Error("Нет такого видеоурока на сайте"))
  var video = videos[0];
  res.render('video', {
    title: video.title,
    picture: video.avatar,
    desc: video.desc
  })
});

module.exports = router;
