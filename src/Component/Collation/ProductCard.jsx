import React from "react";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";

const ProductCard = ({ item }) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        transition: "0.3s",
        cursor: "pointer",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        height="320"
        image={item.image}
        alt={item.name}
        sx={{ borderRadius: 2 }}
      />
      <CardContent>
        <Typography variant="h6" fontWeight={600}>
          {item.name}
        </Typography>
        <Typography variant="body1" color="text.secondary" fontWeight={700}>
          ${item.price}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
