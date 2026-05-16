import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"; // we need to import the useDispatch hook from react-redux to dispatch actions to the store
import {
  API_OPTIONS,
  TMDB_API_BASE_URL,
  TMDB_LANGUAGE,
} from "../utils/constants";
import { addNowPlayingMovies } from "../utils/moviesSlice";

const useNowPlayingMovies = () => {
  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();
  
  // Memoization
  // check in the store if we already have the now playing movies data to avoid unnecessary API calls. We will use the useSelector hook to access the nowPlayingMovies slice of our Redux store and check if it already contains data before making the API call to fetch the now playing movies from TMDB. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store. If nowPlayingMovies is null or undefined, we will proceed to fetch the data from the TMDB API. If it already has data, we can skip the API call and use the existing data in the store to display the now playing movies in our UI.
  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies
  );

  useEffect(() => {
    // use the tmdb api to fetch the now playing movies and then dispatch the action to update the store with the fetched movies. The API endpoint for fetching now playing movies is "https://api.themoviedb.org/3/movie/now_playing". We will use the fetch API to make a GET request to this endpoint and then parse the response as JSON. Once we have the JSON data, we will dispatch the addNowPlayingMovies action with the results from the JSON data to update the store.
    const getNowPlayingMovies = async () => {
      try {
        const data = await fetch(
          `${TMDB_API_BASE_URL}/movie/now_playing?language=${TMDB_LANGUAGE}&page=1`,
          API_OPTIONS
        );

        if (!data.ok) {
          throw new Error(`TMDB now playing request failed: ${data.status}`);
        }

        // we will parse the response as JSON and then dispatch the addNowPlayingMovies action with the results from the JSON data to update the store.
        const json = await data.json();
        // we will dispatch the addNowPlayingMovies action with the results from the JSON data to update the store. The results from the JSON data is an array of movies, which we can access using json.results. We will pass this array of movies to the addNowPlayingMovies action to update the store with the now playing movies.
        dispatch(addNowPlayingMovies(json.results || []));
      } catch (error) {
        // fallback to an empty array if there is an error while fetching the now playing movies from the TMDB API. This will ensure that our application does not break and can handle the case where the API request fails for some reason (e.g., network issues, API rate limits, etc.). By dispatching addNowPlayingMovies with an empty array, we can ensure that our application continues to function even if we are unable to fetch the now playing movies from the TMDB API.
        console.error(error);
        dispatch(addNowPlayingMovies([]));
      }
    };

    // we will check if we already have the now playing movies data in the store before making the API call to fetch it from TMDB. If nowPlayingMovies is null or undefined, we will call the getNowPlayingMovies function to fetch the data from the TMDB API. If nowPlayingMovies already has data, we can skip the API call and use the existing data in the store to display the now playing movies in our UI. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store.
    !nowPlayingMovies && getNowPlayingMovies();
  }, [dispatch, nowPlayingMovies]);
};

export default useNowPlayingMovies;
