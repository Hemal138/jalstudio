import React, { useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
import CollectingRawMaterials from "../../assets/About/collatingCotton.jpg";
import printingaboutpage from "../../assets/About/printing.jpg";
import stichingaboutpage from "../../assets/About/stichingaboutpage.jpg";
import finalstichaboutpage from "../../assets/About/finalstichaboutpage.jpg";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const CreateClothing = () => {
  const steps = [
    {
      title: "Collecting Raw Materials",
      description:
        "We begin by carefully sourcing the finest fabrics, threads, and accessories. Quality starts with the right materials, so we only choose premium textiles that ensure comfort, durability, and style.",
      image: CollectingRawMaterials,
    },
    {
      title: "Semi-Stitched Preparation",
      description:
        "The fabric goes through cutting, dyeing, and initial stitching. At this stage, the cloth starts taking shape as per the design, ensuring proper fit and finish.",
      image: stichingaboutpage,
    },
    {
      title: "Designing & Printing",
      description:
        "Our creative team adds life to the fabric with embroidery, digital prints, block prints, or handwork. Every detail is crafted with precision to reflect originality and uniqueness.",
      image: printingaboutpage,
    },
    {
      title: "Final Stitching & Finishing",
      description:
        "In the last stage, the semi-stitched outfit is turned into a ready-to-wear masterpiece. With expert stitching, ironing, and quality checks, the final product is prepared for you with perfection.",
      image: finalstichaboutpage,
    },
  ];

  return (
    <Box sx={{ py: { xs: 4, sm: 6, md: 8 }, fontFamily: "font2" }}>
      <Container maxWidth="xl">
        <Typography
          variant="h5"
          sx={{
            fontSize: { xs: "8vw", sm: "5vw", md: "3vw" },
            fontFamily: "font3",
            mb: { xs: 1.5, sm: 2, md: 3 },
            textAlign: { xs: "center", md: "start" },
          }}
        >
          How we create clothing
        </Typography>

        {steps.map((step, index) => {
          const imageRef = useRef(null);

          useGSAP(() => {
            gsap.to(imageRef.current, {
              rotate: 5, // Rotate 30 degrees
              duration: 1.5,
              repeat: -1, // Infinite
              yoyo: true, // Back and forth
              ease: "power1.inOut",
            });
          });

          return (
            <Box
              key={index}
              sx={{
                position: "relative",
                borderTop: "1px solid #E8E8E8",
                borderBottom: "1px solid #E8E8E8",
                transition: "all 0.5s ease",
                p: "1vw",
                color: "#000",
                mb: "30px",
                cursor: "pointer",
                "& img": {
                  transform: "rotate(-5deg) scale(1.05)", // slightly bigger & rotated
                  opacity: 0,
                  width: "100%",
                  borderRadius: "30px",
                  transition: "all 0.5s ease",
                  filter: `
                    brightness(1)
                    contrast(1.1)
                    saturate(1.2)
                    sepia(1)
                    hue-rotate(0deg)
                    drop-shadow(0 5px 20px rgba(0,0,0,0.3))
                `,
                },
                "&:hover img": {
                  opacity: 1,
                  transform: "rotate(0deg) scale(1.05)", // straighten image on hover
                },
                "&:hover": {
                  bgcolor: "#DFECC6",
                  color: "#485C11",
                  borderRadius: "30px",
                },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  height: "clamp(180px, 30vw, 300px)",
                  width: "clamp(180px, 30vw, 300px)",
                  zIndex: 1,
                  transform: "translateX(-50%)",
                }}
              >
                <img src={step.image} ref={imageRef} alt={step.title} />
              </Box>

              <Box sx={{ fontSize: { xs: "4vw", sm: "2.5vw", md: "1.5vw" } }}>
                {step.title}
              </Box>
              <Typography
                sx={{ pt: "5px", fontSize: "clamp(12px, 0.9vw, 18px)" }}
              >
                {step.description}
              </Typography>
            </Box>
          );
        })}
      </Container>
    </Box>
  );
};

export default CreateClothing;
