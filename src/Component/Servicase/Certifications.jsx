import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import BadgeIcon from "@mui/icons-material/Badge";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

const certifications = [
  {
    icon: <BadgeIcon sx={{ fontSize: 45, color: "#fff" }} />,
    title: "GST Registered Manufacturer",
    desc: "Legal invoicing & seamless domestic dispatch.",
  },
  {
    icon: <WorkspacePremiumIcon sx={{ fontSize: 45, color: "#fff" }} />,
    title: "IEC (Import Export Code)",
    desc: "Export-ready compliance for international trade.",
  },
  {
    icon: <VerifiedIcon sx={{ fontSize: 45, color: "#fff" }} />,
    title: "Quality Inspection",
    desc: "All products go through multi-stage QC checks.",
  },
];

const Certifications = () => {
  return (
    <Box
      sx={{
        width: "100%",
        background: "#FFFFFF",
        py: { xs: 12, md: 16 },
      }}
    >
      <Container maxWidth="lg">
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
          Business Certifications
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#555",
            fontSize: { xs: "4vw", md: "1.15vw" },
            maxWidth: 600,
            mx: "auto",
            mb: 10,
            lineHeight: 1.6,
          }}
        >
          Trusted by wholesalers, retailers, and importers thanks to verified
          compliance & documentation support.
        </Typography>

        {/* Icons Row */}
        <Grid container spacing={5} justifyContent="center">
          {certifications.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Box
                sx={{
                  background: "#F7F7F7",
                  borderRadius: "18px",
                  textAlign: "center",
                  p: 6,
                  minHeight: 260,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  transition: "0.4s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 45px rgba(0,0,0,0.12)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 90,
                    height: 90,
                    mx: "auto",
                    borderRadius: "20px",
                    background:
                      "linear-gradient(to bottom right, #1e3a1e, #0d1b0e)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                    mb: 3,
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  sx={{
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    mb: 1,
                    color: "#111",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#555",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    maxWidth: "90%",
                    mx: "auto",
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default Certifications;
