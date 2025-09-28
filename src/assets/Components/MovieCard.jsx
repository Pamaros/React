import { Link } from "react-router";
import RatingStars from "./RatingStars";

function MovieCard({ id, isTv, poster, title, year, rating }) {
  //const movieOrTv = isMovie? "movie" : "tv"

  const movieOrTv = isTv? "tv" : "movie";

  return (
    <Link to={`/${movieOrTv}/${id}`}>
      <div className="movie-card flex-column flex-column--center">
        <img
          className="movie-card--poster "
          src={`https://image.tmdb.org/t/p/w500${poster}`}
          alt=""
        />
        <span className="movie-card--title">{title}</span>

        {year && <span className="movie-card--year">{year.slice(0, 4)}</span>}

        {rating && <RatingStars rating={rating} />}
      </div>
    </Link>
  );
}

export default MovieCard;

// src={`https://image.tmdb.org/${movieOrTv}/p/w500${poster}`}
