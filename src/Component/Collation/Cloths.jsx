import React from "react";
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  alpha
} from "@mui/material";
import { ArrowRight, Sparkles } from "lucide-react";

const PRIMARY = "#3A4A0D";
const SECONDARY = "#F5F5DC";

// Mock images - replace with your actual imports
const kurti1 = "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800";
const kurti2 = "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?w=800";
const gown1 = "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800";
const dress1 = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800";
const dress2 = "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800";

const sections = [
  {
    sectionTitle: "Kurtis Collection",
    sectionDesc: "Elegant & everyday kurtis for modern women",
    tag: "Bestseller",
    items: [
      { title: "Printed Kurtis", image: kurti1, path: "/collation/kurtis", items: "120+ Styles" },
      { title: "Designer Kurtis", image: kurti2, path: "/collation/kurtis", items: "85+ Styles" },
    ],
  },
  {
    sectionTitle: "Gown Collection",
    sectionDesc: "Graceful gowns for parties & occasions",
    tag: "Premium",
    items: [
      { title: "Party Gowns", image: gown1, path: "/collation/gowns", items: "95+ Styles" },
    ],
  },
  {
    sectionTitle: "Dress Collection",
    sectionDesc: "Trendy dresses & outfits",
    tag: "New Arrival",
    items: [
      { title: "Ethnic Dresses", image: dress1, path: "/collation/dresses", items: "110+ Styles" },
      { title: "Western Dresses", image: dress2, path: "/collation/dresses", items: "140+ Styles" },
    ],
  },
];

const Cloths = () => {
  const handleNavigate = (path) => {
    console.log("Navigate to:", path);
  };

  return (
    <Box sx={{ 
      background: `linear-gradient(135deg, ${alpha(PRIMARY, 0.03)} 0%, ${alpha(SECONDARY, 0.5)} 100%)`,
      minHeight: "100vh",
      py: { xs: 6, md: 10 }
    }}>
      <Container maxWidth="xl">
        {/* Hero Section */}
        <Box 
          sx={{ 
            textAlign: "center", 
            mb: { xs: 6, md: 10 },
            position: "relative"
          }}
        >
          <Box sx={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: 1,
            mb: 2,
            px: 3,
            py: 1,
            bgcolor: alpha(PRIMARY, 0.08),
            borderRadius: 50
          }}>
            <Sparkles size={18} color={PRIMARY} />
            <Typography 
              variant="caption" 
              sx={{ 
                color: PRIMARY,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: "uppercase"
              }}
            >
              Premium Collections
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
              background: `linear-gradient(135deg, ${PRIMARY} 0%, ${alpha(PRIMARY, 0.6)} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 2,
              lineHeight: 1.2
            }}
          >
            Exquisite Collections
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              maxWidth: 600,
              mx: "auto",
              fontWeight: 400,
              fontSize: { xs: "1rem", md: "1.25rem" }
            }}
          >
            Discover timeless elegance and contemporary fashion
          </Typography>
        </Box>

        {/* Collections Sections */}
        {sections.map((section, sIndex) => (
          <Box 
            key={sIndex} 
            sx={{ 
              mb: { xs: 8, md: 12 },
              animation: "fadeIn 0.6s ease-in",
              animationDelay: `${sIndex * 0.1}s`,
              animationFillMode: "both",
              "@keyframes fadeIn": {
                from: { opacity: 0, transform: "translateY(20px)" },
                to: { opacity: 1, transform: "translateY(0)" }
              }
            }}
          >
            {/* Section Header */}
            <Box sx={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "space-between",
              mb: 4,
              flexWrap: "wrap",
              gap: 2
            }}>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.75rem", md: "2.5rem" },
                      color: PRIMARY
                    }}
                  >
                    {section.sectionTitle}
                  </Typography>
                  <Chip 
                    label={section.tag}
                    size="small"
                    sx={{
                      bgcolor: PRIMARY,
                      color: "white",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      height: 24
                    }}
                  />
                </Box>
                <Typography
                  variant="body1"
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.95rem", md: "1.1rem" }
                  }}
                >
                  {section.sectionDesc}
                </Typography>
              </Box>
            </Box>

            {/* Cards Grid */}
            <Grid container spacing={{ xs: 3, md: 4 }}>
              {section.items.map((item, index) => (
                <Grid item xs={12} sm={6} md={section.items.length === 1 ? 12 : 6} key={index}>
                  <Card
                    onClick={() => handleNavigate(item.path)}
                    sx={{
                      position: "relative",
                      height: section.items.length === 1 ? { xs: 400, md: 500 } : { xs: 380, md: 480 },
                      borderRadius: 4,
                      overflow: "hidden",
                      cursor: "pointer",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: `0 20px 48px ${alpha(PRIMARY, 0.3)}`,
                        "& .card-image": {
                          transform: "scale(1.08)",
                        },
                        "& .overlay": {
                          opacity: 1,
                        },
                        "& .view-btn": {
                          transform: "translateY(0)",
                          opacity: 1
                        }
                      }
                    }}
                  >
                    {/* Image */}
                    <Box
                      className="card-image"
                      component="img"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    />

                    {/* Gradient Overlay */}
                    <Box
                      className="overlay"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background: `linear-gradient(to top, ${alpha("#000", 0.85)} 0%, ${alpha("#000", 0.3)} 50%, transparent 100%)`,
                        opacity: 0.8,
                        transition: "opacity 0.4s ease",
                      }}
                    />

                    {/* Content */}
                    <CardContent
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 4,
                        zIndex: 2
                      }}
                    >
                      <Stack spacing={2}>
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{
                              color: "rgba(255,255,255,0.8)",
                              fontWeight: 600,
                              letterSpacing: 1.5,
                              textTransform: "uppercase",
                              fontSize: "0.75rem"
                            }}
                          >
                            {item.items}
                          </Typography>
                          <Typography
                            variant="h4"
                            sx={{
                              color: "white",
                              fontWeight: 700,
                              fontSize: { xs: "1.75rem", md: "2.25rem" },
                              mt: 0.5
                            }}
                          >
                            {item.title}
                          </Typography>
                        </Box>

                        <Button
                          className="view-btn"
                          variant="contained"
                          endIcon={<ArrowRight size={20} />}
                          sx={{
                            bgcolor: "white",
                            color: PRIMARY,
                            fontWeight: 600,
                            py: 1.5,
                            px: 3,
                            borderRadius: 2,
                            textTransform: "none",
                            fontSize: "1rem",
                            transform: "translateY(10px)",
                            opacity: 0,
                            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                            "&:hover": {
                              bgcolor: PRIMARY,
                              color: "white",
                              transform: "translateY(0) scale(1.05)",
                            }
                          }}
                        >
                          View Collection
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}
      </Container>
    </Box>
  );
};

export default Cloths;