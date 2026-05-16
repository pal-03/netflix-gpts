import MovieCard from "./MovieCard";
// The MovieList component is responsible for rendering a list of movies in a horizontal scrollable format. It will receive the title of the movie category (e.g., "Now Playing", "Top Rated", etc.) and an array of movies as props from the parent component. The MovieList component will map over the array of movies and render a MovieCard component for each movie, passing the poster path as a prop to the MovieCard component to display the movie poster. We will also add some styling to make the movie list visually appealing and easy to navigate. The MovieList component will be used in the SecondaryContainer component to render the different categories of movies (e.g., now playing, trending, popular, upcoming, horror) in separate sections. Each section will have a title and a horizontal scrollable list of movies corresponding to that category. We will use Tailwind CSS classes to style the MovieList component and make it look good on different screen sizes.

const MovieList = ({ title, movies }) => {
  // movie card takes in the poster path as a prop and renders the movie poster. We will use the poster path to construct the full URL for the movie poster image, which we can then display in the MovieCard component. The MovieList component will map over the array of movies and render a MovieCard component for each movie, passing the poster path as a prop to the MovieCard component to display the movie poster. We will also add some styling to make the movie list visually appealing and easy to navigate. The MovieList component will be used in the SecondaryContainer component to render the different categories of movies (e.g., now playing, trending, popular, upcoming, horror) in separate sections. Each section will have a title and a horizontal scrollable list of movies corresponding to that category. We will use Tailwind CSS classes to style the MovieList component and make it look good on different screen sizes.
  return (
    <div className="px-6 ">
      <h1 className="text-lg md:text-3xl py-4 text-white">{title}</h1>
      <div className="flex overflow-x-scroll">
        <div className="flex">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} posterPath={movie.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default MovieList;