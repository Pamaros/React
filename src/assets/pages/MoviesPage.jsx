import RenderMoviesLists from "../Components/RenderMoviesLists";

function TvsPage() {
  return (
    <>
      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/popular"
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/now_playing"
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/top_rated"
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/upcoming"
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />
    </>
  );
}

export default TvsPage;
