
import {
  HashRouter,
  Routes,
  Route,
} from "react-router-dom";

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

export default function App() {
  return (
    <HashRouter>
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
