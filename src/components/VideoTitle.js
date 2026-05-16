const VideoTitle = ({ title, overview }) => { // The VideoTitle component is responsible for rendering the title and overview of the main movie that is currently playing. It will receive the title and overview as props from the MainContainer component and render them in a visually appealing way. We will also add two buttons, "Play" and "More Info", to allow users to interact with the main movie. The "Play" button will be styled with a white background and black text, while the "More Info" button will have a gray background with white text and some opacity to differentiate it from the "Play" button. We will use Tailwind CSS classes to style the VideoTitle component and make it look good on different screen sizes.

  // we will return a div that contains the title, overview, and buttons. The div will be styled to take up the full width of the screen and maintain an aspect ratio of 16:9 using Tailwind CSS classes. We will also add some padding and position the text and buttons absolutely to overlay them on top of the video background. The title will be rendered as an h1 element with a large font size and bold weight, while the overview will be rendered as a paragraph with some padding and a smaller font size. The buttons will be styled with Tailwind CSS classes to give them a distinct appearance and hover effects.

  // bg-gradient-to-r from-black --- IGNORE ---
  // This Tailwind CSS class creates a background gradient that transitions from black on the left to transparent on the right. The "bg-gradient-to-r" class specifies that the gradient should go from left to right, and the "from-black" class specifies that the starting color of the gradient is black. This creates a visually appealing effect where the text and buttons are more visible against the video background, especially on the left side where the gradient is darker.
  return (
    <div className="w-screen aspect-video pt-[20%] px-6 md:px-24 absolute text-white bg-gradient-to-r from-black">
      <h1 className="text-2xl md:text-6xl font-bold">{title}</h1>
      <p className="hidden md:inline-block py-6 text-lg w-1/4">{overview}</p>
      <div className="my-4 md:m-0">
        <button className=" bg-white text-black py-1 md:py-4 px-3 md:px-12 text-xl  rounded-lg hover:bg-opacity-80">
          ▶️ Play
        </button>
        <button className="hidden md:inline-block mx-2  bg-gray-500 text-white p-4 px-12 text-xl bg-opacity-50 rounded-lg">
          More Info
        </button>
      </div>
    </div>
  );
};
export default VideoTitle;