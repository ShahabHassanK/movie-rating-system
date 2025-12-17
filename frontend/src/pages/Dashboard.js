import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import MovieCard from '../components/MovieCard';

function Dashboard() {
    const [movies, setMovies] = useState([]);
    const [newMovie, setNewMovie] = useState({
        title: '',
        rating: 5,
        review: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            const response = await api.get('/api/movies');
            setMovies(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching movies:', err);
            setLoading(false);
        }
    };

    const handleAddMovie = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/api/movies', newMovie);
            setMovies([response.data, ...movies]);
            setNewMovie({ title: '', rating: 5, review: '' });
        } catch (err) {
            console.error('Error adding movie:', err);
            alert('Failed to add movie');
        }
    };

    const handleUpdateMovie = async (id, updatedData) => {
        try {
            const response = await api.put(`/api/movies/${id}`, updatedData);
            setMovies(movies.map(movie => movie._id === id ? response.data : movie));
        } catch (err) {
            console.error('Error updating movie:', err);
            alert('Failed to update movie');
        }
    };

    const handleDeleteMovie = async (id) => {
        if (window.confirm('Are you sure you want to delete this movie?')) {
            try {
                await api.delete(`/api/movies/${id}`);
                setMovies(movies.filter(movie => movie._id !== id));
            } catch (err) {
                console.error('Error deleting movie:', err);
                alert('Failed to delete movie');
            }
        }
    };

    if (loading) {
        return <div className="container">Loading...</div>;
    }

    return (
        <div className="container">
            <div className="add-movie-section">
                <h2>Add New Movie</h2>
                <form onSubmit={handleAddMovie}>
                    <div className="form-group">
                        <label>Movie Title</label>
                        <input
                            type="text"
                            value={newMovie.title}
                            onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                            placeholder="Enter movie title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Rating</label>
                        <div className="rating-input">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={`star ${newMovie.rating >= star ? 'active' : ''}`}
                                    onClick={() => setNewMovie({ ...newMovie, rating: star })}
                                >
                                    ⭐
                                </span>
                            ))}
                        </div>
                        <div style={{ marginTop: '0.5rem', color: '#667eea', fontWeight: '600' }}>
                            {newMovie.rating} out of 5 stars
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Review</label>
                        <textarea
                            value={newMovie.review}
                            onChange={(e) => setNewMovie({ ...newMovie, review: e.target.value })}
                            placeholder="Write your detailed review"
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary">Add Movie</button>
                </form>
            </div>

            <h2 style={{ color: 'white', marginBottom: '1rem' }}>My Movie Ratings</h2>

            {movies.length === 0 ? (
                <div className="no-movies">
                    No movies added yet. Add your first movie review above!
                </div>
            ) : (
                <div className="movies-grid">
                    {movies.map(movie => (
                        <MovieCard
                            key={movie._id}
                            movie={movie}
                            onUpdate={handleUpdateMovie}
                            onDelete={handleDeleteMovie}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;
