import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"; // We import the userReducer from the userSlice file. This reducer will manage the state related to the user in our application.
import moviesReducer from "./moviesSlice";
import gptReducer from "./gptSlice";
import configReducer from "./configSlice";

// This is the central store of our application where we combine all the reducers and create the store. We can add more reducers in the future as our application grows.
// The configureStore function from Redux Toolkit is used to create the store. It takes an object as an argument where we specify the reducers for our application. In this case, we have a user reducer that manages the state related to the user.
const appStore = configureStore({
  reducer: {
    user: userReducer,
    movies: moviesReducer,
    gpt: gptReducer, // We add the gptReducer to the store under the key 'gpt'. This allows us to manage the state related to the GPT Search functionality in our application. The gptReducer will handle actions related to toggling the visibility of the GPT Search component and any other state management related to GPT Search that we may add in the future.
    config: configReducer, // We add the configReducer to the store under the key 'config'. This allows us to manage the state related to the configuration of our application, such as the language settings. The configReducer will handle actions related to changing the language in our application and any other configuration-related state management that we may add in the future.
  },
});

export default appStore;