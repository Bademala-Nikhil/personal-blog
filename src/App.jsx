import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import About from "./pages/About";

import Profile from "./pages/Profile";
import Works from "./pages/Works";
function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/about" element={<About />} />
       
        <Route path="/profile" element={<Profile />} />
        <Route path="/works" element={<Works />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App