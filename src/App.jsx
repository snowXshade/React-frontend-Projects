
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Weather from "./pages/Weather";
import Zerodha from "./pages/Zerodha";
import Spotify from "./pages/Spotify";

function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/zerodha" element={<Zerodha />} />
        <Route path="/spotify" element={<Spotify />} />
      </Routes>
    </>
  );
}

export default App;