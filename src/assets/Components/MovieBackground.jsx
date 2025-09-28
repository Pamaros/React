import BackdropPoster from "./BackdropPoster";
import RatingNumeric from "./RatingNumeric";

function MovieBackground({
  poster,
  backdrop,
  title,
  rating,
  year,
  duration,
  genreTags,
}) {
  return (
    <div className="backdrop">
      <img
      className="backdrop--image"
      src={`https://image.tmdb.org/t/p/original${backdrop}`}

      ></img>
    
      <div className="backdrop--picture-info-ctn flex-row">
        <BackdropPoster image={poster} />
        <div className="backdrop--info-ctn flex-column">
          <h1 className="backdrop--title">{title}</h1>
          <div className="backdrop--details-ctn flex-row">
            <RatingNumeric rating={rating} />
            <span className="backdrop--year">{year.slice(0, 4)}</span>
            <span className="backdrop--duration">{duration}</span>
          </div>
          <div className="backdrop--genres-ctn">
            {genreTags.map((genre) => {
              return <span className="backdrop--genre-tag">{genre.name}</span>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieBackground;
