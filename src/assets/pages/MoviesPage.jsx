import RenderMediaLists from "../Components/RenderMediaLists";

function MoviesPage() {
  return (
    <>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/popular"
        isTv={false}
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />
      <h2>Now Playing</h2>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/now_playing"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />
      <h2>Top Rated</h2>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/top_rated"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="title"
        yearPath="release_date"
        ratingPath="vote_average"
      />
      <h2>Upcoming</h2>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/upcoming"
        isTv={false}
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

export default MoviesPage;
