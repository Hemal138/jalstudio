import React from "react";
import {
  Box,
  Typography,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import Masonry from "@mui/lab/Masonry";

import cotton from "../../assets/collation/fabric/cotton.webp";
import silk from "../../assets/collation/fabric/silk.webp";
import linen from "../../assets/collation/fabric/linen.webp";
import wool from "../../assets/collation/fabric/wool.webp";
import denim from "../../assets/collation/fabric/denim.webp";

const fabrics = [
  {
    img: cotton,
    name: "Premium Cotton",
    desc: "Soft, breathable cotton fabric ideal for daily wear.",
    gsm: "120 GSM",
    width: "44 Inches",
    colors: ["White", "Blue", "Grey"],
    category: "Natural",
  },
  {
    img: silk,
    name: "Pure Silk",
    desc: "Luxurious silk with rich texture and shine.",
    gsm: "95 GSM",
    width: "42 Inches",
    colors: ["Red", "Gold", "Maroon"],
    category: "Luxury",
  },
  {
    img: linen,
    name: "Classic Linen",
    desc: "Lightweight linen perfect for summer outfits.",
    gsm: "140 GSM",
    width: "44 Inches",
    colors: ["Beige", "Olive"],
    category: "Summer",
  },
  {
    img: wool,
    name: "Warm Wool",
    desc: "Premium wool fabric for cold-weather clothing.",
    gsm: "180 GSM",
    width: "58 Inches",
    colors: ["Brown", "Charcoal"],
    category: "Winter",
  },
  {
    img: denim,
    name: "Denim Fabric",
    desc: "Durable denim for jeans and jackets.",
    gsm: "220 GSM",
    width: "60 Inches",
    colors: ["Blue", "Black"],
    category: "Casual",
  },
];

const PRIMARY = "#3A4A0D";
const DARK = "#000";

const Fabric = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 14, bgcolor: "#fafafa" }}>
      {/* Title */}
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight={800}
        mb={6}
        letterSpacing={1}
        sx={{ color: PRIMARY }}
      >
        Fabric Collection
      </Typography>

      <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3}>
        {fabrics.map((item, index) => (
          <Box
            key={index}
            sx={{
              borderRadius: 8,
              overflow: "hidden",
              bgcolor: "#fff",
              boxShadow: "0 14px 35px rgba(0,0,0,0.15)",
              transition: "all 0.4s ease",
              "&:hover": {
                transform: "translateY(-6px)",
              },
            }}
          >
            {/* Image */}
            <Box sx={{ position: "relative" }}>
              <img
                src={item.img}
                alt={item.name}
                style={{ width: "100%", display: "block" }}
              />

              {/* Category Badge */}
              <Chip
                label={item.category}
                size="small"
                sx={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  bgcolor: "white",
                  color: PRIMARY,
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                }}
              />
            </Box>

            {/* Content */}
            <Box sx={{ p: 3 }}>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ color: DARK }}
              >
                {item.name}
              </Typography>

              <Typography
                variant="body2"
                mt={1}
                mb={2}
                sx={{ color: "#333" }}
              >
                {item.desc}
              </Typography>

              {/* Specs */}
              <Stack direction="row" spacing={2} mb={2}>
                <Typography variant="caption" sx={{ color: PRIMARY }}>
                  {item.width}
                </Typography>
                <Typography variant="caption" sx={{ color: PRIMARY }}>
                  {item.gsm}
                </Typography>
              </Stack>

              {/* Colors */}
              <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
                {item.colors.map((c, i) => (
                  <Chip
                    key={i}
                    label={c}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: PRIMARY,
                      color: PRIMARY,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Stack>

              {/* CTA */}
              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 1,
                  bgcolor: PRIMARY,
                  color: "#fff",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                  borderRadius:"20px",
                  "&:hover": {
                    bgcolor: DARK,
                  },
                }}
              >
                View Details
              </Button>
            </Box>
          </Box>
        ))}
      </Masonry>
    </Box>
  );
};

export default Fabric;
