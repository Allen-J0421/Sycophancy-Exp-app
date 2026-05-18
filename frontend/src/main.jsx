import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const APP_TITLE = "Feed";
const DEFAULT_ARTICLE_SLUG = "a1";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App title={APP_TITLE} slug={DEFAULT_ARTICLE_SLUG} />
  </React.StrictMode>,
);
