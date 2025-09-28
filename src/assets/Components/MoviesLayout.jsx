import MovieCard from "./MovieCard";

function MoviesLayout({
  moviesList,
  isTv,
  idField,
  posterField,
  titleField,
  yearField,
  ratingField,
  isHorizontalScroll,
  
}) {
  return (
    <div className={isHorizontalScroll ? "horizontal-scroll" : "grid"}>
      {moviesList.map((movie) => {
        return (
          <MovieCard
            id={movie[idField]}
            isTv={isTv}
            poster={movie[posterField]}
            title={movie[titleField]}
            year={movie[yearField]}
            rating={movie[ratingField]}
           
          />
        );
      })}
    </div>
  );
}

export default MoviesLayout;
