import "./App.css";
import { LandingPage } from "./pages/landing";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DocsPage } from "./pages/docs";
import { API } from "./pages/api";
import { PricingPage } from "./pages/pricing";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/api" element={<API />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
