import { Box, Container, ImageList, ImageListItem } from "@mui/material";
// import React, { useRef } from "react";
import herocollation1 from "../../assets/Home/HeroCollation1.jpg";
import herocollation3 from "../../assets/Home/HeroCollation3.jpg";
import herocollation2 from "../../assets/Home/HeroCollation2.jpg";
import herocollation4 from "../../assets/Home/HeroCollation4.jpg";
import herocollation5 from "../../assets/Home/HeroCollation5.jpg";
import herocollation6 from "../../assets/Home/HeroCollation6.jpg";
import herocollation7 from "../../assets/Home/HeroCollation7.jpg";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
import SplitType from "split-type";

const CollationHome = () => {
  // const CuratedFashion = useRef(null);
  // useGSAP(() => {
  //   const split = new SplitType(CuratedFashion.current, { types: "chars" });
  //   const tl = gsap.timeline();

  //   tl.from(split.chars, {
  //     x: 50,
  //     opacity: 0,
  //     ease: "power4.out",
  //     stagger: 0.04,
  //     scrollTrigger: {
  //       trigger: CuratedFashion.current,
  //       start: "top 80%",
  //       end: "top 50%",
  //       scrub: true,
  //       markers: true,
  //     },
  //   });


  //   // Cleanup when component unmounts
  //   return () => split.revert();
  // }, []);

  const items = [
    herocollation3,
    herocollation7,
    herocollation2,
    herocollation6,
    herocollation5,
    herocollation4,
    herocollation1,
  ];

  return (
    <>
      <Box
        sx={{
          paddingY: {
            xs: "20px", // mobile
            sm: "30px", // tablet
            md: "50px", // desktop
            lg: "70px", // large screen
          },
        }}
      >
        <Container maxWidth="xl">
          <Box
            // ref={CuratedFashion}
            sx={{
              fontFamily: "font3",
              textAlign: { xs: "center", sm: "center", md: "start" },
              fontSize: {
                xs: "5vw", // extra-small screens (mobile)
                sm: "3.5vw", // small screens (tablet)
                md: "3.2vw", // medium screens (laptop)
                lg: "3.2vw", // large desktop
                xl: "13.2w", // extra large monitors
              },
            }}
          >
            Curated Fashion for Every Moment
          </Box>
          <Box
            sx={{
              fontFamily: "font2",
              fontSize: { xs: "4vw", sm: "2vw", md: "1.2vw" },
              textAlign: { xs: "center", sm: "center", md: "start" },
            }}
          >
            Collation
          </Box>
          <Box sx={{ padding: "20px 0" }}>
            <ImageList
              variant="masonry"
              cols={3}
              gap={10}
              sx={{
                width: "100%",
                margin: "0 auto",
                "&:hover img": {
                  filter: "blur(2px) brightness(0.9)", // all images blur when hovering gallery
                  transition: "all 0.3s ease-in-out",
                },
                "& img:hover": {
                  filter: "none",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                  zIndex: 2,
                },
              }}
            >
              {items.map((img, index) => (
                <ImageListItem key={index}>
                  <img
                    src={img}
                    alt={`gallery-${index}`}
                    loading="lazy"
                    style={{
                      borderRadius: "20px",
                      width: "100%",
                      height: "auto",
                      transition: "all 0.3s ease-in-out",
                      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)", // default shadow
                    }}
                  />
                </ImageListItem>
              ))}
            </ImageList>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default CollationHome;
