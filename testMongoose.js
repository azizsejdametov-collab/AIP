const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');
var schema = mongoose.Schema({ title: String })
schema.methods.describe = function(){
  console.log(this.title + ' — видеоурок по видеомонтажу')
}
const Video = mongoose.model('Video', schema);
const video = new Video({ title: 'Основы монтажа' });
video.save().then(() => video.describe());
