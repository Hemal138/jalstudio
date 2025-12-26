import React from "react";
import { Box, Container, Grid, Typography, Avatar, Rating } from "@mui/material";

const testimonials = [
  {
    name: "Aisha Boutique",
    role: "Retail Store - Dubai",
    review:
      "The quality and finishing are amazing! We have repeated orders every month. Very reliable supplier.",
    img: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "StyleEra Fashion",
    role: "Online Brand - Mumbai",
    review:
      "Their private label service helped us scale fast! Fabric quality is outstanding.",
    img: "https://i.pravatar.cc/150?img=15",
  },
  {
    name: "Elegant Trends",
    role: "Importer - USA",
    review:
      "Timely deliveries and very professional communication. Highly trusted manufacturing partner.",
    img: "https://i.pravatar.cc/150?img=47",
  },
];

const Testimonials = () => {
  return (
    <Box
      sx={{
        width: "100%",
        background: "#ffffff",
        py: { xs: 12, md: 16 },
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          textAlign: "center",
          fontSize: { xs: "9vw", md: "3vw" },
          fontWeight: 900,
          textTransform: "uppercase",
          mb: 2,
        }}
      >
        What Clients Say
      </Typography>

      <Typography
        sx={{
          textAlign: "center",
          color: "#555",
          maxWidth: 600,
          mx: "auto",
          mb: 10,
          fontSize: { xs: "4vw", md: "1.2vw" },
          lineHeight: 1.6,
        }}
      >
        Trusted by boutiques, stores & brands — worldwide.
      </Typography>

      {/* Cards */}
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {testimonials.map((item, i) => (
            <Grid key={i} item xs={12} sm={6} md={4}>
              <Box
                sx={{
                  p: 4,
                  bgColor: "#fff",
                  height: "100%",
                  textAlign: "center",
                  borderRadius: "18px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  transition: "0.4s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <Avatar
                  src={item.img}
                  alt={item.name}
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    border: "3px solid #3A4A0D",
                  }}
                />

                <Rating value={5} readOnly size="medium" sx={{ mb: 1 }} />

                <Typography
                  sx={{
                    color: "#4B5563",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    mb: 2,
                  }}
                >
                  “{item.review}”
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    color: "#111",
                  }}
                >
                  {item.name}
                </Typography>

                <Typography sx={{ fontSize: "0.85rem", color: "#777" }}>
                  {item.role}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Testimonials;
