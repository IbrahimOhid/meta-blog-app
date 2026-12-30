import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { ThemeContext } from "./context/ThemeContext";
import { useState } from "react";
import BlogProvider from "./context/BlogContext";

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <BlogProvider>
        <Navbar />
        <main className={`${darkMode ? "dark" : ""}`}>
          <Outlet />
        </main>
        <Footer />
      </BlogProvider>
    </ThemeContext.Provider>
  );
};

export default App;
