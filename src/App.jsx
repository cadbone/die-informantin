import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import News from "./pages/News";
import Article from "./pages/Article";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";

function Layout({ children }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#f1faee" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@400;500;700&display=swap"
        rel="stylesheet"
      />
      <Navbar scrolled={scrolled} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/news"
          element={
            <Layout>
              <News />
            </Layout>
          }
        />
        <Route
          path="/artikel/:slug"
          element={
            <Layout>
              <Article />
            </Layout>
          }
        />
        <Route
          path="/impressum"
          element={
            <Layout>
              <Impressum />
            </Layout>
          }
        />
        <Route
          path="/datenschutz"
          element={
            <Layout>
              <Datenschutz />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
