const express = require('express');
const router = express.Router();

const Url = require('../models/Url');
const { nanoid } = require('nanoid');

// Create Short URL

router.post('/shorten', async (req, res) => {
  try {
    const { url } = req.body;

    const shortCode = nanoid(6);

    const newUrl = await Url.create({
      originalUrl: url,
      shortCode,
    });

    res.json({
      shortUrl: `${process.env.BASE_URL}/${newUrl.shortCode}`,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

router.get('/all', async (req, res) => {
  try {
    const urls = await Url.find();

    res.json(urls);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Redirect + Click Counter

router.get('/:code', async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.code,
    });

    if (!url) {
      return res.status(404).json({
        message: 'URL Not Found',
      });
    }

    // Increase click count
    url.clicks++;

    // Save updated count
    await url.save();

    // Redirect to original URL
    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
