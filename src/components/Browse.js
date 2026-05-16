
import Header from "./Header";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMovies from "../hooks/usePopularMovies";
import GptSearch from "./GptSearch";
import { useSelector } from "react-redux";

const Browse = () => {
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch); //read from the store whether we need to show the GPT Search component or not based on the value of showGptSearch in the Redux store. We will use this value to conditionally render the GPT Search component or the main browsing interface (MainContainer and SecondaryContainer) in our Browse component. By using useSelector, we can access the current state of showGptSearch from the Redux store and update our UI accordingly whenever the state changes, such as when the user toggles the GPT Search view from the Header component.



  // create a custom hook called useNowPlayingMovies that will fetch the now playing movies from the TMDB API and update the store with the fetched movies. We will call this hook in the Browse component to ensure that we have the now playing movies available in the store when we render the MainContainer and SecondaryContainer components. The useNowPlayingMovies hook will use the useEffect hook to fetch the now playing movies from the TMDB API when the component mounts and then dispatch an action to update the store with the fetched movies.
  useNowPlayingMovies();
  // we will also create a custom hook called usePopularMovies that will fetch the popular movies from the TMDB API and update the store with the fetched movies. We will call this hook in the Browse component to ensure that we have the popular movies available in the store when we render the MovieList component for the popular movies category. The usePopularMovies hook will use the useEffect hook to fetch the popular movies from the TMDB API when the component mounts and then dispatch an action to update the store with the fetched movies.
  usePopularMovies();

  // if showGptSearch is true, we will render the GptSearch component. If showGptSearch is false, we will render the MainContainer and SecondaryContainer components. This allows us to toggle between showing the GPT Search component and the main browsing interface based on the value of showGptSearch in the Redux store, which can be updated by dispatching the toggleGptSearchView action from the Header component when the user clicks the button to toggle GPT Search.

  // why wrap inside a react fragment? Because we want to return multiple components (MainContainer and SecondaryContainer) without adding an extra div to the DOM. React fragments allow us to group a list of children without adding extra nodes to the DOM, which helps keep our HTML structure clean and avoids unnecessary nesting of elements.
  return (
    <div>
      <Header />
      {showGptSearch ? (
        <GptSearch />
      ) : (
        <>
          <MainContainer />
          <SecondaryContainer />
        </>
      )}
      {/* <MainContainer />
      <SecondaryContainer /> */}
      {/* 
          MainContainer
            - VideoBackground
            - VideoTitle
          SecondaryContainer
            - MovieList * n
              - cards * n
      */}
    </div>
  );
};
export default Browse;