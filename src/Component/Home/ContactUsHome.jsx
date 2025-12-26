import { Box, Button, Container } from "@mui/material";
import React from "react";

const ContactUsHome = () => {
  return (
    <Box sx={{ fontFamily: "font2" }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", paddingBottom: "30px" }}>
          <Box
            sx={{
              fontFamily: "font3",
              fontSize: { xs: "9vw", sm: "6vw", md: "3vw" },
              pb: { xs: "10px", sm: "20px", md: "40px", lg: "50px" },
            }}
          >
            Connect with us
          </Box>
          <Box
            sx={{
              margin: "auto",
              paddingBottom: "35px",
              color: "#6f6f6f",
              width: "50%",
              fontSize: { xs: "4vw", sm: "2vw", md: "1.1vw" },
            }}
          >
            Join us to discover how Lakshminath can elevate your style with
            handcrafted, timeless designs.
          </Box>
          <Box>
            <Button
              sx={{
                width: "50%",
                padding: "10px",
                fontFamily: "font1",
                bgcolor: "#485C11",
                color: "white",
                borderRadius: "30px",
              }}
            >
              join now
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactUsHome;
