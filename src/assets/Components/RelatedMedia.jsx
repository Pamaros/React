import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function RelatedMedia({ genres, isTv }) {
  const [relatedMedia, setRelatedMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  const movieOrTv = isTv ? "tv" : "movie";

  const genresIds = !isTv
    ? (genres || []).map((genre) => genre.id).join("%2C")
    : (genres || []).map((genre) => genre.id).join("AND");

  useEffect(() => {
    const fetchRelatedMedia = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          !isTv
            ? `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genresIds}&api_key=${API_KEY}`
            : `https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genresIds}&api_key=${API_KEY}`
        );
        const mediaList = await res.json();
        setRelatedMedia(mediaList.results || []);
      } catch (err) {
        console.error("Error fetching related media", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedMedia();
  }, [genres]);


  if (loading) return <h1>Loading...</h1>;

  if (relatedMedia.length === 0) return <p>No related media found.</p>;

  return (
    <div>
      <h2>More Like This</h2>
      <div className="horizontal-scroll">
        {relatedMedia.map((media) => (
          <Link key={media.id} to={`/${movieOrTv}/${media.id}`}>
            <img
              className="related-movies--poster"
              src={`https://image.tmdb.org/t/p/w500${media.poster_path}`}
              alt={media.title}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedMedia;
