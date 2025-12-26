import { Box, Container, Typography } from "@mui/material";
import React, { useRef } from "react";
import gownhome from "../../assets/Home/gownHome.jpeg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GownSectionhome = () => {
  
    const gownhomesection = useRef(null)

  useGSAP(()=>{
    const tl = gsap.timeline();

    tl.from(gownhomesection.current, {
      x:-1000,
      scrollTrigger: {
        trigger: gownhomesection.current,
        start: "top 170%",
        end: "top -90%",
        scrub: true,
        // markers: true,
      },
    });

  })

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
          <Box
          ref={gownhomesection}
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
              src={gownhome}
              alt="Lakshminath work"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>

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
              Lakshminath Signature Georgette Gown{" "}
            </Box>

            <Box
              sx={{
                fontFamily: "font2",
                color: "#6f6f6f",
                pb: "40px",
                fontSize: { xs: "4vw", sm: "2.5vw", md: "1.2vw" },
                lineHeight: 1.7,
                paddingbottom: "10px",
              }}
            >
              Premium Georgette with soft inner lining for comfort.
            </Box>

            {/* POINTS */}
            <Box
              sx={{
                fontFamily: "font2",
                pb: "40px",
                fontSize: { xs: "4vw", sm: "2.5vw", md: "1.2vw" },
                lineHeight: 1.7,
                paddingbottom: "10px",
              }}
            >
              Intricately designed with delicate embroidery and subtle gota
              patti work, blending traditional craftsmanship with modern
              elegance.
            </Box>
            <Box
              component="ul"
              sx={{
                fontFamily: "font2",
                pb: "40px",
                fontSize: { xs: "4vw", sm: "2.5vw", md: "1.2vw" },
                lineHeight: 1.7,
                pl: { xs: 3, sm: 4 },
                listStylePosition: "inside",
                color: "#272727ff",
              }}
            >
              <Typography
                component="li"
                sx={{
                  mb: 1,
                  fontSize: { xs: "4vw", sm: "2.5vw", md: "1.1vw" },
                }}
              >
                Lightweight and breathable
              </Typography>
              <Typography
                component="li"
                sx={{
                  mb: 1,
                  fontSize: { xs: "4vw", sm: "2.5vw", md: "1.1vw" },
                }}
              >
                Flowy silhouette perfect for all occasions
              </Typography>
              <Typography
                component="li"
                sx={{ fontSize: { xs: "4vw", sm: "2.5vw", md: "1.1vw" } }}
              >
                Hand-finished details for a luxurious look
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "#4d4d4dff" }}>
                Hemal Kumabhni
              </Typography>
              <Typography
                sx={{
                  color: "#485C11",
                  fontSize: {
                    xs: "3.5vw", // mobile (smallest)
                    sm: "2.5vw", // tablets
                    md: "1.2vw", // laptops
                    lg: "1vw", // desktops
                  },
                  fontWeight: 500,
                }}
              >
                Head of Design
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default GownSectionhome;
