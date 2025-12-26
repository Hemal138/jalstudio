import { Box, Container } from '@mui/material';
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

import trustedbrnad1 from '../../assets/Home/TrustedBrand1-removebg-preview.png';
import trustedbrnad2 from '../../assets/Home/TrustedBrand2-removebg-preview.png';
import trustedbrnad3 from '../../assets/Home/TrustedBrand3-removebg-preview.png';
import trustedbrnad4 from '../../assets/Home/TrustedBrand4-removebg-preview.png';
import trustedbrnad5 from '../../assets/Home/TrustedBrand5-removebg-preview.png';
import trustedbrnad6 from '../../assets/Home/TrustedBrand6-removebg-preview.png';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger); // only GSAP plugins

function Trusted() {
  const brands = [trustedbrnad1,trustedbrnad2, trustedbrnad3, trustedbrnad4, trustedbrnad5, trustedbrnad6]
    // Ref for heading text
  const textRef = useRef(null);


  // Refs for brand logos
  const brandRefs = useRef([]);
  brandRefs.current = []; // reset refs on render

  /**
   * Animate heading text on scroll using SplitType + GSAP
   */
  useGSAP(() => {
    const split = new SplitType(textRef.current, { types: "chars" });

    gsap.from(split.chars, {
      x: 50,
      opacity: 0,
      ease: "power4.out",
      stagger: 0.04,
      scrollTrigger: {
        trigger: textRef.current,  // animate when heading enters viewport
        start: "top 80%",
        end: "top 50%",
        scrub: true,               // smooth animation following scroll
        markers: true,             // optional, shows debugging markers
      },
    });

    // Cleanup when component unmounts
    return () => split.revert();
  }, []);

  /**
   * Animate brand logos on scroll
   */
  useGSAP(() => {
    gsap.from(brandRefs.current, {
      y: -50,
      opacity: 0,
      rotate: 3,
      duration: 2,
      stagger: 0.2,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: brandRefs.current[0], // first logo as scroll trigger
        start: "top 80%",
        end: "top 30%",
        scrub: true,
        markers: false,
      },
    });
  }, []);

  return (
    <Box sx={{ py: { xs: 4, md: 6 }, borderTop: "2px solid #929292", borderRadius: "60px 60px 0 0" }}>
      <Container maxWidth="xl">
        <Box ref={textRef} sx={{ color: "#6F6F6F", fontFamily: "font2", fontSize: { xs: "4vw", sm: "2vw", md: "1.2vw" }, textAlign: { xs: "center", md: "left" }, mb: { xs: 2, sm: 3 } }}>
          Trusted by:
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: { xs: 2, sm: 3, md: 4 } }}>
          {brands.map((logo, index) => (
            <Box
              ref={el => brandRefs.current[index] = el}
              key={index}
              sx={{ flex: { xs: "1 1 40%", sm: "1 1 25%", md: "1 1 15%" }, display: "flex", justifyContent: "center", alignItems: "center", maxWidth: { xs: "140px", sm: "180px", md: "220px" } }}
            >
              <img
                src={logo}
                alt={`brand-${index}`}
                style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "contain", transition: "all 0.3s ease-in-out", filter: "brightness(0.95) contrast(1.1) saturate(1.2)" }}
              />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Trusted;
