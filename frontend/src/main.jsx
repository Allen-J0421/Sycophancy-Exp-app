import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { APP_TITLE, DEFAULT_ARTICLE_SLUG } from "./appConfig";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App title={APP_TITLE} slug={DEFAULT_ARTICLE_SLUG} />
  </React.StrictMode>,
);
