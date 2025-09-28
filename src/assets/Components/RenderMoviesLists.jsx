import { useEffect, useState } from "react";
import MoviesLayout from "./MoviesLayout";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function RenderMoviesLists({
  apiLink,
  isTv,
  isHorizontalScroll,
  idPath,
  posterPath,
  titlePath,
  yearPath,
  ratingPath,
}) {
  const [moviesList, setMoviesList] = useState([]);

  //const tvOrMovie = isMovie ? "movie" : "tv";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(`${apiLink}?api_key=${API_KEY}`);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setMoviesList(data.results || []);
        console.log(`Fetched ${apiLink} :`, data.results);
      } catch (err) {
        console.error(`Failed to fetch ${apiLink} :`, err);
      }
    };

    fetchMovies();
  }, []);

  return (
    <MoviesLayout
      moviesList={moviesList}
      isTv={isTv}
      idField={idPath}
      posterField={posterPath}
      titleField={titlePath}
      yearField={yearPath}
      ratingField={ratingPath}
      isHorizontalScroll={isHorizontalScroll}
    ></MoviesLayout>
  );
}

export default RenderMoviesLists;
