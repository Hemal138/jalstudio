import { Box, Button, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

const Adminpanel = () => {
  const ADMIN_PASSWORD = "maitikkumbhani";

  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  /* 🔁 Check login on refresh */
  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  /* ❌ Logout when tab/browser closes */
  useEffect(() => {
    const handleUnload = () => {
      localStorage.removeItem("adminAuth");
    };

    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, []);

  /* 🔐 Login */
  const handleSubmit = () => {
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("adminAuth", "true");
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Password is wrong ❌");
    }
  };

  /* 🚪 Logout */
  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsAuthenticated(false);
    setPassword("");
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        bgcolor: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {!isAuthenticated ? (
        /* 🔐 LOGIN FORM */
        <Box
          sx={{
            width: "320px",
            bgcolor: "#fff",
            p: 4,
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <Typography variant="h6" fontWeight={700} mb={2}>
            Admin Login
          </Typography>

          <TextField
            type="password"
            label="Enter Password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <Typography color="error" mt={1} fontSize={14}>
              {error}
            </Typography>
          )}

          <Button
            fullWidth
            sx={{
              mt: 3,
              bgcolor: "#000",
              color: "#fff",
              "&:hover": { bgcolor: "#333" },
            }}
            onClick={handleSubmit}
          >
            Login
          </Button>
        </Box>
      ) : (
        /* ✅ ADMIN PANEL */
        <Box
          sx={{
            height: "100%",
            width: "100%",
            bgcolor: "red",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            color: "#fff",
          }}
        >
          <Typography fontSize="32px" fontWeight={700}>
            Welcome to Admin Panel 🎉
          </Typography>

          <Button
            sx={{
              bgcolor: "#000",
              color: "#fff",
              px: 4,
              "&:hover": { bgcolor: "#222" },
            }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default Adminpanel;
    