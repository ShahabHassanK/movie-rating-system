import React, { useState } from 'react';

function MovieCard({ movie, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        title: movie.title,
        rating: movie.rating,
        review: movie.review
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(movie._id, editForm);
        setIsEditing(false);
    };

    const renderStars = (rating) => {
        return '⭐'.repeat(rating);
    };

    if (isEditing) {
        return (
            <div className="movie-card">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Movie Title</label>
                        <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Rating</label>
                        <div className="rating-input">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={`star ${editForm.rating >= star ? 'active' : ''}`}
                                    onClick={() => setEditForm({ ...editForm, rating: star })}
                                >
                                    ⭐
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Review</label>
                        <textarea
                            value={editForm.review}
                            onChange={(e) => setEditForm({ ...editForm, review: e.target.value })}
                            required
                        />
                    </div>
                    <div className="movie-actions">
                        <button type="submit" className="btn-edit">Save</button>
                        <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="movie-card">
            <div className="movie-header">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-rating">{renderStars(movie.rating)}</div>
            </div>
            <p className="movie-review">{movie.review}</p>
            <div className="movie-actions">
                <button className="btn-edit" onClick={() => setIsEditing(true)}>
                    Edit
                </button>
                <button className="btn-delete" onClick={() => onDelete(movie._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default MovieCard;
