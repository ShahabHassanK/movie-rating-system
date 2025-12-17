const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Movie = require('../models/Movie');

// @route   GET /api/movies
// @desc    Get all movies for logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const movies = await Movie.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(movies);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/movies
// @desc    Add a new movie
// @access  Private
router.post('/', [
    auth,
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('review').trim().notEmpty().withMessage('Review is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, rating, review } = req.body;

    try {
        const newMovie = new Movie({
            title,
            rating,
            review,
            userId: req.user.id,
            username: req.user.username
        });

        const movie = await newMovie.save();
        res.json(movie);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT /api/movies/:id
// @desc    Update a movie
// @access  Private
router.put('/:id', [
    auth,
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('review').optional().trim().notEmpty().withMessage('Review cannot be empty')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        let movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        // Make sure user owns the movie
        if (movie.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const { title, rating, review } = req.body;
        const updateFields = {};
        if (title) updateFields.title = title;
        if (rating) updateFields.rating = rating;
        if (review) updateFields.review = review;
        updateFields.updatedAt = Date.now();

        movie = await Movie.findByIdAndUpdate(
            req.params.id,
            { $set: updateFields },
            { new: true }
        );

        res.json(movie);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Movie not found' });
        }
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE /api/movies/:id
// @desc    Delete a movie
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        // Make sure user owns the movie
        if (movie.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await Movie.findByIdAndDelete(req.params.id);

        res.json({ message: 'Movie removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Movie not found' });
        }
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
