import { signOut } from "firebase/auth"; // signOut is a function provided by Firebase Authentication that allows you to sign out the currently signed-in user. It takes the authentication instance (auth) as an argument and returns a promise that resolves when the sign-out process is complete, or rejects with an error if there is an issue during sign-out.
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import netflixLogo from "../assets/netflix-logo.png";
import { DEFAULT_AVATAR, LEGACY_AVATAR_URL, SUPPORTED_LANGUAGES } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
import { addUser, removeUser } from "../utils/userSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store) => store.user); // useSelector is a hook provided by the React-Redux library that allows you to access the Redux store's state in a functional component. It takes a selector function as an argument, which receives the entire store state and returns the specific piece of state you want to access. In this case, we are accessing the 'user' slice of the state, which contains information about the currently signed-in user (e.g., uid, email, displayName, photoURL). This allows us to conditionally render user information in the header and handle sign-out functionality based on whether a user is signed in or not.
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch); // get the flag from the Redux store to determine whether we should show the GPT Search component or not. This value is stored in the gpt slice of our Redux state under the showGptSearch property. By using useSelector, we can access this value and use it to conditionally render the GPT Search component in our Browse component when the user toggles the GPT Search view from the Header component.
  const avatarSrc =
    user?.photoURL && user.photoURL !== LEGACY_AVATAR_URL
      ? user.photoURL
      : DEFAULT_AVATAR;
  const handleSignOut = () => {
    signOut(auth)
      // after signing out the user successfully, we navigate them back to the login page ("/"). If there is an error during the sign-out process, we navigate them to an error page ("/error").
      .catch(() => {
        navigate("/error");
      });
  };

  // handleGptSearchClick is a function that toggles the visibility of the GPT Search component in our application. When the user clicks the button to toggle GPT Search, this function dispatches the toggleGptSearchView action from our gptSlice, which updates the Redux store to show or hide the GPT Search component based on its current state. This allows us to conditionally render the GPT Search component in our Browse component based on the value of showGptSearch in the Redux store. By toggling this state, we can switch between displaying the homepage content and the GPT Search interface when the user interacts with the button in the header.
  const handleGptSearchClick = () => {
    // Toggle GPT Search
    dispatch(toggleGptSearchView());
  };


  // on chnage store the data in a redux state and use that to show the appropriate translations in the GPT Search component based on the user's language selection. When the user selects a language from the dropdown, the handleLanguageChange function is called, which dispatches the changeLanguage action from our configSlice with the selected language identifier as the payload. This updates the lang property in our Redux store's config slice, allowing us to access the current language setting throughout our application and display translations accordingly.
  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  useEffect(() => {
    // onAuthStateChanged is a function provided by Firebase Authentication that allows us to listen for changes in the user's authentication state. It takes the auth instance and a callback function as arguments. The callback function is called whenever there is a change in the authentication state (e.g., user signs in, user signs out, etc.) and receives the currentUser object as an argument, which contains information about the currently signed-in user (or null if no user is signed in). In this useEffect hook, we use onAuthStateChanged to check if there is a currently signed-in user when the Header component mounts. If there is a user, we dispatch the addUser action to update our Redux store with the user's information and navigate them to the "/browse" page if they are currently on the login page ("/"). If there is no user (i.e., the user has signed out), we dispatch the removeUser action to clear the user information from our Redux store and navigate them back to the login page ("/") if they are not already on it. This ensures that our application properly handles user authentication state changes and updates the UI accordingly.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const { uid, email, displayName, photoURL } = currentUser;

        dispatch(
          addUser({
            uid,
            email,
            displayName,
            photoURL,
          })
        );

        if (location.pathname === "/") {
          navigate("/browse");
        }

        return;
      }

      dispatch(removeUser());

      if (location.pathname !== "/") {
        navigate("/");
      }
    });

    return unsubscribe;
  }, [dispatch, location.pathname, navigate]);

  // sm md lg xl 2xl
  // how these sizes are determined? - these are the default breakpoints defined by Tailwind CSS, which is a popular utility-first CSS framework. These breakpoints are based on common device widths and are used to create responsive designs that adapt to different screen sizes. The breakpoints are defined as follows:
  // sm: 640px and up (small devices like phones)
  // md: 768px and up (medium devices like tablets)
  // lg: 1024px and up (large devices like laptops/desktops)
  // xl: 1280px and up (extra-large devices like large desktops)
  // 2xl: 1536px and up (2x extra-large devices)
  // eg: className="mx-auto md:mx-0 w-44"
  // In this example, the image will have a horizontal margin of auto (centered) on small screens (below 768px), and a horizontal margin of 0 (aligned to the left) on medium screens and above (768px and up). The width of the image will be 44 units (which is 11rem or 176px) regardless of the screen size. This allows us to create a responsive layout that adjusts the positioning of elements based on the screen size, providing an optimal viewing experience across different devices.
  return (
    <div className="absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between">
      <img
        className="mx-auto md:mx-0 w-44"
        src={netflixLogo}
        alt="Netflix"
      />
      {/* only load this when we have an user */}
      {user && (
        <div className="flex items-center gap-3 p-2 justify-between">
          {/* Select languages drop down */}
          {showGptSearch && (
            <select
              className="p-2 m-2 bg-gray-900 text-white"
              onChange={handleLanguageChange}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}
          <button
            className="py-2 px-4 mx-4 my-2 bg-purple-800 text-white rounded-lg"
            onClick={handleGptSearchClick}
          >
            {showGptSearch ? "Homepage" : "GPT Search"}
          </button>
          <img
            className="hidden md:block w-12 h-12"
            alt="User avatar"
            src={avatarSrc}
          />
          <button onClick={handleSignOut} className="font-bold text-white">
            (Sign Out)
          </button>
        </div>
      )}
    </div>
  );
};
export default Header;
