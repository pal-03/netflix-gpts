const lang = {
  en: {
    search: "Search",
    gptSearchPlaceholder: "What would you like to watch today?",
  },
  hindi: {
    search: "खोज",
    gptSearchPlaceholder: "आज आप क्या देखना चाहेंगे?",
  },
  spanish: {
    search: "buscar",
    gptSearchPlaceholder: "¿Qué te gustaría ver hoy?",
  },
};
// The lang object is a simple JavaScript object that contains translations for different languages. Each key in the lang object represents a language code (e.g., "en" for English, "hindi" for Hindi, "spanish" for Spanish), and the value associated with each key is another object that contains the translated text for various UI elements in our application. For example, the "search" key contains the translation for the search button text, and the "gptSearchPlaceholder" key contains the translation for the placeholder text in the GPT Search input field. By using this lang object, we can easily manage and access translations for different languages in our application, allowing us to provide a localized user experience based on the user's language preference stored in our Redux store.

export default lang;