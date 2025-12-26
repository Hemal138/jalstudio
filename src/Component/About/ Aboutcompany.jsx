import { Box, Container, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import aboutcompanyimage from "../../assets/About/aboutcompany.jpg";

const Aboutcompany = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scale = 1 + scrollY * 0.0001; // tweak for zoom intensity

  return (
    <Box
      sx={{
        marginTop: { xs: "80px", sm: "120px", md: "160px", lg: "200px" },
        py: { xs: 4, sm: 6, md: 8 },
      }}
    >
      <Container maxWidth="xl">
        {/* Title */}
        <Box
          sx={{
            fontFamily: "font3",
            fontSize: { xs: "7vw", sm: "5vw", md: "3vw" },
            fontWeight: "bold",
            mb: 4,
            textAlign: "center",
          }}
        >
          About Company
        </Box>

        {/* Zooming Image */}
        <Box sx={{ overflow: "hidden", borderRadius: "30px" }}>
          <motion.img
            src={aboutcompanyimage}
            alt="About Company"
            style={{ borderRadius: "30px", width: "100%" }}
            animate={{ scale: scale }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
        </Box>

        {/* Text Content */}
        <Box
          sx={{
            fontFamily: "font2",
            mt: { xs: 3, sm: 4, md: 6 }, // responsive margin top
            px: { xs: 2, sm: 4, md: 0 }, // responsive padding for mobile
          }}
        >
          {/* Main Title */}
          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "8vw", sm: "5vw", md: "3vw" },
              fontFamily:"font3",
              mb: { xs: 1.5, sm: 2, md: 3 },
              textAlign: { xs: "center", md: "start" },
              
            }}
          >
            The Journey of Tradition & Fashion
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "4vw", sm: "2.5vw", md: "1.5vw" },
              fontWeight: 500,
              mb: { xs: 2, sm: 3, md: 4 },
              textAlign: { xs: "center", md: "start" },
            }}
          >
            From Gujarat to Global
          </Typography>

          {/* Paragraph */}
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "3.5vw", sm: "2vw", md: "1.2vw" },
              lineHeight: { xs: 1.6, sm: 1.8, md: 2 },
              textAlign: { xs: "center", md: "start" },
              color: "#929292",
              mx: { xs: "auto", md: 0 }, // center on mobile
            }}
          >
            Our journey began in the heart of Gujarat, where textiles and
            traditions are woven together for centuries. Inspired by the rich
            culture of handloom, embroidery, and royal attire, we started our
            clothing business with a vision — to bring the timeless beauty of
            Gujarati craftsmanship into modern fashion. From the bustling lanes
            of Surat, Ahmedabad, and Rajkot, where vibrant fabrics like
            Bandhani, Patola, and Silk have flourished, we took inspiration to
            create a brand that celebrates both tradition and trend. Every
            outfit we design carries a touch of Gujarat — be it the mirror work
            that reflects joy, the bandhani that tells stories of festivals, or
            the silk that defines luxury. What began as a small venture with a
            few designs has now grown into a trusted name for quality,
            creativity, and authenticity. With every collection, we stay true to
            our roots while embracing new-age fashion, making sure that each
            piece is not just clothing, but a cultural expression.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Aboutcompany;
