import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./Home.css";

import Registration from "./pages/Registration";
import Verification from "./pages/Verification";
import Services from "./pages/Services";
import Game from "./pages/Game";
import Win from "./pages/Win";
import Oops from "./pages/Oops";
import Congratulations from "./pages/Congratulation";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/oops" element={<Oops />} />
        <Route path="/congratulations" element={<Congratulations />} />
        <Route path="/game" element={<Game />} />
         <Route path="/win" element={<Win />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;