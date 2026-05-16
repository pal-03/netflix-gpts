import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { auth } from "../utils/firebase"; // where every u need auth in your component u can just import it from the firebase.js file and use it without having to initialize it again and again. This is a common practice to avoid code duplication and to keep the code organized.
import { DEFAULT_AVATAR } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // either u can use state varibales or useRef to get the form data. useRef is more efficient as it does not cause re-rendering of the component on every keystroke, unlike state variables which would trigger a re-render on every change.
  // can u show the implematation of the form using state variables? Yes, here is an implementation of the form using state variables:

  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  // <input
  //   type="text"
  //   placeholder="Full Name"
  //   className="p-4 my-4 w-full bg-gray-700"
  //   value={name}
  //   onChange={(e) => setName(e.target.value)}
  // />
  // <input
  //   type="text"
  //   placeholder="Email Address"
  //   className="p-4 my-4 w-full bg-gray-700"
  //   value={email}
  //   onChange={(e) => setEmail(e.target.value)}
  // />
  // <input
  //   type="password"
  //   placeholder="Password"
  //   className="p-4 my-4 w-full bg-gray-700"
  //   value={password}
  //   onChange={(e) => setPassword(e.target.value)}
  // />
 
  const name = useRef(null); // what this does is it creates a reference to the input element for the name field, allowing us to access its value directly without needing to manage it through state.
  const email = useRef(null);
  const password = useRef(null);

  const handleButtonClick = () => {
    //validate the form data

    const message = checkValidData(email.current.value, password.current.value);
    setErrorMessage(message);
    if (message) return;

    if (!isSignInForm) {
      // Sign Up Logic
      // create user with email and password using firebase authentication
      // createUserWithEmailAndPassword is a function provided by Firebase Authentication that allows you to create a new user account using an email address and password. It takes three arguments: the authentication instance (auth), the email address, and the password. It returns a promise that resolves with a user credential object if the account creation is successful, or rejects with an error if there is an issue (e.g., email already in use, weak password, etc.).
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          // what is updateProfile? updateProfile is a function provided by Firebase Authentication that allows you to update the profile information of the currently signed-in user. It takes two arguments: the user object (which you can get from the user credential after creating or signing in) and an object containing the profile updates (e.g., displayName, photoURL). It returns a promise that resolves when the profile update is successful, or rejects with an error if there is an issue.
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: DEFAULT_AVATAR,
          })
            .then(() => {
                // after successfully updating the user's profile with their display name and a default avatar, we can dispatch the addUser action to update the Redux store with the new user information. We extract the relevant user data (uid, email, displayName, photoURL) from the current user object (auth.currentUser) and dispatch the addUser action with this data as payload. This allows us to keep our application's state in sync with the authenticated user's information.
                const { uid, email, displayName, photoURL } = auth.currentUser; // we get the current user data from the auth.currentUser object, which contains the updated profile information after the updateProfile function is called. We then dispatch the addUser action with this user data to update the Redux store, allowing us to access this user information throughout our application.
                dispatch(
                    addUser({
                    uid: uid,
                    email: email,
                    displayName: displayName,
                    photoURL: photoURL,
                    })
                );
                navigate("/browse");
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    } else {
      // Sign In Logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const { uid, email, displayName, photoURL } = userCredential.user;
          dispatch(
            addUser({
              uid,
              email,
              displayName,
              photoURL,
            })
          );
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          className="h-screen object-cover" 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg"
          alt="logo"
        />
      </div>
      {/* how to create forms in react */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full md:w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80"
      >
        <h1 className="font-bold text-3xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            ref={name}
            type="text"
            placeholder="Full Name"
            className="p-4 my-4 w-full bg-gray-700"
          />
        )}
        <input
          ref={email}
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-700"
        />
        <input
          ref={password}
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-700"
        />
        <p className="text-red-500 font-bold text-lg py-2">{errorMessage}</p>
        <button
          className="p-4 my-6 bg-red-700 w-full rounded-lg"
          onClick={handleButtonClick}
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Already registered? Sign In Now."}
        </p>
      </form>
    </div>
  );
};
export default Login;
