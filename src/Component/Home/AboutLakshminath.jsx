import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import abouthomeimage from "../../assets/Home/about.jpg";
import { useNavigate } from "react-router-dom";

const AboutLakshminath = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        fontFamily: "font2",
        paddingTop: { xs: "40px", sm: "60px", md: "80px", lg: "100px" },
        py: { xs: "30px", sm: "40px", md: "50px", lg: "50px" },
        width: "100%",
        bgcolor: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box
          sx={{
            borderTop: "1px solid #cdcdcd7e",
            paddingTop: "20px",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: { xs: 2, sm: 0 },
            pb: { xs: "20px", sm: "30px" },
          }}
        >
          <Typography
            sx={{
              textAlign: { xs: "start", sm: "center" },
              fontFamily: "font3",
              fontSize: { xs: "9vw", sm: "6vw", md: "3vw" },
              color: "#000",
            }}
          >
            About Lakshminath
          </Typography>

    <Button
      sx={{
        bgcolor: "#D9F3C4",
        color: "#000",
        px: { xs: 3, sm: 4 },
        py: { xs: 1, sm: 1.5 },
        borderRadius: "30px",
        textTransform: "none",
        fontSize: { xs: "3.5vw", sm: "1.2vw" },
        fontWeight: 500,
        transition: "0.3s",
        "&:hover": {
          bgcolor: "#C8EAB2",
          transform: "scale(1.05)",
        },
      }}
      onClick={() => {
        navigate("/about");
        window.scrollTo(0, 0); // scroll to top on navigate 🚀
      }}
    >
      Discover More
    </Button>
        </Box>

        {/* Text Section */}
        <Typography
          sx={{
            fontSize: { xs: "4vw", sm: "2vw", md: "1.1vw" },
            color: "#000000d9",
            lineHeight: { xs: 1.7, sm: 1.9, md: 2 },
            letterSpacing: "0.3px",
            textAlign: "justify",
            textIndent: { xs: "30px", sm: "40px", md: "50px" },
            pb: { xs: "25px", sm: "40px" },
            fontWeight: 400,
            mx: "auto",
            position: "relative",
            zIndex: 2,
          }}
        >
          Founded in 2020, Lakshminath was born from a passion for blending
          tradition with modern fashion. Every design is handcrafted with care,
          celebrating culture, creativity, and individuality. Our collections
          are a perfect balance of elegance and contemporary style, designed to
          make every outfit a statement. From premium fabrics to meticulous
          detailing, we ensure quality in every stitch. At Lakshminath, fashion
          is not just clothing—it’s an expression of identity, artistry, and
          timeless charm.
        </Typography>
      </Container>

      {/* Fixed Background Image Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "300px", sm: "450px", md: "600px" },
          mt: { xs: "20px", sm: "40px" },
          borderRadius: "40px",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            backgroundImage: `url(${abouthomeimage})`,
            backgroundAttachment: "fixed", // key for static scroll effect
            backgroundPosition: "center",
            backgroundSize: "cover",
            width: "100%",
            height: "100%",
            borderRadius: "40px",
            transition: "transform 0.5s ease-out",
          }}
        />
      </Box>
    </Box>
  );
};

export default AboutLakshminath;
