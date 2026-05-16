import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  // SecondaryContainer is responsible for rendering the lists of movies that are currently playing, trending, popular, upcoming, and horror movies. We will use the useSelector hook to access the movies from the store and then render a MovieList component for each category of movies. The MovieList component will receive the title and movies as props and render them in a visually appealing way. We will also add some styling to the SecondaryContainer component to make it look good on different screen sizes.

  // we will return a div that contains the MovieList components for each category of movies. The div will be styled with a black background and some padding to create separation from the main movie section. We will also use Tailwind CSS classes to style the MovieList components and make them look good on different screen sizes. Each MovieList component will receive the appropriate title and movies as props to render the lists of movies in each category.  

  // <div className="-mt-52 pl-12 relative z-20"> explain the styling of this div. The "-mt-52" class applies a negative top margin to the div, which effectively pulls it upwards on the page. This is likely done to overlap the SecondaryContainer with the MainContainer, creating a layered effect where the movie lists appear on top of the video background. The "pl-12" class adds padding to the left of the div, creating some space between the left edge of the screen and the content inside the div. The "relative" class sets the position of the div to relative, which allows us to use absolute positioning for child elements if needed.
  //  The "z-20" class sets the z-index of the div to 20, which ensures that it appears above other elements with lower z-index values, such as the video background in the MainContainer. Overall, this styling helps create a visually appealing layout where the movie lists are prominently displayed on top of the video background.
  const movies = useSelector((store) => store.movies);

  return (
   movies.nowPlayingMovies && (
      <div className="bg-black">
        <div className=" mt-0 md:-mt-52 pl-4 md:pl-12 relative z-20">
          <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
          <MovieList title={"Trending"} movies={movies.nowPlayingMovies} />
          {/* have popular movies list here */}
          <MovieList title={"Popular"} movies={movies.popularMovies} />
          <MovieList
            title={"Upcoming Movies"}
            movies={movies.nowPlayingMovies}
          />
          <MovieList title={"Horror"} movies={movies.nowPlayingMovies} />
        </div>
      </div>
    )
);
};
export default SecondaryContainer;