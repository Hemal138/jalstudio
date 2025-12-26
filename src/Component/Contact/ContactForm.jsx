import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  InputAdornment,
  CircularProgress,
  Stack,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Storefront";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PublicIcon from "@mui/icons-material/Public";
import CategoryIcon from "@mui/icons-material/Category";
import NumbersIcon from "@mui/icons-material/Numbers";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    location: "",
    orderType: "",
    category: "",
    quantity: "",
    requirement: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key, value) =>
    setFormData({ ...formData, [key]: value });

  const isFormValid =
    formData.name && formData.business && formData.email && formData.phone;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          business: "",
          email: "",
          phone: "",
          location: "",
          orderType: "",
          category: "",
          quantity: "",
          requirement: "",
        });
      }, 2000);
    }, 1500);
  };

  const fields = [
    { key: "name", label: "Your Name", icon: <PersonIcon />, required: true },
    { key: "business", label: "Business Name", icon: <BusinessIcon />, required: true },
    { key: "email", label: "Email Address", icon: <EmailIcon />, required: true },
    { key: "phone", label: "Phone / WhatsApp", icon: <PhoneIphoneIcon />, required: true },
    { key: "location", label: "City & Country", icon: <LocationOnIcon /> },
    { key: "orderType", label: "Order Type (India / International)", icon: <PublicIcon /> },
    { key: "category", label: "Product Category (Kurti, Co-Ord, etc.)", icon: <CategoryIcon /> },
    { key: "quantity", label: "Approx Quantity", icon: <NumbersIcon /> },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        py: 4,
        // px: 4,
        borderRadius: "22px",
        border: "1px solid rgba(0,0,0,0.07)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: "linear-gradient(to right, #3A4A0D, #1E2B0D)",
          p: 4,
          color: "#fff",
          borderRadius: "20px 20px 0 0",
          marginX:"30px"
        }}
      >
        <Typography sx={{ fontSize: "2rem", fontWeight: 900 }}>
          Bulk Inquiry Form
        </Typography>
        <Typography sx={{ opacity: 0.85 }}>
          Get personalized wholesale pricing & MOQ based on requirements
        </Typography>
      </Box>

      {/* Form */}
      <Box component="form" sx={{ p: 4 }} onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {fields.map((field, i) => (
            <TextField
              key={i}
              fullWidth
              required={field.required}
              label={field.label}
              value={formData[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">{field.icon}</InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3A4A0D",
                },
                "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3A4A0D",
                  borderWidth: "2px",
                },
                "& .MuiFormLabel-root.Mui-focused": {
                  color: "#3A4A0D",
                },
              }}
            />
          ))}

          {/* Textarea */}
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Tell us about your requirement"
            value={formData.requirement}
            onChange={(e) => handleChange("requirement", e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#3A4A0D",
              },
              "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#3A4A0D",
                borderWidth: "2px",
              },
              "& .MuiFormLabel-root.Mui-focused": {
                color: "#3A4A0D",
              },
            }}
          />

          {/* Submit Button */}
          <Box textAlign="right">
            <Button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              sx={{
                px: 6,
                py: 1.8,
                borderRadius: "50px",
                textTransform: "uppercase",
                fontWeight: 800,
                letterSpacing: "0.09em",
                bgcolor: submitted ? "#2B8A0A" : "#3A4A0D",
                color: "#fff",
                "&:hover": submitted
                  ? { bgcolor: "#2B8A0A" }
                  : {
                      bgcolor: "#2B360A",
                      boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
                    },
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={22} sx={{ color: "#fff" }} />
              ) : submitted ? (
                <CheckCircleIcon sx={{ fontSize: 22 }} />
              ) : (
                <SendIcon sx={{ fontSize: 22 }} />
              )}
              &nbsp; {submitted ? "Submitted" : "Submit Inquiry"}
            </Button>
          </Box>
        </Stack>
      </Box>

      {/* Footer text */}
      <Typography
        sx={{
          mt: 2,
          textAlign: "center",
          color: "#555",
          fontSize: "0.85rem",
          fontWeight: 600,
          pb: 2,
        }}
      >
        ✔ 100% Secure & Confidential — We reply within 24 hours
      </Typography>
    </Box>
  );
};

export default ContactForm;
