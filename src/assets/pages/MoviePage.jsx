import { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { Link, useLocation, useParams } from "react-router";
import MovieBackground from "../Components/MovieBackground";
import ActorInfo from "../Components/ActorInfo";
import CrewMemberInfo from "../Components/CrewMemberInfo";
import RelatedMovies from "../Components/RelatedMovies";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function MoviePage() {
  const params = useParams();

  const location = useLocation();
  const isTV = location.pathname.startsWith("/tv/");
  const MovieorTv = isTV ? "tv" : "movie";

  console.log("useParams", params);

  const movieId = params.id;
  const [movieInfo, setMovieInfo] = useState({});

  const [membersInfo, setMembersCredits] = useState({});

  //fecth movie
  useEffect(() => {
    const fetchMovie = async () => {
      

      const data = await fetch(
        `https://api.themoviedb.org/3/${MovieorTv}/${movieId}?api_key=${API_KEY}`
      );

      const movie = await data.json();

      setMovieInfo(movie);
      console.log("movie of the page", movie);
    };

    fetchMovie();
  }, [movieId]);

  //fecth Memberscredits
  useEffect(() => {
    const fetchMemberscredits = async () => {
      const data = await fetch(
        `https://api.themoviedb.org/3/${MovieorTv}/${movieId}/credits?api_key=${API_KEY}`
      );

      const members = await data.json();

      setMembersCredits(members);
      console.log("members of the page", members);
    };

    fetchMemberscredits();
  }, [movieId]);


  console.log("movie id", movieId);

  if (!movieInfo.release_date) return <p>Loading...</p>;
  if (!membersInfo.cast) return <p>Loading...</p>;

  console.log(
    "genres" + movieInfo.genres.map((genre) => genre.id).join("%2C")
  );

  return (
    <div>
      <MovieBackground
        backdrop={movieInfo.backdrop_path}
        poster={movieInfo.poster_path}
        title={movieInfo.original_title}
        year={movieInfo.release_date}
        rating={movieInfo.vote_average}
        duration={movieInfo.runtime}
        genreTags={movieInfo.genres}
      />
      <div className="page-wrapper page-wrapper--90">
        <h2>Overview</h2>
        <p className="movie-overview">{movieInfo.overview}</p>

        <h2>Cast</h2>

        <div className="horizontal-scroll">
          {membersInfo.cast.map((member) => {
            return (
              <ActorInfo
                actorName={member.original_name}
                picture={member.profile_path}
                characterName={member.character}
              ></ActorInfo>
            );
          })}
        </div>

        <h2>Crew</h2>

        <div className="horizontal-scroll">
          {membersInfo.crew.map((member) => {
            return (
              <CrewMemberInfo
                name={member.original_name}
                job={member.job}
              ></CrewMemberInfo>
            );
          })}
        </div>

        <RelatedMovies genres={movieInfo.genres} />
      </div>
    </div>
  );
}

export default MoviePage;
