const mongoose = require('mongoose');

const subtopicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  leetcodeLink: {
    type: String,
    default: ''
  },
  youtubeLink: {
    type: String,
    default: ''
  },
  articleLink: {
    type: String,
    default: ''
  },
  level: {
    type: String,
    enum: ['EASY', 'MEDIUM', 'HARD'],
    required: true
  }
}, { _id: true });

const topicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  subtopics: [subtopicSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Topic', topicSchema);

