
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

import Layout from "./layouts/Layout";

import Home from "./pages/Home";
import CardMaker from "./pages/CardMaker";
import DecorateTree from "./pages/DecorateTree";
import SurpriseGifts from "./pages/SurpriseGifts";
import SharedGreeting from "./pages/SharedGreeting";
import ChristmasMagic from "./pages/ChristmasMagic";
import ChristmasSurprise from "./pages/ChristmasSurprise";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

// Track React Router page changes with GoatCounter
function GoatCounterTracker() {
  const location = useLocation();

  useEffect(() => {
    if (window.goatcounter?.count) {
      window.goatcounter.count({
        path: location.pathname + location.search,
        title: document.title,
      });
    }
  }, [location.pathname, location.search]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <GoatCounterTracker />

      <Routes>
        {/* Full-screen Christmas Surprise */}

        <Route
          path="/surprise"
          element={<ChristmasSurprise />}
        />

        {/* Main Website */}

        <Route element={<Layout />}>

          <Route index element={<Home />} />

          <Route
            path="card-maker"
            element={<CardMaker />}
          />

          <Route
            path="decorate-tree"
            element={<DecorateTree />}
          />

          <Route
            path="surprise-gifts"
            element={<SurpriseGifts />}
          />

          <Route
            path="christmas-magic"
            element={<ChristmasMagic />}
          />

          <Route
            path="greeting"
            element={<SharedGreeting />}
          />

          <Route
            path="about"
            element={<About />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Route>
      </Routes>
    </HashRouter>
  );
}
