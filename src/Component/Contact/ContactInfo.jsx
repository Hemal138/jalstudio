import React, { useState } from "react";
import { Box, Typography, Button, Stack, Divider } from "@mui/material";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const ContactInfo = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const items = [
    {
      icon: <PhoneIphoneOutlinedIcon />,
      label: "Phone / WhatsApp",
      value: "+91-7433964153",
      href: "tel:+917433964153",
    },
    {
      icon: <EmailOutlinedIcon />,
      label: "Email",
      value: "maitikkumbhani@gmail.com",
      href: "mailto:maitikkumbhani@gmail.com",
    },
    {
      icon: <LocationOnOutlinedIcon />,
      label: "Studio & Production",
      value: "Surat, Gujarat, India",
      href: "https://maps.google.com/?q=Surat+Gujarat+India",
    },
  ];

  return (
    <Box
      sx={{
        mt: { xs: 8, md: 12 },
        p: { xs: 4, md: 6 },
        borderRadius: "28px",
        bgcolor: "rgba(255,255,255,0.95)",
        background: "linear-gradient(to bottom right,#fff,#f8f8f8)",
        boxShadow: "0 20px 45px rgba(0,0,0,0.15)",
        border: "1px solid rgba(0,0,0,0.08)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Glows */}
      <Box
        sx={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 220,
          height: 220,
          background:
            "radial-gradient(circle, rgba(212,175,55,0.15), transparent)",
          borderRadius: "50%",
          filter: "blur(30px)",
          transition: "0.8s ease",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: -60,
          bottom: -60,
          width: 180,
          height: 180,
          background:
            "radial-gradient(circle, rgba(58,74,13,0.15), transparent)",
          borderRadius: "50%",
          filter: "blur(30px)",
          transition: "0.8s ease",
        }}
      />

      {/* Badge */}
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          px: 2.5,
          py: 1,
          borderRadius: "50px",
          background: "linear-gradient(to right, #D4AF37, #f8d980)",
          mb: 1.5,
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: 16, color: "#111" }} />
        <Typography
          sx={{
            ml: 1,
            fontSize: "0.65rem",
            fontWeight: 800,
            color: "#111",
            textTransform: "uppercase",
          }}
        >
          Premium Support
        </Typography>
      </Box>

      {/* Title */}
      <Typography
        sx={{
          fontSize: { xs: "6vw", md: "2.4vw" },
          fontWeight: 900,
          textTransform: "uppercase",
          background: "linear-gradient(to right,#111,#3A4A0D,#111)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          mb: 2,
        }}
      >
        Let’s Talk Business
      </Typography>

      <Typography
        sx={{
          color: "#444",
          fontSize: { xs: "3.7vw", md: "1.05vw" },
          mb: 4,
          lineHeight: 1.65,
        }}
      >
        Share your bulk manufacturing requirements — we respond within hours.
      </Typography>

      {/* Response Time Badge */}
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 1,
          borderRadius: "50px",
          border: "1px solid rgba(58,74,13,0.25)",
          background: "rgba(58,74,13,0.06)",
          mb: 5,
        }}
      >
        <AccessTimeIcon sx={{ fontSize: 17, color: "#3A4A0D" }} />
        <Typography
          sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#3A4A0D" }}
        >
          Response in 24 Hours
        </Typography>
      </Box>

      {/* Contact Items */}
      <Stack spacing={3} mb={4}>
        {items.map((item, i) => (
          <Box
            key={i}
            component="a"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            sx={{
              p: 2.2,
              display: "flex",
              alignItems: "center",
              gap: 2,
              textDecoration: "none",
              borderRadius: "18px",
              bgcolor: "#fff",
              border: "1.5px solid rgba(0,0,0,0.08)",
              transition: "0.35s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                borderColor: "#D4AF37",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              },
            }}
          >
            {/* Icon circle */}
            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: "16px",
                background:
                  hoveredIndex === i
                    ? "linear-gradient(to bottom right,#D4AF37,#3A4A0D)"
                    : "linear-gradient(to bottom right,#3A4A0D,#1b2409)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 28,
                transition: "0.4s ease",
              }}
            >
              {item.icon}
            </Box>

            <Box flex={1}>
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  color: "#111",
                }}
              >
                {item.label}
              </Typography>
              <Typography sx={{ color: "#555", fontSize: "0.88rem" }}>
                {item.value}
              </Typography>
            </Box>

            <ChevronRightIcon
              sx={{
                fontSize: 20,
                color: hoveredIndex === i ? "#D4AF37" : "#888",
                transition: "0.3s",
                transform: hoveredIndex === i ? "translateX(4px)" : "none",
              }}
            />
          </Box>
        ))}
      </Stack>

      <Divider sx={{ mb: 5, opacity: 0.3 }} />

      {/* WhatsApp CTA */}
      <Box textAlign="center">
        <Typography sx={{ color: "#3A4A0D", fontWeight: 700, mb: 2 }}>
          Prefer WhatsApp for quick response?
        </Typography>

        <Button
          startIcon={<WhatsAppIcon />}
          onClick={() => window.open("https://wa.me/917862996863")}
          sx={{
            px: 5,
            py: 1.7,
            borderRadius: "50px",
            fontWeight: 800,
            letterSpacing: "0.08em",
            background: "linear-gradient(to right,#3A4A0D,#1E2B0D)",
            color: "#fff",
            "&:hover": {
              background: "linear-gradient(to right,#2B360A,#0F1607)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
            },
          }}
        >
          Chat on WhatsApp
        </Button>
      </Box>
    </Box>
  );
};

export default ContactInfo;
