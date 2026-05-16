import { useEffect } from "react";
import { useDispatch, useSelector} from "react-redux";
import {
  API_OPTIONS,
  TMDB_API_BASE_URL,
  TMDB_LANGUAGE,
} from "../utils/constants";
import { addPopularMovies } from "../utils/moviesSlice";

// we will create a custom hook called usePopularMovies that will fetch the popular movies from the TMDB API and update the store with the fetched movies. We will call this hook in the Browse component to ensure that we have the popular movies available in the store when we render the MovieList component for the popular movies category. The usePopularMovies hook will use the useEffect hook to fetch the popular movies from the TMDB API when the component mounts and then dispatch an action to update the store with the fetched movies.

// The usePopularMovies hook will define a function called getPopularMovies that will make a fetch request to the TMDB API to get the popular movies. We will use the API_OPTIONS constant for the request options, which includes the necessary headers for authentication. Once we receive the response from the API, we will parse it as JSON and then dispatch the addPopularMovies action with the results to update the store with the fetched popular movies data from the TMDB API. We will also handle any errors that may occur during the fetch request and log them to the console.
const usePopularMovies = () => {
  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  // Memoization
  // check in the store if we already have the popular movies data to avoid unnecessary API calls. We will use the useSelector hook to access the popularMovies slice of our Redux store and check if it already contains data before making the API call to fetch the popular movies from TMDB. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store. If popularMovies is null or undefined, we will proceed to fetch the data from the TMDB API. If it already has data, we can skip the API call and use the existing data in the store to display the popular movies in our UI.
  const popularMovies = useSelector((store) => store.movies.popularMovies);

  useEffect(() => {
    const getPopularMovies = async () => {
      try {
        const data = await fetch(
          `${TMDB_API_BASE_URL}/movie/popular?language=${TMDB_LANGUAGE}&page=1`,
          API_OPTIONS
        );

        if (!data.ok) {
          throw new Error(`TMDB popular movies request failed: ${data.status}`);
        }

        const json = await data.json();
        dispatch(addPopularMovies(json.results || []));
      } catch (error) {
        console.error(error);
        dispatch(addPopularMovies([]));
      }
    };

    // we will check if we already have the popular movies data in the store before making the API call to fetch it from TMDB. If popularMovies is null or undefined, we will call the getPopularMovies function to fetch the data from the TMDB API. If popularMovies already has data, we can skip the API call and use the existing data in the store to display the popular movies in our UI. This optimization helps us reduce redundant network requests and improve the performance of our application by only fetching data when it is not already available in the store.  By doing this, we can ensure that we are efficiently managing our API calls and providing a better user experience by quickly displaying the popular movies when they are already available in the store without having to wait for an API response.
    !popularMovies && getPopularMovies();
  }, [dispatch, popularMovies]);
};

export default usePopularMovies;
