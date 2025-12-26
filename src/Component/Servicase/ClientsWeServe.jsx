import { Box, Container, Typography, Chip, Stack } from "@mui/material";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ShoppingCartCheckoutOutlinedIcon from "@mui/icons-material/ShoppingCartCheckoutOutlined";

const clientTypes = [
  {
    icon: <StorefrontOutlinedIcon sx={{ fontSize: 32 }} />,
    name: "Boutique Owners",
  },
  {
    icon: <ShoppingCartCheckoutOutlinedIcon sx={{ fontSize: 32 }} />,
    name: "Retail Chains",
  },
  {
    icon: <LocalMallOutlinedIcon sx={{ fontSize: 32 }} />,
    name: "Online E-Commerce Brands",
  },
  {
    icon: <PublicOutlinedIcon sx={{ fontSize: 32 }} />,
    name: "International Importers",
  },
];

const ClientsWeServe = () => {
  return (
    <Box sx={{ width: "100%", background: "#3B4B0D", py: 10,borderRadius:"200px" }}>
      <Container maxWidth="lg">
        
        {/* Heading */}
        <Typography
          sx={{
            textAlign: "center",
            fontSize: { xs: "9vw", md: "3.2vw" },
            fontWeight: 800,
            mb: 6,
            textTransform: "uppercase",
            color:"white"
          }}
        >
          We Supply To
        </Typography>

        {/* Icons + Pills */}
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          gap={3}
        >
          {clientTypes.map((item, i) => (
            <Chip
              key={i}
              icon={item.icon}
              label={item.name}
              sx={{
                px: 3,
                py: 5,
                fontSize: "1rem",
                borderRadius: "40px",
                backgroundColor: "#fff",
                boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                fontWeight: 600,
                transition: "all 0.3s ease",
                "& .MuiChip-icon": { color: "#3A4A0D" },
                "&:hover": {
                  transform: "translateY(-6px) scale(1.02)",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
                },
              }}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default ClientsWeServe;
