import { useEffect, useState } from "react";

function ApiTest() {
  const [movies, setMovies] = useState([]);

  //console.log("TMDb Token:", process.env.VITE_TMDB_ACCESS_TOKEN);

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const res = await fetch(
          "https://api.themoviedb.org/3/movie/popular?api_key=e185a39fe6bd3515ccc0e0e53712ac84",
          {
            method: "GET",
            headers: {
              accept: "application/json",
              //Authorization: `Bearer e185a39fe6bd3515ccc0e0e53712ac84`,
            },
          }
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setMovies(data.results || []);
        console.log("Fetched movies:", data.results);
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      }
    };

    fetchPopularMovies();
  }, []);

  return (
    <div>
      <h2>popular movies</h2>
      {movies.map((movie) => {
        return (
          <>
            <p>{movie.original_title}</p>
            <p>{movie.release_date.slice(0,4)}</p>
          </>          
        )
      }
    )}
    </div>
  );
}

export default ApiTest;
