import MediaCard from "./MediaCard";

function MediaLayout({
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
          <MediaCard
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

export default MediaLayout;
