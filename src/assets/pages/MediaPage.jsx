import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import MovieBackground from "../Components/MovieBackground";
import RelatedMedia from "../Components/RelatedMedia";
import MembersInfo from "../Components/MembersInfo";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function MediaPage() {
  const params = useParams();

  const location = useLocation();
  const isTv = location.pathname.startsWith("/tv/");
  const MovieorTv = isTv ? "tv" : "movie";

  const mediaId = params.id;
  const [mediaInfo, setMediaInfo] = useState({});

  const [membersInfo, setMembersCredits] = useState({});

  //fecth movie
  useEffect(() => {
    const fetchMedia = async () => {
      const data = await fetch(
        `https://api.themoviedb.org/3/${MovieorTv}/${mediaId}?api_key=${API_KEY}`
      );

      const media = await data.json();

      setMediaInfo(media);
    };

    fetchMedia();
  }, [mediaId]);

  //fecth Memberscredits
  useEffect(() => {
    const fetchMemberscredits = async () => {
      const data = await fetch(
        `https://api.themoviedb.org/3/${MovieorTv}/${mediaId}/credits?api_key=${API_KEY}`
      );

      const members = await data.json();

      setMembersCredits(members);
    };

    fetchMemberscredits();
  }, [mediaId]);


  if (!mediaInfo.release_date && !mediaInfo.first_air_date)
    return <p>Loading...</p>;
  if (!membersInfo.cast) return <p>Loading...</p>;

  return (
    <div>
      <MovieBackground
        isTv={isTv}
        backdrop={mediaInfo.backdrop_path}
        poster={mediaInfo.poster_path}
        title={isTv ? mediaInfo.original_name : mediaInfo.original_title}
        year={isTv ? mediaInfo.last_air_date : mediaInfo.release_date}
        rating={mediaInfo.vote_average}
        duration={isTv ? mediaInfo.number_of_seasons : mediaInfo.runtime}
        genreTags={mediaInfo.genres}
      />
      <div className="page-wrapper page-wrapper--90">
        <h2>Overview</h2>
        <p className="movie-overview">{mediaInfo.overview}</p>


        <MembersInfo isCrew={false} memberList={membersInfo} />
        <MembersInfo isCrew={true} memberList={membersInfo} />

        <RelatedMedia isTv={isTv} genres={mediaInfo.genres} />
      </div>
    </div>
  );
}

export default MediaPage;
