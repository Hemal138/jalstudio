import React from "react";
import { Box, Container, Typography, Grid, Button } from "@mui/material";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import CollectionsBookmarkIcon from "@mui/icons-material/CollectionsBookmark";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    icon: <AssignmentTurnedInIcon sx={{ fontSize: 40, color: "#fff" }} />,
    title: "Submit Requirement",
    desc: "Product category, MOQ, size chart & branding needs.",
  },
  {
    icon: <CollectionsBookmarkIcon sx={{ fontSize: 40, color: "#fff" }} />,
    title: "Catalogue + Quote",
    desc: "We share artwork, fabric options & wholesale pricing.",
  },
  {
    icon: <FactCheckIcon sx={{ fontSize: 40, color: "#fff" }} />,
    title: "Sampling Approval",
    desc: "Sample production to match your exact expectations.",
  },
  {
    icon: <PrecisionManufacturingIcon sx={{ fontSize: 40, color: "#fff" }} />,
    title: "Bulk Manufacturing",
    desc: "Cutting, stitching & QC at every stage of production.",
  },
  {
    icon: <LocalShippingIcon sx={{ fontSize: 40, color: "#fff" }} />,
    title: "Dispatch & Delivery",
    desc: "Fast shipping support for India and international clients.",
  },
];

const ProcessSteps = () => {
    const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        py: { xs: 10, md: 14 },
        position: "relative",
        background: "linear-gradient(to bottom right, #fafafa, #f1f1f1)",
        overflow: "hidden",
      }}
    >
      {/* Radial BG */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          width: "100%",
          height: 350,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        {/* Badge */}
        <Box display="flex" justifyContent="center" mb={4}>
          <Box
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: "999px",
              background:
                "linear-gradient(to right, #eab308, #facc15)",
              boxShadow: "0 4px 14px rgba(212,175,55,0.35)",
              animation: "pulse 3s infinite ease-in-out",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "10px", md: "12px" },
                fontWeight: 700,
                textTransform: "uppercase",
                color: "#111",
                letterSpacing: "0.08em",
              }}
            >
              ✨ Seamless Production Flow
            </Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            textAlign: "center",
            fontSize: { xs: "9vw", md: "3.8vw" },
            fontWeight: 900,
            textTransform: "uppercase",
            mb: 3,
            background: "linear-gradient(to bottom right, #111, #1e3a1e)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Our Bulk Order Process
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            maxWidth: 600,
            mx: "auto",
            mb: 10,
            fontSize: { xs: "1rem", md: "1.1rem" },
            color: "#555",
            lineHeight: 1.6,
          }}
        >
          A clear & transparent ordering system designed for retailers, boutiques & global brands.
        </Typography>

        {/* Steps */}
        <Grid container spacing={4} justifyContent="center">
          {steps.map((step, i) => (
            <Grid item xs={12} sm={6} lg={2.4} key={i}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: "28px",
                  background:
                    "linear-gradient(to bottom right, #fff, #f7f7f7)",
                  border: "2px solid rgba(212,175,55,0.25)",
                  position: "relative",
                  textAlign: "center",
                  height: "100%",
                  transition: "0.45s ease",
                  animation: "fadeInUp 0.6s ease-out backwards",
                  animationDelay: `${i * 0.15}s`,
                  "&:hover": {
                    transform: "translateY(-10px) scale(1.05)",
                    boxShadow: "0 20px 45px rgba(212,175,55,0.25)",
                    borderColor: "#eab308",
                  },
                }}
              >
                {/* Step No. */}
                <Box
                  sx={{
                    position: "absolute",
                    top: -18,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    backgroundColor: "#eab308",
                    color: "#111",
                    border: "4px solid #fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                  }}
                >
                  {i + 1}
                </Box>

                {/* Icon */}
                <Box
                  sx={{
                    width: 72,
                    height: 72,
                    mx: "auto",
                    mb: 2,
                    borderRadius: "16px",
                    background:
                      "linear-gradient(to bottom right, #1e3a1e, #0d1b0e)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  }}
                >
                  {step.icon}
                </Box>

                <Typography
                  sx={{ fontWeight: 800, textTransform: "uppercase", mb: 1 }}
                >
                  {step.title}
                </Typography>

                <Typography sx={{ color: "#555" }}>{step.desc}</Typography>

                {/* Connector */}
                {i !== steps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: "none", lg: "block" },
                      position: "absolute",
                      top: "50%",
                      right: "-25px",
                      width: "50px",
                      height: "2px",
                      background:
                        "repeating-linear-gradient(90deg, #eab308 0, #eab308 6px, transparent 6px, transparent 12px)",
                    }}
                  />
                )}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Box textAlign="center" mt={12}>
          <Typography
            sx={{ fontSize: "1.1rem", color: "#555", mb: 3, fontWeight: 500 }}
          >
            Ready to start your bulk order journey?
          </Typography>

    <Button
      sx={{
        px: 6,
        py: 2,
        fontWeight: 700,
        textTransform: "uppercase",
        borderRadius: "999px",
        color: "#fff",
        background:
          "linear-gradient(to right, #1e3a1e, #0d1b0e)",
        "&:hover": {
          boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
        },
      }}
      onClick={() => {
        navigate("/contact");
        window.scrollTo(0, 0); // Scroll to top on navigate
      }}
    >
      Get Started Today →
    </Button>
        </Box>
      </Container>

      {/* Animations */}
      <style>
        {`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}
      </style>
    </Box>
  );
};

export default ProcessSteps;
