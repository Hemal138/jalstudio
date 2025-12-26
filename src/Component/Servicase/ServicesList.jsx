import { Box, Grid, Typography, Container } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const services = [
  { title: "Custom Manufacturing", desc: "Tailored styles as per your branding & requirements." },
  { title: "Private Label", desc: "Brand tagging, wash care labels & custom packaging." },
  { title: "Bulk Ready Stock", desc: "Fast shipping styles available in large quantities." },
  { title: "Fabric & Sourcing", desc: "Premium fabrics sourced from trusted mills." },
  { title: "Size & Quality Check", desc: "Every piece passes through our QC team." },
  { title: "Global Shipping", desc: "Dispatch support Pan India & worldwide." },
];

const ServicesList = () => {
  return (
    <Box sx={{ background: "#ffffff", py: { xs: 12, md: 16 }, position: "relative" }}>
      
      {/* Subtle background glow */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          left: "50%",
          transform: "translateX(-50%)",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(212,175,55,0.09), transparent)",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        
        {/* Heading */}
        <Box textAlign="center" mb={10}>
          <Typography
            sx={{
              fontSize: { xs: "10vw", md: "3vw" },
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            What We Offer
          </Typography>
          <Typography
            sx={{
              mt: 1,
              maxWidth: 650,
              mx: "auto",
              fontSize: { xs: "4vw", md: "1.15vw" },
              color: "#555",
              lineHeight: 1.8,
            }}
          >
            End-to-end apparel manufacturing services tailored for growing labels.
          </Typography>
        </Box>

        {/* Cards */}
        <Grid container spacing={4} justifyContent="center">
          {services.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: "24px",
                  textAlign: "center",
                  background: "#fff",
                  boxShadow: "0 20px 45px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.04)",
                  height: "100%",
                  position: "relative",
                  transition: "0.4s ease",
                  backdropFilter: "blur(4px)",
                  "&:hover": {
                    transform: "translateY(-12px) scale(1.03)",
                    boxShadow: "0 35px 65px rgba(0,0,0,0.18)",
                  },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -2,
                    left: -2,
                    right: -2,
                    bottom: -2,
                    borderRadius: "24px",
                    background:
                      "linear-gradient(145deg, rgba(212,175,55,0.45), transparent)",
                    opacity: 0,
                    transition: "0.5s ease",
                    zIndex: -1,
                  },
                  "&:hover::before": {
                    opacity: 1,
                  },
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 3,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(to bottom right, #3A4A0D, #1e2910)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 12px 28px rgba(58, 74, 13, 0.4)",
                    border: "3px solid rgba(255,255,255,0.4)",
                  }}
                >
                  <CheckCircleIcon sx={{ fontSize: 38, color: "#fff" }} />
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>

                {/* Description */}
                <Typography sx={{ color: "#777", fontSize: "0.95rem", lineHeight: 1.7 }}>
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

export default ServicesList;
