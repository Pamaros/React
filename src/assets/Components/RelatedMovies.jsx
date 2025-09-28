import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function RelatedMovies({ genres }) {
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const genresIds = (genres || []).map((genre) => genre.id).join("%2C");

    const fetchRelatedMovies = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genresIds}&api_key=${API_KEY}`
        );
        const moviesList = await res.json();
        setRelatedMovies(moviesList.results || []);
      } catch (err) {
        console.error("Error fetching related movies", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedMovies();
  }, [genres]);

  useEffect(() => {
    console.log("related movies", relatedMovies);
  }, [relatedMovies]);

  if (loading) return <h1>Loading...</h1>;

  if (relatedMovies.length === 0) return <p>No related movies found.</p>;

  return (
    <div>
      <h2>More Like This</h2>
      <div className="horizontal-scroll">
        {relatedMovies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`}>
            <img
              className="related-movies--poster"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedMovies;
