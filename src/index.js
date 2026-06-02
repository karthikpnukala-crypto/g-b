import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { preventZoom } from "./lib/preventZoom";
import "./styles/global.css";

function Root() {
  useEffect(() => preventZoom(), []);
  return <App />;
}

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);

