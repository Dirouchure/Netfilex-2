import axios from "axios";

const API_KEY = "YOUR_API_KEY"; // put your TMDB key here
const BASE_URL = "https://api.themoviedb.org/3";

export const requests = {
  fetchTrending: `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
  fetchAction: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedy: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
};

