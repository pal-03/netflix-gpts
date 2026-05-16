# notes

- Create react app
- Configure tailwindcss
- Header
- Routing of App
- Login Form
- Sign up Form
- Form Validation
- useRef Hook
- Firebase Setup
- Deploying our app to production
- Create SignUp User Account
- Implement Sign In user Api
- Created Redux Store with userSlice
- Implemented Sign out 
- Update Profile
- BugFix: Sign up user displayName and profile picture update
- BugFix: if the user is not logged in Redirect /browse to Login Page and vice-versa
- Unsubscibed to the onAuthStateChanged callback
- Add hardcoded values to the constants file
- Regiter TMDB API & create an app & get access token
- Get Data from TMDB now playing movies list API
- Custom Hook for Now Playing Movies
- Create movieSlice
- Update Store with movies Data
- Planning for MainContauiner & secondary container
- Fetch Data for Trailer Video
- Update Store with Trailer Video Data
- Embedded the Yotube video and make it autoplay and mute
- Tailwind Classes to make Main Container look awesome
- Build Secondary Component
- Build Movie List
- build Movie Card
- TMDB Image CDN URL
- Made the Browsre page amazing with Tailwind CSS
- usePopularMovies Custom hook
- GPT Search Page
- GPT Search Bar
- (BONUS) Multi-language Feature in our App)
- Get Open AI Api Key 
- Gpt Search API Call
- fetched gptMoviesSuggestions from TMDB
- created gptSlice added data
- Resused Movie List component to make movie suggestion container
- Memoization
- Added .env file
- Adding .env file to gitignore
- Made our Site Responsive

# features

-Login/ Sign Up 
    - Sign In/ SIgn Up form 
    - redirect to Browse Page

- Browse (only after authneiticated)
    - Header
    - Main movie
        - Trailer in background 
        - movie title and description 
        - movie suggestion 
            - movie lists (vertically scrollable)

- NetFlx Gpr
    - Seacth Bar
    - Movie Suggestions


# Project Setup
- Before starting the project please add .env file and add TMDB and OPENAI KEY into it.

# have to add REACT_APP_ before the variable name to make it work in React app, otherwise it will not be accessible in the code. This is a convention in Create React App that environment variables that need to be accessed in the client-side code must be prefixed with REACT_APP_. By following this convention, we can ensure that our environment variables are properly loaded and accessible in our React application, allowing us to securely manage sensitive information like API keys without hardcoding them directly into our source code.