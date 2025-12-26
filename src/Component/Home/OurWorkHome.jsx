import { Box, Container } from "@mui/material";
import React from "react";
import ourworkimage from "../../assets/Home/ourworkimage.jpg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const OurWorkHome = () => {
  const abouthomeimage = useRef(null);


  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(abouthomeimage.current, {
      x:1000,
      scrollTrigger: {
        trigger: abouthomeimage.current,
        start: "top 170%",
        end: "top -90%",
        scrub: true,
        // markers: true,
      },
    });
  });

  return (
    <Box
      sx={{
        overflow:"hidden",
        fontFamily: "font2",
        py: { xs: "30px", sm: "40px", md: "60px", lg: "90px" },
        width: "100%",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: { xs: 4, md: 6 },
          }}
        >
          {/* LEFT SECTION */}
          <Box
            sx={{
              // borderTop: "1px solid #cdcdcd7e",
              pt: { xs: "30px", md: "50px" },
              width: { xs: "100%", md: "50%" },
            }}
          >
            <Box
              sx={{
                fontSize: { xs: "8vw", sm: "5vw", md: "3vw" },
                fontFamily: "font3",
                pb: "20px",
              }}
            >
              Our Work
            </Box>

            <Box
              sx={{
                fontFamily: "font2",
                color: "#6f6f6f",
                pb: "40px",
                fontSize: { xs: "4vw", sm: "2.5vw", md: "1.2vw" },
                lineHeight: 1.7,
              }}
            >
              At Lakshminath, every design is crafted with care and passion. Our
              work reflects a perfect blend of tradition and modernity, bringing
              elegance and style to every piece. From handcrafted details to
              thoughtfully curated collections, we create fashion that tells
              your story.
            </Box>

            {/* POINTS */}
            <Box>
              {[
                "Design Inspiration – Blending tradition with modern trends.",
                "Creative Process – Transforming ideas into timeless art.",
                "Artisan Craft – Meticulous stitching & detailing.",
                "Quality Finish – Thorough check & perfect packaging.",
              ].map((text, index) => (
                <Box
                  key={index}
                  sx={{
                    borderTop: "1px solid #cdcdcd7e",
                    pt: "25px",
                    pb: "20px",
                    fontSize: { xs: "3.5vw", sm: "2vw", md: "1vw" },
                    lineHeight: 1.5,
                  }}
                >
                  <span
                    style={{
                      color: "#5c5c5cff",
                      paddingRight: "20px",
                      fontFamily: "font1",
                    }}
                  >
                    {`0${index + 1}`}
                  </span>
                  {text}
                </Box>
              ))}
            </Box>
          </Box>

          {/* RIGHT SECTION */}
          <Box
            ref={abouthomeimage}
            sx={{
              width: { xs: "100%", md: "45%" },
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              minHeight: { xs: "250px", sm: "300px", md: "400px", lg: "500px" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={ourworkimage}
              alt="Lakshminath work"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurWorkHome;
