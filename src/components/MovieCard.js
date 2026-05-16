import { IMG_CDN_URL } from "../utils/constants"; // we will use the IMG_CDN_URL constant from the constants file to construct the full URL for the movie poster image. The posterPath prop that we receive in the MovieCard component is just the path to the poster image, and we need to prepend it with the IMG_CDN_URL to get the complete URL for the image. This allows us to display the movie poster correctly in the MovieCard component. By using a constant for the base URL, we can easily manage and update it in one place if needed, rather than hardcoding it in multiple components.

const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null;
  return (
    <div className="w-36 md:w-48 pr-4">
      <img alt="Movie Card" src={IMG_CDN_URL + posterPath} />
    </div>
  );
};
export default MovieCard;