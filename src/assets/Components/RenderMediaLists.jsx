import { useEffect, useState } from "react";
import MediaLayout from "./MediaLayout";

const API_KEY = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function RenderMediaLists({
  apiLink,
  isTv,
  isHorizontalScroll,
  idPath,
  posterPath,
  titlePath,
  yearPath,
  ratingPath,
}) {
  const [mediaList, setMediaList] = useState([]);

  

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch(`${apiLink}?api_key=${API_KEY}`);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setMediaList(data.results || []);
        console.log(`Fetched ${apiLink} :`, data.results);
      } catch (err) {
        console.error(`Failed to fetch ${apiLink} :`, err);
      }
    };

    fetchMedia();
  }, []);

  return (
    <MediaLayout
      moviesList={mediaList}
      isTv={isTv}
      idField={idPath}
      posterField={posterPath}
      titleField={titlePath}
      yearField={yearPath}
      ratingField={ratingPath}
      isHorizontalScroll={isHorizontalScroll}
    ></MediaLayout>
  );
}

export default RenderMediaLists;
