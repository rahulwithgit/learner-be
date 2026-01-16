const express = require('express');
const Progress = require('../models/Progress');
const Topic = require('../models/Topic');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all progress for a user
router.get('/', auth, async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user._id });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update progress for a subtopic
router.post('/update', auth, async (req, res) => {
  try {
    const { topicId, subtopicId, completed } = req.body;

    const progress = await Progress.findOneAndUpdate(
      { userId: req.user._id, topicId, subtopicId },
      { completed },
      { new: true, upsert: true }
    );

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get progress statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const allProgress = await Progress.find({ userId: req.user._id });
    const allTopics = await Topic.find();

    let easyTotal = 0, easyCompleted = 0;
    let mediumTotal = 0, mediumCompleted = 0;
    let hardTotal = 0, hardCompleted = 0;

    allTopics.forEach(topic => {
      topic.subtopics.forEach(subtopic => {
        const level = subtopic.level;
        const progress = allProgress.find(
          p => p.topicId.toString() === topic._id.toString() && 
               p.subtopicId === subtopic._id.toString()
        );

        if (level === 'EASY') {
          easyTotal++;
          if (progress && progress.completed) easyCompleted++;
        } else if (level === 'MEDIUM') {
          mediumTotal++;
          if (progress && progress.completed) mediumCompleted++;
        } else if (level === 'HARD') {
          hardTotal++;
          if (progress && progress.completed) hardCompleted++;
        }
      });
    });

    const easyPercentage = easyTotal > 0 ? Math.round((easyCompleted / easyTotal) * 100) : 0;
    const mediumPercentage = mediumTotal > 0 ? Math.round((mediumCompleted / mediumTotal) * 100) : 0;
    const hardPercentage = hardTotal > 0 ? Math.round((hardCompleted / hardTotal) * 100) : 0;

    res.json({
      easy: easyPercentage,
      medium: mediumPercentage,
      hard: hardPercentage
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

