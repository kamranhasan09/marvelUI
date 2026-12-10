import { lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "./marvel/components/mainLayout";

const Home = lazy(() => import("./marvel/pages/home/Home"));
const Movies = lazy(() => import("./marvel/pages/movies/Movies"));
const TVshows = lazy(() => import("./marvel/pages/TVshow/TVshows"));
const Comics = lazy(() => import("./marvel/pages/comics/Comics"));
const NotFound = lazy(() => import("./marvel/pages/NotFound"));
const Games = lazy(() => import("./marvel/pages/games/Games"));

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tvshows" element={<TVshows />} />
          <Route path="/comics" element={<Comics />} />
          <Route path="/games" element={<Games />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
