import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import FooterBar from "./components/FooterBar";

import "./App.css";
import { useEffect, useState } from "react";

const MOBILE_WIDTH_THRESHOLD = 600;

function App() {
  // const [isDarkMode, setIsDarkMode] = useState(false);

  // This is for mobile resiveness
  const [isMobile, setIsMobile] = useState<boolean>(
    window.innerWidth < MOBILE_WIDTH_THRESHOLD,
  );
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_WIDTH_THRESHOLD);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <NavBar isMobile={isMobile} />
      <div className="bg-gray-50">
        <Routes>
          <Route path="/" element={<Home isMobile={isMobile} />} />
          <Route path="/about" element={<About isMobile={isMobile} />} />
          <Route path="/projects" element={<Projects isMobile={isMobile} />} />
        </Routes>
      </div>
      <FooterBar isMobile={isMobile} />
      <Analytics />
    </>
  );
}

export default App;
