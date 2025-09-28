import RenderMoviesLists from "../Components/RenderMoviesLists";

function TvsPage() {
  return (
    <>
      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/tv/popular"
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/tv/top_rated"
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/tv/airing_today"
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />
    </>
  );
}

export default TvsPage;
