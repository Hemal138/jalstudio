import { Box, Button, Container, Typography } from "@mui/material";
import heroImg from "../../assets/collation/rour.webp"; // change with your image
import { useNavigate } from "react-router-dom";

const ServicesHero = () => {
    const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        py: { xs: 10, md: 16 },
        backgroundColor: "#F5F5F3",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* LEFT TEXT */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              color: "#D4AF37",
              fontSize: { xs: "4vw", md: "1.1vw" },
              fontWeight: 600,
              letterSpacing: "0.15em",
              mb: 2,
            }}
          >
            WHOLESALE | PRIVATE LABEL | EXPORT
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "10vw", md: "4vw" },
              fontWeight: 800,
              lineHeight: 1.1,
              textTransform: "uppercase",
            }}
          >
            Bulk Clothing
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "10vw", md: "4vw" },
              fontWeight: 800,
              color: "#3A4A0D",
              textTransform: "uppercase",
              lineHeight: 1.1,
              mb: 2,
            }}
          >
            Manufacturing
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "4vw", md: "1.2vw" },
              color: "#4B5563",
              maxWidth: "500px",
              mb: 4,
            }}
          >
            We supply premium quality garments in bulk for boutiques, retail
            stores, and global fashion brands — not single-piece retail.
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#3A4A0D",
                color: "#fff",
                px: 4,
                py: 1.6,
                borderRadius: "50px",
                "&:hover": { backgroundColor: "#2B360A" },
              }}
              onClick={() => navigate("/contact")}
            >
              Request Bulk Quote
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: "#3A4A0D",
                color: "#3A4A0D",
                px: 4,
                py: 1.6,
                borderRadius: "50px",
                "&:hover": {
                  borderColor: "#2B360A",
                  color: "#2B360A",
                },
              }}
            >
              Download Catalogue
            </Button>
          </Box>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: "420px",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
            }}
          >
            <img
              src={heroImg}
              alt="manufacturing"
              style={{ width: "100%", height: "auto", objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesHero;
