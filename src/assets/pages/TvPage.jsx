import { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { Link, useParams } from "react-router";
import MovieBackground from "../Components/MovieBackground";
import ActorInfo from "../Components/ActorInfo";
import CrewMemberInfo from "../Components/CrewMemberInfo";
import RelatedMovies from "../Components/RelatedMovies";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function TvPage() {
  const params = useParams();

  const movieId = params.id;
  const [movieInfo, setMovieInfo] = useState({});

  const [membersInfo, setMembersCredits] = useState({});

  //fecth tv
  useEffect(() => {
    const fetchMovie = async () => {
      // Faz uma chamada à API REST Countries usando o nome do país

      const data = await fetch(
        `https://api.themoviedb.org/3/tv/${movieId}?api_key=${API_KEY}`
      );

      // Converte a resposta da API de JSON para um objeto JavaScript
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
        `https://api.themoviedb.org/3/tv/${movieId}/credits?api_key=${API_KEY}`
      );

      const members = await data.json();

      setMembersCredits(members);
      console.log("members of the page", members);
    };

    fetchMemberscredits();
  }, [movieId]);

  const genresIds = (movieInfo.genres || [])
    .map((genre) => genre.id)
    .join("%2C");

  console.log("movie id", movieId);

  if (!movieInfo.last_air_date) return <p>Loading...</p>;
  if (!membersInfo.cast) return <p>Loading...</p>;

  return (
    <div>
      <MovieBackground
        backdrop={movieInfo.backdrop_path}
        poster={movieInfo.poster_path}
        title={movieInfo.original_name}
        year={movieInfo.last_air_date}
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

        {membersInfo.crew && membersInfo.crew.length > 0 && <h2>Crew</h2>}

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

export default TvPage;
