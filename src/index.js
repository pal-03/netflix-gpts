import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // remove the strict mode as it is causing the useEffect hook to run twice in development mode, which is not the intended behavior. Strict mode is a development tool that helps identify potential problems in an application, but it can cause certain hooks to run twice, which can lead to unexpected behavior. By removing strict mode, we can ensure that the useEffect hook runs only once as intended.
  // why does it run twice in strict mode? Strict mode intentionally double-invokes certain lifecycle methods and hooks (like useEffect) to help identify side effects and ensure that components are resilient to being mounted and unmounted multiple times. This is a development-only feature and does not affect production builds. However, it can lead to confusion when hooks run twice, which is why it's often recommended to remove strict mode during development if it causes issues with the expected behavior of hooks.
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
