import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import { useSelector } from "react-redux"; // get data from the store using the useSelector hook from react-redux

// The MainContainer component is responsible for rendering the main movie that is currently playing. It will use the useSelector hook to access the nowPlayingMovies from the store and then render the VideoBackground and VideoTitle components with the appropriate props. The main movie will be the first movie in the nowPlayingMovies array, which we can access using movies[0]. We will pass the original_title and overview of the main movie to the VideoTitle component as props, and we will pass the id of the main movie to the VideoBackground component as a prop to fetch and display the appropriate video background for that movie.
const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies); // we will use the useSelector hook to access the nowPlayingMovies from the store. We will check if the movies array is not empty before rendering the VideoBackground and VideoTitle components. If the movies array is empty, we will return null to avoid rendering anything in the MainContainer component. This is important because when the component first mounts, the nowPlayingMovies in the store will be null until we fetch the data from the TMDB API and update the store. By checking if the movies array is not empty before rendering, we can ensure that we only render the VideoBackground and VideoTitle components when we have valid movie data to display.

  if (!movies?.length) return null; // early return

  const mainMovie = movies[0]; // we will get the main movie, which is the first movie in the nowPlayingMovies array, using movies[0]. We will then destructure the original_title, overview, and id properties from the mainMovie object to pass them as props to the VideoTitle and VideoBackground components. The original_title and overview will be passed to the VideoTitle component, while the id will be passed to the VideoBackground component to fetch and display the appropriate video background for that movie.

  const { original_title, overview, id } = mainMovie;

  return (
    <div className="w-36 md:w-48 pr-4">
      <VideoTitle title={original_title} overview={overview} />
      {/* need movieId to fetch the background video */}
      <VideoBackground movieId={id} />
    </div>
  );
};
export default MainContainer;
