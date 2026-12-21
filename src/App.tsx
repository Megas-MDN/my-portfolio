import { Route, Routes } from "react-router";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import PortfolioProvider from "./context/PortfolioProvider";
import { Home, About, Contact, Projects, NotFound } from "./pages";

function App() {
  return (
    <PortfolioProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </PortfolioProvider>
  );
}

export default App;
