import React from "react";
import HeroSection from "../Component/Home/HeroSection";
import Trusted from "../Component/Home/Trusted";
import CollationHome from "../Component/Home/CollationHome";
import BeyondFashionHome from "../Component/Home/BeyondFashionHome";
import VideoHome from "../Component/Home/VideoHome";
import OurWorkHome from "../Component/Home/OurWorkHome";
import GownSectionhome from "../Component/Home/GownSectionhome";
import AboutLakshminath from "../Component/Home/AboutLakshminath";
import ContactUsHome from "../Component/Home/ContactUsHome";

function Home() {
  return (
    <>
    
        <HeroSection />
        {/* <Trusted /> */}
        <CollationHome />
        <BeyondFashionHome />
        <VideoHome />
        <OurWorkHome />
        <GownSectionhome />
        <AboutLakshminath />
        <ContactUsHome />
      
    </>
  );
}

export default Home;
