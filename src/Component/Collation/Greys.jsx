import React from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
} from "@mui/material";

const greysData = [
  {
    title: "Charcoal Grey",
    desc: "Deep charcoal shade with premium texture",
    img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990",
    tag: "Best Seller",
  },
  {
    title: "Ash Grey",
    desc: "Soft & breathable for daily wear",
    img: "https://images.unsplash.com/photo-1520975922284-7b958bf5fbb2",
    tag: "Premium",
  },
  {
    title: "Steel Grey",
    desc: "Modern tone for elegant outfits",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    tag: "New",
  },
  {
    title: "Smoke Grey",
    desc: "Smooth fabric with classy finish",
    img: "https://images.unsplash.com/photo-1586796676771-0a4a6f7d63b4",
    tag: "Luxury",
  },
  {
    title: "Silver Grey",
    desc: "Subtle shine for premium collections",
    img: "https://images.unsplash.com/photo-1593032465171-8a5aef56c76f",
    tag: "Trending",
  },
  {
    title: "Graphite Grey",
    desc: "Dark tone perfect for formal wear",
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
    tag: "Exclusive",
  },
];

const Greys = () => {
  return (
    <Box sx={{ bgcolor: "#fafafa", py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          variant="h3"
          fontWeight={800}
          textAlign="center"
          sx={{ color: "#2e2e2e", letterSpacing: "1px" }}
        >
          Greys Collection
        </Typography>

        <Typography
          textAlign="center"
          sx={{ color: "#6b6b6b", mt: 1, mb: 5 }}
        >
          Premium grey shades for bulk & custom orders
        </Typography>

        {/* Cards */}
        <Grid container spacing={4}>
          {greysData.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                sx={{
                  position: "relative",
                  borderRadius: 4,
                  overflow: "hidden",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                  transition: "all 0.4s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 25px 45px rgba(0,0,0,0.18)",
                  },
                  "&:hover .overlay": {
                    opacity: 1,
                  },
                }}
              >
                {/* Image */}
                <CardMedia
                  component="img"
                  height="300"
                  image={item.img}
                  alt={item.title}
                />

                {/* Tag */}
                <Chip
                  label={item.tag}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    bgcolor: "#2e2e2e",
                    color: "#fff",
                    fontWeight: 600,
                  }}
                />

                {/* Hover Overlay */}
                <Box
                  className="overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    bgcolor: "rgba(0,0,0,0.55)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.4s ease",
                  }}
                >
                  <Button
                    variant="outlined"
                    sx={{
                      color: "#fff",
                      borderColor: "#fff",
                      px: 4,
                      "&:hover": {
                        bgcolor: "#fff",
                        color: "#000",
                      },
                    }}
                  >
                    Enquire Now
                  </Button>
                </Box>

                {/* Content */}
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700}>
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#6b6b6b", mt: 0.5 }}
                  >
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Greys;
