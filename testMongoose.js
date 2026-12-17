const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');
var Video = require('./models/video.js').Video
var video = new Video({
    title: "Основы монтажа",
    nick: "montage"
})
video.save();
