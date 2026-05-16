import { BG_URL } from "../utils/constants";
import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";

const GPTSearch = () => {
  // use the BG_URL constant to set the background image for the GPT Search component. We will position the background image absolutely and set its z-index to -10 to ensure that it stays behind all other content in the GPT Search component. This allows us to have a visually appealing background for our GPT Search interface while keeping the search bar and movie suggestions in the foreground for better user experience. The BG_URL constant is defined in our constants file and points to the URL of the background image we want to use for the GPT Search component. By using a constant for the background image URL, we can easily manage and update the background image for our GPT Search component in one central location, making our code more maintainable and organized.
  return (
    // <> is a React fragment that allows us to return multiple elements from the GPTSearch component without adding an extra DOM node. This is useful for structuring our component with a background image and the search bar and movie suggestions without needing to wrap them in an additional div or container element. By using a fragment, we can keep our JSX clean and focused on the actual content of the GPT Search interface while still applying the necessary styling and layout for the background image and the search functionality.

    // h-screen sets the height of the background image to fill the entire viewport height, and object-cover ensures that the image covers the entire area of its container while maintaining its aspect ratio. This combination allows us to have a full-screen background image that looks good on different screen sizes and resolutions without distortion. By using these Tailwind CSS classes, we can easily achieve a visually appealing background for our GPT Search component that enhances the overall user experience.
    <>
      <div className="fixed -z-10">
        <img className="h-screen object-cover" src={BG_URL} alt="logo" />
      </div>
      <div className="">
        <GptSearchBar />
        <GptMovieSuggestions />
      </div>
    </>
  );
};
export default GPTSearch;