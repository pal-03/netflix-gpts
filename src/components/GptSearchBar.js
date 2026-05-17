import { useRef } from "react"; // we need to import useRef from react to create a reference to the search input field in the GptSearchBar component. This will allow us to access the value of the input field when the user submits their search query and use it to fetch movie suggestions from the OpenAI API.
import { useDispatch, useSelector } from "react-redux";
import lang from "../utils/languageConstants";
import openai, { canUseBrowserOpenAI, hasOpenAIKey } from "../utils/openai";
import {
  API_OPTIONS,
  OPENAI_MODEL,
  TMDB_API_BASE_URL,
  TMDB_LANGUAGE,
} from "../utils/constants";
import {
  addGptMovieResult,
  clearGptResults,
  setGptError,
  setGptLoading,
} from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  // the searchMovieTMDB function will take a movie title as an argument and make a fetch request to the TMDB API to search for movies that match the given title. We will use the search endpoint of the TMDB API, which allows us to search for movies based on a query string. The function will return an array of movie results from TMDB that match the search query. This function will be used in the handleGptSearchClick function to fetch additional details from TMDB for each of the movie titles returned by OpenAI in response to the user's search query. By using this function, we can enhance the GPT Search results with more information about the recommended movies, such as their posters, release dates, ratings, etc., which we can then display in our UI to provide a richer experience for the user.
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      `${TMDB_API_BASE_URL}/search/movie?query=${encodeURIComponent(
        movie
      )}&include_adult=false&language=${TMDB_LANGUAGE}&page=1`,
      API_OPTIONS
    );

    if (!data.ok) {
      throw new Error(`TMDB search failed: ${data.status}`);
    }

    const json = await data.json();
    return json.results || [];
  };

  const handleGptSearchClick = async (e) => {
    e.preventDefault();

    const query = searchText.current?.value?.trim();
    // if the query is empty, we will dispatch the clearGptResults action to clear any previous GPT search results from the store and then dispatch the setGptError action with an error message asking the user to enter a movie mood or prompt first. This will ensure that we do not make an unnecessary API call to OpenAI when there is no search query and provide feedback to the user about what they need to do to perform a GPT search. By checking for an empty query and handling it with a clear error message, we can improve the user experience and prevent confusion about why their search is not working.
    if (!query) {
      dispatch(clearGptResults());
      dispatch(setGptError("Enter a movie mood or prompt first."));
      return;
    }

    // before we make the API call to OpenAI, we will check if the OpenAI API key is available and if the openai instance is properly initialized. If either of these conditions is not met, we will dispatch the clearGptResults action to clear any previous GPT search results from the store and then dispatch the setGptError action with an error message indicating that the OpenAI API key is missing and instructing the user to add it to their .env file and restart the app. This check will help us avoid making a failed API call to OpenAI and provide clear feedback to the user about what they need to do to enable the GPT search functionality in our application.
    if (!hasOpenAIKey) {
      dispatch(clearGptResults());
      dispatch(
        setGptError(
          "GPT search is not configured. Add an OpenAI key only for local testing or move the request to a backend."
        )
      );
      return;
    }

    if (!canUseBrowserOpenAI || !openai) {
      dispatch(clearGptResults());
      dispatch(
        setGptError(
          "Browser-side OpenAI calls are disabled for safety. Set REACT_APP_ENABLE_BROWSER_OPENAI=true only for local testing."
        )
      );
      return;
    }

    dispatch(setGptLoading(true));
    dispatch(setGptError(null));

    try {
      const gptResults = await openai.responses.create({
        // we will send a prompt to OpenAI asking it to act as a movie recommendation system and suggest movies based on the user's search query. We will specify the model to use for generating the response (OPENAI_MODEL) and provide the input prompt that instructs OpenAI to return exactly 5 movie titles as a simple comma-separated list without any numbering or explanation. This prompt is designed to elicit a concise response from OpenAI that contains only the movie titles, which we can then parse and use to fetch additional details from the TMDB API. By structuring the prompt in this way, we can ensure that we get a clean and easily parsable response from OpenAI that contains the movie suggestions based on the user's query, which we can then use to enhance the user experience in our application by providing relevant movie recommendations.
        model: OPENAI_MODEL,
        input:
          "Act as a movie recommendation system and suggest movies for the query: " +
          query +
          ". Return exactly 5 movie titles as a simple comma-separated list. No numbering and no explanation.",
      });

      // we will check if the response from OpenAI contains valid content. If the content is empty or cannot be parsed, we will throw an error to indicate that the GPT search failed. This check is important to ensure that we have valid movie suggestions to work with before we proceed to fetch additional details from the TMDB API. By validating the response from OpenAI and handling any errors that may arise, we can provide a more robust and user-friendly experience in our application when performing GPT searches for movie recommendations.
      const content = gptResults.output_text?.trim();
      if (!content) {
        throw new Error("OpenAI returned an empty response.");
      }

      // we will parse the content returned by OpenAI to extract the movie titles. We will split the content by commas or newlines, trim any extra whitespace from each movie title, filter out any empty entries, and then take only the first 5 movie titles to ensure we have a manageable number of suggestions to work with. This parsing step is crucial to convert the raw response from OpenAI into a structured format that we can use to fetch additional details from the TMDB API and display the movie recommendations in our UI. By carefully parsing the OpenAI response, we can ensure that we have clean and accurate movie titles to work with for the next steps in our GPT search functionality.
      const gptMovies = content
        .split(/,|\n/)
        .map((movie) => movie.trim())
        .filter(Boolean)
        .slice(0, 5);

      if (!gptMovies.length) {
        throw new Error("Could not parse movie suggestions from OpenAI.");
      }

      // we will use the searchMovieTMDB function to search for each of the movie titles returned by OpenAI in the TMDB API. We will use Promise.all to run all the search requests in parallel and wait for all of them to complete before proceeding. The searchMovieTMDB function will return an array of movie results for each movie title, and we will store these results in the tmdbResults variable. Once we have all the TMDB search results, we will dispatch the addGptMovieResult action with an object containing the original movie names from OpenAI and their corresponding TMDB search results to update our Redux store with the GPT search results. By doing this, we can display the GPT-recommended movies along with their details from TMDB in our UI, providing a richer experience for the user based on their search query and the movie suggestions generated by OpenAI.
      // tmdbResults [Promise array of movie results for movie1, Promise array of movie results for movie2, ...] 
      // Promise.all will wait for all the promises in the array to resolve and then return an array of results in the same order as the input promises. So tmdbResults will be an array where each element is the resolved value of the corresponding promise returned by searchMovieTMDB for each movie title suggested by OpenAI. This allows us to efficiently fetch details for all the suggested movies from TMDB in parallel and then use those results to update our Redux store and display them in our UI.
      const tmdbResults = await Promise.all(
        gptMovies.map((movie) => searchMovieTMDB(movie)) // this will return an array of promises, where each promise resolves to the search results from TMDB for the corresponding movie title suggested by OpenAI. By using Promise.all, we can wait for all these search requests to complete and then have an array of TMDB results that we can use to update our store and display in our UI.
      );

      // movieNmae: gpt
      // movieResults: tmdbx
      // push to store
      dispatch(
        addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
      );
    } catch (error) {
      dispatch(clearGptResults());
      dispatch(
        setGptError(
          error?.message || "GPT search failed. Check your API key and quota."
        )
      );
    }
  };

  // eg: className="w-full md:w-1/2 bg-black grid grid-cols-12"
  // In this example, the form will take up the full width of its container on small screens (below 768px) and will take up half the width of its container on medium screens and above (768px and up). The form will have a black background and will be structured as a grid with 12 columns. This allows us to create a responsive layout for the GPT search bar that adapts to different screen sizes, providing an optimal user experience across devices. The input field and the search button will be placed within this grid layout, allowing us to control their positioning and styling effectively. By using Tailwind CSS classes, we can easily manage the responsive design and styling of the GPT search bar in our application.
  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center">
      <form className="w-full md:w-1/2 bg-black grid grid-cols-12" onSubmit={handleGptSearchClick}>
        <input
          ref={searchText}
          type="text"
          className="col-span-9 m-4 p-4"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          type="submit"
          className="col-span-3 m-4 rounded-lg bg-red-700 px-4 py-2 text-white"
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
