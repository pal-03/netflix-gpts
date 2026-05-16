import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => { // need movieId to fetch the background video
  // we will use the useSelector hook to access the trailerVideo from the store. The trailerVideo in the store will be updated by the useMovieTrailer hook, which will fetch the trailer video for the given movieId from the TMDB API and dispatch an action to update the store with the fetched trailer video data. We will check if the trailerVideo has a key property before rendering the iframe to display the video background. If the trailerVideo does not have a key property, we will render a placeholder div with a black background to indicate that there is no video available.
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieId);

  // if the trailerVideo does not have a key property, we will return a div with a black background to indicate that there is no video available. This is important because when the component first mounts, the trailerVideo in the store will be null until we fetch the data from the TMDB API and update the store. By checking if the trailerVideo has a key property before rendering, we can ensure that we only render the iframe to display the video background when we have valid trailer video data to display. If there is no valid trailer video data, we can still provide a visual indication (a black background) to the user instead of rendering an empty or broken video player.
  if (!trailerVideo?.key) {
    return <div className="w-screen aspect-video bg-black" />;
  }

  return (
    // we will render an iframe to display the video background using the YouTube embed URL format. The src of the iframe will be constructed using the key property of the trailerVideo, which is the unique identifier for the YouTube video. We will also include query parameters to autoplay the video and mute it by default. The allow attribute of the iframe will specify the permissions for the embedded video, such as allowing autoplay, clipboard write, encrypted media, gyroscope, picture-in-picture, and web share. We will also set the title attribute of the iframe for accessibility purposes. The iframe will be styled to take up the full width of the screen and maintain an aspect ratio of 16:9 using Tailwind CSS classes.

    // what is an iframe? An iframe (short for inline frame) is an HTML element that allows you to embed another HTML document within the current document. In this case, we are using an iframe to embed a YouTube video player within our application. The src attribute of the iframe specifies the URL of the YouTube video that we want to embed, and the allow attribute specifies the permissions for the embedded video, such as allowing autoplay, clipboard write, encrypted media, gyroscope, picture-in-picture, and web share. The title attribute provides a title for the iframe content for accessibility purposes. By using an iframe, we can display the YouTube video as a background in our application without having to directly integrate with the YouTube API or handle video playback ourselves.

    // inside jsx the attrbutes of the iframe should be in camelCase, so we will use allow instead of allowfullscreen and autoplay instead of autoplay. The query parameters in the src URL will also be in camelCase, so we will use autoplay=1 and mute=1 to enable autoplay and mute the video by default.
    // allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" --- IGNORE ---
    // allow property of the iframe specifies the permissions for the embedded video. In this case, we are allowing the following permissions:
    // - accelerometer: Allows the video to access the device's accelerometer data.
    // - autoplay: Allows the video to play automatically without user interaction.
    // - clipboard-write: Allows the video to write to the clipboard (e.g., for sharing).
    // - encrypted-media: Allows the video to play encrypted media content.
    // - gyroscope: Allows the video to access the device's gyroscope data.
    // - picture-in-picture: Allows the video to be played in picture-in-picture mode.
    // - web-share: Allows the video to use the Web Share API for sharing content.
    // w-screen: This Tailwind CSS class sets the width of the element to 100% of the viewport width.
    // aspect-video: This Tailwind CSS class sets the aspect ratio of the element to 16:9, which is a common aspect ratio for videos. It ensures that the height of the element is automatically adjusted based on its width to maintain the specified aspect ratio.
    <div className=" w-screen">
      <iframe
        className="w-screen aspect-video"
        src={
          "https://www.youtube.com/embed/" +
          trailerVideo?.key +
          "?&autoplay=1&mute=1"
        }
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      ></iframe>
    </div>
  );
};
export default VideoBackground;
