const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');
const Video = mongoose.model('Video', { title: String });
const video = new Video({ title: 'Основы монтажа' });
video.save().then(() => console.log('Видео сохранено'));
