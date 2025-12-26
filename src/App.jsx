import React from "react";
import Loader from "./Component/Global/Loader.jsx";
import Navbar from "./Component/Global/Navbar.jsx";
import Footer from "./Component/Global/Footer.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import { Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Collation from "./Pages/Collation.jsx";
import Servicase from "./Pages/Servicase.jsx";
import Contact from "./Pages/Contact.jsx";
import ScrollToTop from "./Component/Global/ScrollToTop.jsx";
import Greys from "./Component/Collation/Greys.jsx";
import Fabric from "./Component/Collation/Fabric.jsx";
import Cloths from "./Component/Collation/Cloths.jsx";
import Adminpanel from "./Pages/Adminpanel.jsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/collation" element={<Collation />} />
        <Route path="/services" element={<Servicase />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collation/kurtis" element={<Cloths />} />
        <Route path="/collation/greys" element={<Greys />} />
        <Route path="/collation/cloth" element={<Fabric />} />
        <Route path="/Adminpanel" element={<Adminpanel />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
