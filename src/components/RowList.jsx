import React, { useEffect, useState } from "react";
import axios from "axios";
import "./RowList.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w300";

function RowList({ fetchUrl }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(fetchUrl);
      setMovies(response.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="rowlist">
      {movies.map((movie) => (
        <img
          key={movie.id}
          className="rowlist-poster"
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          alt={movie.title}
        />
      ))}
    </div>
  );
}

export default RowList;
