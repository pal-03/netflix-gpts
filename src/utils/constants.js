const defaultAvatarSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
    <rect width="80" height="80" rx="18" fill="#111827" />
    <circle cx="40" cy="30" r="14" fill="#F3F4F6" />
    <path d="M18 68c3.6-12.8 13.2-19.2 22-19.2S58.4 55.2 62 68" fill="#F3F4F6" />
  </svg>
`;

export const DEFAULT_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  defaultAvatarSvg
)}`;

export const LEGACY_AVATAR_URL = "https://avatars.githubusercontent.com/u/12824231?v=4";

export const TMDB_API_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_LANGUAGE = "en-US";

export const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MDRjMmRhNWE5ZTM1ZGZkYmEyZDc4YjY1NjljZmEwOCIsIm5iZiI6MTc3ODg3NDg0NC40NDMsInN1YiI6IjZhMDc3OWRjZjk1Nzk0ZTVhMmJkMmNmMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kD6pXL8ELOb0OXcFIXPCRD4kMzJw6tt-xB6HwFUY32o'
  }
};

export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500"; // this is the base url for fetching movie poster images from the TMDB API. We will append the poster path from the movie data to this base url to get the full url for the movie poster image. For example, if the poster path for a movie is "/abc123.jpg", we will concatenate it with the IMG_CDN_URL to get "https://image.tmdb.org/t/p/w500/abc123.jpg" which is the full url for the movie poster image that we can use in our application to display the movie poster.


export const BG_URL =
  "https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg";

// we will define a constant called SUPPORTED_LANGUAGES which is an array of objects. Each object in the array represents a supported language and has two properties: identifier and name. The identifier property is a string that represents the language code (e.g., "en" for English, "hindi" for Hindi, etc.), and the name property is a string that represents the name of the language in English (e.g., "English", "Hindi", etc.). This constant will be used in our application to display the list of supported languages to the user and to handle language selection for fetching movie data from the TMDB API in the selected language. We will use the identifier property of each language object to make API requests to the TMDB API with the appropriate language parameter to fetch movie data in the selected language. By defining this constant, we can easily manage and update the list of supported languages in our application as needed.
export const SUPPORTED_LANGUAGES = [
  { identifier: "en", name: "English" },
  { identifier: "hindi", name: "Hindi" },
  { identifier: "spanish", name: "Spanish" },
];
export const OPENAI_MODEL = "gpt-5-mini";
