import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  API_OPTIONS,
  TMDB_API_BASE_URL,
  TMDB_LANGUAGE,
} from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movieId) => { // we need movieId to fetch the background video
  // Fetch Data from TMDB API and update store  
  const dispatch = useDispatch();

  // memoization
  // we will check in the store if we already have the trailer video data for the given movieId to avoid unnecessary API calls. We will use the useSelector hook to access the trailerVideo slice of our Redux store and check if it already contains data for the given movieId before making the API call to fetch the trailer video from TMDB. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store. If trailerVideo is null or undefined, we will proceed to fetch the data from the TMDB API. If it already has data, we can skip the API call and use the existing data in the store to display the trailer video in our UI. By doing this, we can ensure that we are efficiently managing our API calls and providing a better user experience by quickly displaying the trailer video when it is already available in the store without having to wait for an API response.
  const trailerVideo = useSelector((store) => store.movies.trailerVideo);

  useEffect(() => {
    if (!movieId) return;

    const getMovieVideos = async () => {
      try {
        const data = await fetch(
          `${TMDB_API_BASE_URL}/movie/${movieId}/videos?language=${TMDB_LANGUAGE}`,
          API_OPTIONS
        );

        if (!data.ok) {
          throw new Error(`TMDB videos request failed: ${data.status}`);
        }

        const json = await data.json();
        const videos = Array.isArray(json.results) ? json.results : [];
        // we will look for a video in the results that has the type "Trailer" and the site "YouTube". If we find such a video, we will use it as the trailer video. If we do not find such a video, we will look for any video that has the site "YouTube". If we find such a video, we will use it as the trailer video. If we do not find any video that has the site "YouTube", we will set the trailer video to null. This logic ensures that we prioritize trailers from YouTube, but if there are no trailers available, we can still use any YouTube video as a fallback.
        const trailer =
          videos.find(
            (video) => video.type === "Trailer" && video.site === "YouTube"
          ) ||
          videos.find((video) => video.site === "YouTube") ||
          null;

        // we will dispatch the addTrailerVideo action with the trailer video to update the store with the fetched trailer video data from the TMDB API. If we do not find any trailer video, we will dispatch addTrailerVideo with null to indicate that there is no trailer video available for the given movieId
        dispatch(addTrailerVideo(trailer));
      } catch (error) {
        console.error(error);
        dispatch(addTrailerVideo(null));
      }
    };

    // we will check in the store if we already have the trailer video data for the given movieId to avoid unnecessary API calls. If trailerVideo is null or undefined, we will call the getMovieVideos function to fetch the data from the TMDB API. If it already has data, we can skip the API call and use the existing data in the store to display the trailer video in our UI. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store. By doing this, we can ensure that we are efficiently managing our API calls and providing a better user experience by quickly displaying the trailer video when it is already available in the store without having to wait for an API response.
    !trailerVideo && getMovieVideos();
  }, [dispatch, movieId, trailerVideo]);
};

export default useMovieTrailer;
