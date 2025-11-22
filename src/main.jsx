import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext";
import "./styles/global.css";
import "swiper/css";
import "aos/dist/aos.css";
import "./styles/main.css";
// For Swiper.js
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// For AOS animations
import "aos/dist/aos.css";
import "./styles/main.css"


const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
