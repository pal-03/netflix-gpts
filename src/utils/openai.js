import OpenAI from "openai";

const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
const allowBrowserOpenAI =
  process.env.REACT_APP_ENABLE_BROWSER_OPENAI === "true";

// we will create an instance of the OpenAI client using the OpenAI class from the openai package. We will pass the API key as a configuration option when creating the instance. We will also set the dangerouslyAllowBrowser option to true to allow the OpenAI client to be used in a browser environment. If the API key is not available, we will set the openai variable to null. We will export the openai instance and a boolean variable hasOpenAIKey that indicates whether the API key is available or not. This setup allows us to use the OpenAI client in our application while also handling the case where the API key is missing.
const openai = apiKey && allowBrowserOpenAI
  ? new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true, // This option allows the OpenAI client to be used in a browser environment. By default, the OpenAI client is designed to be used in a server environment and may not work properly in a browser due to security restrictions and the way it handles API requests. Setting dangerouslyAllowBrowser to true allows us to bypass these restrictions and use the OpenAI client directly in our React application running in the browser. However, it's important to note that using this option can have security implications, so it should be used with caution and only if you understand the risks involved. In our case, since we are building a client-side application that needs to interact with the OpenAI API, we need to enable this option to allow our app to function properly.
    })
  : null;

export default openai;
export const hasOpenAIKey = Boolean(apiKey);
export const canUseBrowserOpenAI = Boolean(apiKey && allowBrowserOpenAI);
