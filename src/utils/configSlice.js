import { createSlice } from "@reduxjs/toolkit";

// Language configuration slice to manage the language settings in our application. The configSlice will have an initial state with a property lang set to "en", indicating that the default language is English. We will define a reducer called changeLanguage that takes an action payload containing the new language identifier (e.g., "en" for English, "es" for Spanish, etc.) and updates the lang property in the state accordingly. This allows us to manage the user's language preference in our application and use this information to display content and UI elements in the appropriate language based on the current value of lang in the Redux store. By dispatching the changeLanguage action from our Header component when the user selects a different language from the dropdown, we can update the Redux store and ensure that our GPT Search component and other parts of our application display content in the selected language.
const configSlice = createSlice({
  name: "config",
  initialState: {
    lang: "en",
  },
  reducers: {
    changeLanguage: (state, action) => {
      state.lang = action.payload;
    },
  },
});

export const { changeLanguage } = configSlice.actions;

export default configSlice.reducer;