import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/reset.css";
import Portfolio from "./Portfolio";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Portfolio />
    <Analytics />
  </StrictMode>,
);
