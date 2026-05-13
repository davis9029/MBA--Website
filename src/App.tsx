/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contactos from "./pages/Contactos";
import News from "./pages/News";
import { UIProvider } from "./context/UIContext";

export default function App() {
  return (
    <UIProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/noticias" element={<News />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UIProvider>
  );
}
