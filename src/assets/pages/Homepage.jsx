import RenderMediaLists from "../Components/RenderMediaLists";

function Homepage() {
  return (
    <>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/popular"
        isTv={false}
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/now_playing"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/movie/top_rated"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/tv/airing_today"
        isTv={true}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />
    </>
  );
}

export default Homepage;
