import React, { useState } from "react";
import { Box, Button, IconButton, Drawer, List, ListItem } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  // ✅ Define proper link paths
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Collation", path: "/collation" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

  return (
    <Box
      sx={{
        py: 2,
        position: "absolute",
        top: 0,
        width: "100%",
        zIndex: 1222,
      }}
    >
      <Box
        sx={{
          padding: "10px 20px",
          fontFamily: "font1",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* ✅ Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            fontFamily: "font1",
            fontWeight: "bold",
            fontSize: { xs: "20px", md: "28px" },
            color: "#000",
            textDecoration: "none",
            letterSpacing: -1,
            cursor: "pointer",
            textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          PRETTYBELLA
        </Box>

        {/* ✅ Desktop Menu */}
        <Box
          sx={{
            position: "fixed",
            top: "5%",
            left: "50%",
            zIndex: 1111,
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            display: { xs: "none", md: "flex" },
            px: 2,
            py: 1,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "30px",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px) saturate(200%)",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            gap: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          {links.map((link) => (
            <Box
              key={link.name}
              component={Link}
              to={link.path}
              sx={{
                textDecoration: "none",
                color: "black",
                px: 2.5,
                py: 2,
                borderRadius: "8px",
                transition: "all 0.3s ease",
              }}
            >
              {link.name}
            </Box>
          ))}
        </Box>

        {/* ✅ Mobile Hamburger */}
        <IconButton
          sx={{ display: { xs: "flex", md: "none" } }}
          onClick={toggleDrawer}
        >
          <MenuIcon />
        </IconButton>

        {/* ✅ Login Button */}
        <Box sx={{ ml: 2, display: { xs: "none", md: "block" } }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#485C11",
              borderRadius: "30px",
              padding: "12px 35px",
              "&:hover": { backgroundColor: "#3a4a0d" },
            }}
            onClick={() => {
              navigate("/contact");
              window.scrollTo(0, 0); // ensure top position
            }}
          >
            Start
          </Button>
        </Box>
      </Box>

      {/* ✅ Drawer (Mobile Menu) */}
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            width: 250,
            bgcolor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px) saturate(180%)",
            WebkitBackdropFilter: "blur(10px) saturate(180%)",
            borderRadius: "0 0 0 20px",
            p: 3,
          },
        }}
        BackdropProps={{
          sx: {
            backgroundColor: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(2px)",
          },
        }}
      >
        <List sx={{ display: "flex", flexDirection: "column", gap: 2,paddingTop:"50px" }}>
          {links.map((link) => (
            <ListItem key={link.name} disablePadding>
              <Button
                component={Link}
                to={link.path}
                onClick={toggleDrawer}
                sx={{
                  width: "100%",
                  justifyContent: "flex-start",
                  textTransform: "none",
                  fontWeight: 500,
                  color: "white",
                  borderRadius: "12px",
                  px: 3,
                  py: 1.5,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "rgba(72,92,17,0.15)",
                    color: "#000",
                    transform: "translateX(5px)",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  },
                  "&:active": {
                    bgcolor: "rgba(72,92,17,0.25)",
                    transform: "translateX(2px)",
                  },
                }}
              >
                {link.name}
              </Button>
            </ListItem>
          ))}

          {/* ✅ Mobile Login Button */}
          <ListItem disablePadding sx={{ mt: 2 }}>
            <Button
              onClick={() => {
                navigate("/contact");
                window.scrollTo(0, 0); // ensure top position
              }}
              variant="contained"
              sx={{
                width: "100%",
                backgroundColor: "#485C11", 
                borderRadius: "30px",
                py: 1.5,
                "&:hover": { backgroundColor: "#3a4a0d" },
              }}
            >
              Start
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </Box>
  );
};

export default Navbar;
