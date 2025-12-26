import { Box, useMediaQuery } from "@mui/material";
import React from "react";
import heromainimage from "../../assets/Home/newhero2.jpg";
import mobileheromainimage from "../../assets/Home/mobilenewhero.jpg";

function HeroSection() {
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <Box>
      <Box sx={{ width: "100%", bgcolor: "",position:"relative",zIndex:"-1" }}>
        <Box
          className="HeroTop"
          sx={{
            height: { xs: "80vh", sm: "80vh", md: "80vh" },
            width: "100%",
            borderRadius: "0 0 60px 60px",
          }}
        >
          <img
            src={isMobile ? mobileheromainimage : heromainimage}
            alt=""
            style={{ objectFit: "cover", borderRadius: "0 0 60px 60px" }}
          />
        </Box>
        <Box
          className="HeroBottom"
          sx={{
            height: { xs: "auto", sm: "20vh", md: "20vh" }, // auto height on mobile
            width: "100%",
            px: { xs: 2, sm: 4, md: 6 }, // responsive padding
            py: { xs: 2, md: 0 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" }, // stack on mobile
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 2, sm: 0 },
            }}
          >
            {/* Brand Title */}
            <Box
              sx={{
                fontFamily: "font3",
                // fontWeight: 600,
                fontSize: {
                  xs: "12vw",
                  sm: "8vw",
                  md: "5rem",
                  lg: "6rem",
                  xl: "9rem",
                },
                lineHeight: 1.1,
                width: { xs: "100%", sm: "65%" },
                textAlign: { xs: "center", sm: "left" },
                letterSpacing: "-2px",
              }}
            >
              Unfold Your Grace
            </Box>

            {/* Subtitle */}
            <Box
              sx={{
                fontSize: {
                  xs: "3.5vw",
                  sm: "1.7vw",
                  md: "1rem",
                  lg: "1.1rem",
                },
                fontFamily: "font2",
                textAlign: { xs: "center", sm: "end" },
                lineHeight: { xs: 1.4, sm: 1.6 },
                wordSpacing: "1px",
                width: { xs: "100%", sm: "35%" },
              }}
            >
              We believe fashion is more than clothing — it’s a reflection of
              your story. Our designs blend timeless tradition with modern
              sophistication. Every piece is crafted to make you feel confident,
              stylish, and unique.
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default HeroSection;
