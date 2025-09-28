import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./assets/pages/Homepage.jsx";
import MoviePage from "./assets/pages/MoviePage.jsx";
import "./styles/main.css";
import App from "./App.jsx";
import NavBar from "./assets/Components/NavBar.jsx";
import TvsPage from "./assets/pages/TvsPage.jsx";
import MoviesPage from "./assets/pages/MoviesPage.jsx";

import MediaPage from "./assets/pages/MoviePage.jsx";
import TvPage from "./assets/pages/TvPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Homepage />} />

        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/tv" element={<TvsPage />} />

        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/tv/:id" element={<TvPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
