import RenderMoviesLists from "../Components/RenderMoviesLists";
import useDarkMode from "../Components/useDarkMode";

function Homepage() {
  //const [popularMovies, setPopularMovies] = useState([]);
  // const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  // const [topRatedMovies, setTopRatedMovies] = useState([]);
  // const [airingTodayMovies, setAiringTodayMovies] = useState([]);

  //console.log("TMDb Token:", process.env.VITE_TMDB_ACCESS_TOKEN);
  ///quando faço o fetch de vários links posso tentar usar o promise all, como fez a Joana. mas como eu fiz não está errado

  ////////este abaixo

  // function usehMoviesAndTv(isMovie, collectionName) {
  //   const [moviesAndTvList, setMoviesAndTvList] = useState([]);

  //   const movieOrTv = isMovie ? "movie" : "tv";

  //   useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const res = await fetch(
  //           `https://api.themoviedb.org/3/${movieOrTv}/${collectionName}?api_key=e185a39fe6bd3515ccc0e0e53712ac84`
  //         );
  //         // if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  //         const data = await res.json();
  //         setMoviesAndTvList(data.results || []);
  //         console.log(`Fetched ${collectionName}:`, data.results);
  //       } catch (err) {
  //         console.error(`Failed to fetch ${collectionName}:`, err);
  //       }
  //     };

  //     fetchData();
  //   }, [movieOrTv, collectionName]);

  //   return { [collectionName]: moviesAndTvList };
  // }

  // usehMoviesAndTv(false, "airing_today");

  ///////////////////////////////////

  // useEffect(() => {
  //   const fetchNowPlayingMovies = async () => {
  //     try {
  //       const res = await fetch(
  //         "https://api.themoviedb.org/3/movie/now_playing?api_key=e185a39fe6bd3515ccc0e0e53712ac84"
  //       );

  //       if (!res.ok) {
  //         throw new Error(`HTTP error! status: ${res.status}`);
  //       }

  //       const data = await res.json();
  //       setNowPlayingMovies(data.results || []);
  //       console.log("Fetched now playing movies:", data.results);
  //     } catch (err) {
  //       console.error("Failed to fetch now playing movies:", err);
  //     }
  //   };

  //   fetchNowPlayingMovies();
  // }, []);

  // useEffect(() => {
  //   const fetchTopRatedMovies = async () => {
  //     try {
  //       const res = await fetch(
  //         "https://api.themoviedb.org/3/movie/top_rated?api_key=e185a39fe6bd3515ccc0e0e53712ac84"
  //       );

  //       if (!res.ok) {
  //         throw new Error(`HTTP error! status: ${res.status}`);
  //       }

  //       const data = await res.json();
  //       setTopRatedMovies(data.results || []);
  //       console.log("Fetched top rated movies:", data.results);
  //     } catch (err) {
  //       console.error("Failed to fetch top rated movies:", err);
  //     }
  //   };

  //   fetchTopRatedMovies();
  // }, []);

  // useEffect(() => {
  //   const fetchAiringTodayMovies = async () => {
  //     try {
  //       const res = await fetch(
  //         "https://api.themoviedb.org/3/tv/airing_today?api_key=e185a39fe6bd3515ccc0e0e53712ac84"
  //       );

  //       if (!res.ok) {
  //         throw new Error(`HTTP error! status: ${res.status}`);
  //       }

  //       const data = await res.json();
  //       setAiringTodayMovies(data.results || []);
  //       console.log("Fetched airing today movies:", data.results);
  //     } catch (err) {
  //       console.error("Failed to fetch airing today movies:", err);
  //     }
  //   };

  //   fetchAiringTodayMovies();
  // }, []);

  // const varr = usehMoviesAndTv(false, "airing_today");

  // return (
  //   <div className="page-wrapper page-wrapper--100">
  //     <h2 className="popular-movies">Popular Movies</h2>

  //     <MoviesLayout
  //       moviesList={PopularMovies}
  //       idField="id"
  //       posterField="poster_path"
  //       titleField="original_title"
  //       yearField="release_date"
  //       ratingField="vote_average"
  //       isHorizontalScroll={false}
  //       isMovie={true}
  //     ></MoviesLayout>

  //     <h2>Now Playing</h2>

  //     <MoviesLayout
  //       moviesList={nowPlayingMovies}
  //       idField="id"
  //       posterField="poster_path"
  //       titleField="original_title"
  //       yearField="release_date"
  //       ratingField="vote_average"
  //       isHorizontalScroll={true}
  //       isMovie={true}
  //     ></MoviesLayout>

  //     <h2>Top Rated</h2>

  //     <MoviesLayout
  //       moviesList={topRatedMovies}
  //       idField="id"
  //       posterField="poster_path"
  //       titleField="name"
  //       yearField="first_air_date"
  //       ratingField="vote_average"
  //       isHorizontalScroll={true}
  //       isMovie={true}
  //     ></MoviesLayout>

  //     <h2>Airing today</h2>

  //     <MoviesLayout
  //       moviesList={topRatedMovies}
  //       idField="id"
  //       posterField="poster_path"
  //       titleField="name"
  //       yearField="first_air_date"
  //       ratingField="vote_average"
  //       isHorizontalScroll={true}
  //       isMovie={false}
  //     ></MoviesLayout>
  //   </div>
  // );

  return (
    <>
      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/popular"
        isTv={false}
        isHorizontalScroll={false}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/now_playing"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
        apiLink="https://api.themoviedb.org/3/movie/top_rated"
        isTv={false}
        isHorizontalScroll={true}
        idPath="id"
        posterPath="poster_path"
        titlePath="original_title"
        yearPath="release_date"
        ratingPath="vote_average"
      />

      <RenderMoviesLists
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
