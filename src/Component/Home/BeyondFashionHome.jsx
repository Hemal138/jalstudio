import { Box, Container } from "@mui/material";
import React from "react";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import PublicIcon from "@mui/icons-material/Public";
import CampaignIcon from "@mui/icons-material/Campaign";
import TimelineIcon from "@mui/icons-material/Timeline";

const BeyondFashionHome = () => {

    const featureData = [
  {
    icon: <AccountTreeIcon />,
    title: "Amplify Insights",
    desc: "Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.",
  },
  {
    icon: <PublicIcon />,
    title: "Control Your Global Presence",
    desc: "Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere.",
  },
  {
    icon: <CampaignIcon />,
    title: "Remove Language Barriers",
    desc: "Adapt to diverse markets with built-in localization for clear communication and enhanced user experience.",
  },
  {
    icon: <TimelineIcon />,
    title: "Visualize Growth",
    desc: "Generate precise, visually compelling reports that illustrate your growth trajectories across all regions.",
  },
  
];


  return (
    <Box
      sx={{
        paddingY: {
          xs: "20px", // mobile
          sm: "30px", // tablet
          md: "50px", // desktop
          lg: "80px", // large screen
        },
        textAlign: { xs: "center", sm: "center", md: "start" },
      }}
    >
      <Container maxWidth="xl">
        <Box>
          <Box
            sx={{
              fontFamily: "font2",
              fontSize: { xs: "4vw", sm: "2vw", md: "1.2vw" },
              color: "#6F6F6F",
              paddingBottom: "2vw",
            }}
          >
            Benefits
          </Box>
          <Box
            sx={{
              fontFamily: "font3",
              fontSize: {
                xs: "5vw", // extra-small screens (mobile)
                sm: "3.5vw", // small screens (tablet)
                md: "3.2vw", // medium screens (laptop)
                lg: "3.2vw", // large desktop
                xl: "13.2w", // extra large monitors
              },
              textAlign: { xs: "center", sm: "center", md: "start" },
              paddingBottom: "1vw",
            }}
          >
            Lakshminath – Beyond Fashion, It’s Identity.
          </Box>
          <Box
            sx={{
              textAlign: { xs: "center", sm: "center", md: "start" },
              fontFamily: "font2",
              color: "#6F6F6F",
              fontSize: { xs: "3vw", sm: "1.7vw", md: "1.2vw" },
            }}
          >
            Get exclusive access to new collections, personalized fashion
            updates, and timeless designs crafted just for you.
          </Box>
        </Box>
<Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap", // responsive for small screens
    gap: "20px",
    paddingTop: {
      xs: "20px",
      sm: "30px",
      md: "50px",
      lg: "70px",
    },
  }}
>
  {featureData.map((item, index) => (
    <Box
      key={index}
      sx={{
        borderTop: "1px solid #cdcdcdff",
        height: "auto",
        width: { xs: "100%", sm: "45%", md: "300px" }, // responsive width
        padding: "10px",
        paddingTop: {
          xs: "20px",
          sm: "30px",
          md: "50px",
        },
      }}
    >
      <Box sx={{ paddingBottom: "10px" }}>{item.icon}</Box>
      <Box
        sx={{
          fontFamily: "font3",
          fontSize: { xs: "4vw", sm: "2vw", md: "1.2vw" },
          paddingBottom: "15px",
        }}
      >
        {item.title}
      </Box>
      <Box
        sx={{
          fontSize: { xs: "3vw", sm: "2vw", md: "1vw" },
          lineHeight: "25px",
          fontFamily: "font2",
          color: "#6f6f6f",
        }}
      >
        {item.desc}
      </Box>
    </Box>
  ))}
</Box>
      </Container>
    </Box>
  );
};

export default BeyondFashionHome;
