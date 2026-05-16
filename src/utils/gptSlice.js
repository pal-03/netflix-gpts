import { createSlice } from "@reduxjs/toolkit";

// slice to show the toggle the GPT Search component in our application. The gptSlice will have an initial state with a property showGptSearch set to false, indicating that the GPT Search component is initially hidden. We will define a reducer called toggleGptSearchView that toggles the value of showGptSearch between true and false whenever it is dispatched. This allows us to control the visibility of the GPT Search component in our Browse component based on the value of showGptSearch in the Redux store. By dispatching the toggleGptSearchView action from our Header component when the user clicks the button to toggle GPT Search, we can update the Redux store and conditionally render the GPT Search component in our Browse component accordingly.
const gptSlice = createSlice({
  name: "gpt",
  // the initial state of the gpt slice will have properties related to the GPT Search functionality in our application. We will start with showGptSearch set to false, indicating that the GPT Search component is initially hidden. We will also include properties for movieNames, movieResults, isLoading, and error to manage the state related to the GPT Search results and loading/error states. As we implement the GPT Search functionality, we can update these properties in our Redux store to reflect the current state of the search results and any loading or error conditions that may arise during the search process.
  initialState: {
    showGptSearch: false,
    movieNames: null,
    movieResults: null,
    isLoading: false,
    error: null,
  },
  // will have bunch of actions and reducers related to the GPT Search functionality in our application. For now, we will just implement the toggleGptSearchView reducer to handle the toggling of the GPT Search component's visibility. In the future, we can add more reducers to manage other aspects of the GPT Search functionality, such as storing search results, handling loading states, managing error states, etc. This slice will serve as a centralized place to manage all state related to the GPT Search feature in our application.
  reducers: {
    // no action payload is needed for this reducer since we are simply toggling the boolean value of showGptSearch in the state. When the toggleGptSearchView action is dispatched, it will flip the value of showGptSearch from true to false or from false to true, allowing us to show or hide the GPT Search component in our Browse component based on its current state.
    toggleGptSearchView: (state) => {
      state.showGptSearch = !state.showGptSearch;
    },
    // the addGptMovieResult reducer will take an action payload containing the movie names and their corresponding search results from TMDB, and it will update the state with these results while also setting isLoading to false and clearing any previous errors. This allows us to store the results of the GPT Search in our Redux store and manage the loading and error states associated with the search process. By dispatching this action after successfully fetching movie suggestions from OpenAI and their details from TMDB, we can update our UI to display the GPT-recommended movies along with their information from TMDB.
    addGptMovieResult: (state, action) => {
      state.movieNames = action.payload.movieNames;
      state.movieResults = action.payload.movieResults;
      state.isLoading = false;
      state.error = null;
    },
    // the setGptLoading reducer will take an action payload containing a boolean value indicating whether the GPT Search is currently loading. It will update the isLoading property in the state with this value, allowing us to manage the loading state of the GPT Search feature in our UI. By dispatching this action with true when we start the GPT Search process and with false when the search is complete (either successfully or with an error), we can show loading indicators in our UI to inform the user that a search is in progress and hide them when the search is finished. This helps improve the user experience by providing feedback about the status of their search query.
    setGptLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setGptError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearGptResults: (state) => {
      state.movieNames = null;
      state.movieResults = null;
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  toggleGptSearchView,
  addGptMovieResult,
  setGptLoading,
  setGptError,
  clearGptResults,
} = gptSlice.actions;

export default gptSlice.reducer;
