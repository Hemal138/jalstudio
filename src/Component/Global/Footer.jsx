import { Box, Container } from "@mui/material";
import React, { useEffect, useState } from "react";
import "../../assets/Footer.css";
import { Navigate, useNavigate } from "react-router-dom";

const Footer = () => {
  const [time, setTime] = useState("");
    const navigate = useNavigate(); 

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      // Convert to Indian Standard Time (IST)
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const indianTime = date.toLocaleTimeString("en-IN", options);
      setTime(indianTime);
    };

    updateTime(); // initial call
    const interval = setInterval(updateTime, 1000); // update every second

    return () => clearInterval(interval);
  }, []);
  const socialLinks = {
    Instagram: "https://www.instagram.com/hemalkumbhani/",
    LinkedIn: "https://www.linkedin.com/",
    Twitter: "https://twitter.com/",
  };

  return (
    <>
      <Box>
        <Box
          sx={{
            p: { xs: "20px", sm: "30px", md: "50px", lg: "70px" },
            fontFamily: "font2",
            height: "100%",
            width: "100%",
            bgcolor: "#485C11",
            borderRadius: "40px",
            border: {
              xs: "5px solid white", // Mobile
              sm: "10px solid white", // Tablet
              md: "15px solid white", // Laptop
              lg: "20px solid white", // Desktop
              xl: "25px solid white", // Large screen
            },
            color: "#DFECC6",
          }}
        >
          <Box
            sx={{
              py: { xs: "20px", sm: "30px", md: "50px", lg: "70px" },
              textAlign: "end",
            }}
          >
            <Box
              sx={{
                fontFamily: "font3",
                textAlign: { xs: "center", sm: "center", md: "end" },
                fontSize: { xs: "3vw", sm: "3vw", md: "3vw", lg: "3vw" },
                color: "#DFECC6",
                letterSpacing: {
                  xs: "1px", // mobile
                  sm: "2px", // small tablets
                  md: "3px", // laptops
                  lg: "5px", // desktops
                  xl: "7px", // big screens
                },
              }}
            >
              <Box>+91 7433964153</Box>
              <Box>maitikkumbhani@gmail.com</Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" }, // stack on mobile, row on desktop
                alignItems: { xs: "center", md: "flex-start" },
                justifyContent: "center",
                gap: { xs: 3, sm: 4, md: 0 },
                width: "100%",
              }}
            >
              {/* Left Empty Space (for alignment on large screens) */}
              <Box
                sx={{
                  width: { xs: "0%", md: "50%" },
                  display: { xs: "none", md: "block" }, // hide on small screens
                }}
              ></Box>

              {/* Right Side — Social Links */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" }, // vertical on mobile, horizontal on tablet+
                  justifyContent: { xs: "center", sm: "space-between" },
                  alignItems: "center",
                  width: { xs: "100%", sm: "80%", md: "50%" },
                  fontSize: { xs: "4vw", sm: "2.2vw", md: "1.2vw" },
                  padding: {
                    xs: "20px 10px 10px",
                    sm: "20px 15px 15px",
                    md: "0 20px 20px",
                  },
                  flexWrap: "wrap",
                  gap: { xs: 2, sm: 3 },
                  textAlign: "center",
                }}
              >
                {Object.keys(socialLinks).map((platform) => (
                  <Box
                    key={platform}
                    component="a"
                    href={socialLinks[platform]}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: "inline-block",
                      textDecoration: "none",
                      borderBottom: "2px solid black",
                      padding: {
                        xs: "8px 5px 10px 5px",
                        sm: "10px 5px 20px 5px",
                      },
                      color: "#DFECC6",
                      transition: "all 0.4s ease",
                      cursor: "pointer",
                      "&:hover": {
                        borderBottom: "2px solid #485C11",
                        transform: "translateY(-3px)",
                        // color: "#485C11",
                      },
                    }}
                  >
                    {platform}
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: {
                  xs: "20px", // mobile
                  sm: "30px", // small tablets
                  md: "50px", // medium screens
                  lg: "70px", // large desktops
                  xl: "90px", // extra large screens
                },
              }}
            >
              <Box
                sx={{
                  fontSize: {
                    xs: "5vw", // mobile
                    sm: "3.5vw", // tablets
                    md: "2.5vw", // laptops
                    lg: "2vw", // desktops
                    xl: "1.5vw", // big screens
                  },
                  fontWeight: 600,
                  fontFamily: "font1",
                  // letterSpacing: { xs: "none", md: "-3px" },
                }}
              >
                Lakshminath
              </Box>
              <Box>
                <Box>Add.</Box>Varchha Surat, Gujarat, India;
              </Box>
            </Box>
          </Box>

          <Box
            className="responsive-text"
            // sx={{

            // }}
          >
            <span className="footerBigText">Are</span>{" "}
            <span className="footerBigText">you</span>{" "}
            <span className="footerBigText">ready</span>{" "}
            <span className="footerBigText">to</span>{" "}
            <span className="footerBigText">grow</span>{" "}
            <span className="footerBigText">your</span>{" "}
            <span className="footerBigText">business</span>{" "}
            <span className="footerBigText">with</span>{" "}
            <span className="footerBigText">us ?</span>
          </Box>

    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>India: {time}</Box>

      <Box
        onClick={() => navigate("/Adminpanel")} // ✅ FIXED
        sx={{
          cursor: "pointer",
          color: "#131313ff",
          "&:hover": {
            textDecoration: "underline",
          },
        }}
      >
        Ceo/Founder:{" "}
        <span style={{ color: "black", fontWeight: 600 }}>
          Maitik kumbhani
        </span>
      </Box>
    </Box>

        </Box>
      </Box>
    </>
  );
};

export default Footer;

// Are you ready to grow your business with us?

// lakshminath

// founder&ceo
// maitik kumbhani
