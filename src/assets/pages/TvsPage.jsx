import RenderMediaLists from "../Components/RenderMediaLists";

function TvsPage() {
  return (
    <>
      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/tv/popular"
        isTv={true}
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />

      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/tv/top_rated"
        isTv={true}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="name"
        yearPath="first_air_date"
        ratingPath="vote_average"
      />

      <RenderMediaLists
        apiLink="https://api.themoviedb.org/3/tv/airing_today"
        isTv={true}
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
