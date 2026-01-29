import { useEffect, useState } from "react";
import { fetchMovies } from "../api";

function MovieList({ category = "popular" }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchMovies(category);
      setMovies(data);
    };

    getMovies();
  }, [category]);

  return (
    <div className="movie-list">
      {movies.length === 0 ? (
        <p>Loading...</p>
      ) : (
        movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MovieList;
