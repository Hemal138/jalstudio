import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import PublicIcon from "@mui/icons-material/Public";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

// Logos placeholder (replace with real images later if you want)
const logisticsPartners = [
  { name: "DHL", icon: <LocalShippingIcon sx={{ fontSize: 40 }} /> },
  { name: "FedEx", icon: <FlightTakeoffIcon sx={{ fontSize: 40 }} /> },
  { name: "Aramex", icon: <LocalShippingIcon sx={{ fontSize: 40 }} /> },
];

const GlobalReach = () => {
  return (
    <Box
      sx={{
        width: "100%",
        background: "#F5F5F3",
        py: { xs: 12, md: 16 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Map Overlay */}
      <Box
        component="img"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/2000px-World_map_-_low_resolution.svg.png"
        alt="world map"
        sx={{
          position: "absolute",
          opacity: 0.08,
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "95%",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        
        {/* Heading */}
        <Typography
          sx={{
            textAlign: "center",
            fontSize: { xs: "9vw", md: "3.2vw" },
            fontWeight: 900,
            textTransform: "uppercase",
            mb: 2,
          }}
        >
          Global Shipping
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            mb: 10,
            maxWidth: 600,
            mx: "auto",
            fontSize: { xs: "4vw", md: "1.1vw" },
            color: "#555",
            lineHeight: 1.6,
          }}
        >
          We deliver premium apparel to retailers across India & worldwide 
          with full logistics & export compliance support.
        </Typography>

        {/* Flags / Regions */}
        <Grid container spacing={3} justifyContent="center" mb={10}>
          {[
            "India",
            "UAE",
            "USA & Canada",
            "Europe",
            "Australia",
            "South Africa",
          ].map((region, i) => (
            <Grid key={i} item>
              <Box
                sx={{
                  px: 4,
                  py: 1.6,
                  borderRadius: "35px",
                  bgcolor: "#FFF",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,0.08), inset 0 0 10px rgba(255,255,255,0.4)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  color: "#111",
                }}
              >
                {region}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Logistic Partners */}
        <Typography
          sx={{
            fontSize: "1.2rem",
            fontWeight: 700,
            textAlign: "center",
            mb: 4,
            textTransform: "uppercase",
          }}
        >
          We ship via
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {logisticsPartners.map((item, i) => (
            <Grid key={i} item>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1.5,
                  p: 2,
                }}
              >
                <Box
                  sx={{
                    width: 75,
                    height: 75,
                    backgroundColor: "#3A4A0D",
                    color: "#fff",
                    borderRadius: "16px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                  }}
                >
                  {item.icon}
                </Box>
                <Typography
                  fontWeight={700}
                  color="#111"
                  sx={{ fontSize: "1rem" }}
                >
                  {item.name}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default GlobalReach;
