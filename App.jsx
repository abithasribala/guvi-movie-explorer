
import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const API_KEY = "757fd815";

  // Search Movies
  async function searchMovies() {
    if (!search.trim()) {
      setError("Please enter a movie name");
      return;
    }

    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setMovies([]);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "No movies found");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Get Movie Details
  async function getMovieDetails(id) {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error || "Movie details not found");
      }
    } catch {
      setError("Unable to load movie details");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>🎬 Movie Explorer</h1>
      <p>Discover your favorite movies</p>

      <div className="search">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies()}
          placeholder="Search movies..."
        />

        <button onClick={searchMovies}>Search</button>
      </div>

      {loading && <h3>Loading...</h3>}
      {error && <p className="error">{error}</p>}

      <div className="movies">
        {movies.map((movie) => (
          <div className="card" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/200x300"
              }
              alt={movie.Title}
            />

            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <button onClick={() => getMovieDetails(movie.imdbID)}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Movie Details Popup */}
      {selectedMovie && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
            >
              ✖
            </button>

            <h2>{selectedMovie.Title}</h2>

            <img
              src={
                selectedMovie.Poster !== "N/A"
                  ? selectedMovie.Poster
                  : "https://placehold.co/200x300"
              }
              alt={selectedMovie.Title}
            />

            <p><b>Year:</b> {selectedMovie.Year}</p>
            <p><b>Genre:</b> {selectedMovie.Genre}</p>
            <p><b>Director:</b> {selectedMovie.Director}</p>
            <p><b>Actors:</b> {selectedMovie.Actors}</p>
            <p><b>Language:</b> {selectedMovie.Language}</p>
            <p><b>IMDb Rating:</b> ⭐ {selectedMovie.imdbRating}</p>
            <p><b>Runtime:</b> {selectedMovie.Runtime}</p>
            <p><b>Plot:</b> {selectedMovie.Plot}</p>

            <button onClick={() => setSelectedMovie(null)}>
              Close Details
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
