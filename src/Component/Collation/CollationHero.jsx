import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import fabrics from "../../assets/collation/fabric/fabrics.jpg"
export default function ClothingHero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRefs = useRef([]);

  // Add custom fonts
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @font-face {
        font-family: "font1";
        src: url("/font/DM_Sans,Inter,Roboto,TikTok_Sans/static/DMSans_18pt-SemiBold.ttf") format("truetype");
        font-style: normal;
      }
      @font-face {
        font-family: "font2";
        src: url("/font/DM_Sans,Inter,Roboto,TikTok_Sans/static/DMSans_18pt-Light.ttf") format("truetype");
        font-weight: 300;
      }
      @font-face {
        font-family: "font3";
        src: url("/font/Crimson_Text,DM_Sans,Inter,Roboto,TikTok_Sans/Crimson_Text/CrimsonText-Regular.ttf") format("truetype");
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const timeline = [
      { el: titleRef.current, delay: 300 },
      { el: subtitleRef.current, delay: 600 },
      { el: ctaRef.current, delay: 900 },
    ];

    timeline.forEach(({ el, delay }) => {
      setTimeout(() => {
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      }, delay);
    });

    imageRefs.current.forEach((img, index) => {
      setTimeout(() => {
        if (img) {
          img.style.opacity = "1";
          img.style.transform = "scale(1)";
        }
      }, 400 + index * 150);
    });
  }, []);
  const navigate = useNavigate();

  const collections = [
    {
      title: "Cloths",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      path: "/collation/kurtis",
    },
    {
      title: "Greys",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
      path: "/collation/greys",
    },
    {
      title: "Fabric",
      image: fabrics,
      path: "/collation/cloth",
    },
  ];

  return (
    <div
      ref={heroRef}
      style={{
        minHeight: "100vh",
        // background: "linear-gradient(135deg, #f9fafb 0%, #e5e7eb 100%)",
        position: "relative",
        overflow: "hidden",
        padding: "64px 0",
      }}
    >
      {/* Animated background overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.3,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 20% 50%, rgba(0,0,0,0.05) 0%, transparent 50%)",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 16px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Hero Content */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "96px",
            marginTop: "48px",
          }}
        >
          <h1
            ref={titleRef}
            style={{
              fontSize: "6rem",
              fontFamily: "font1, sans-serif",
              fontWeight: 900,
              color: "#111827",
              marginBottom: "16px",
              letterSpacing: "-0.025em",
              lineHeight: 1,
              opacity: 0,
              transform: "translateY(100px)",
              transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            NEW COLLECTION
          </h1>

          <p
            ref={subtitleRef}
            style={{
              fontSize: "1.25rem",
              fontFamily: "font2, sans-serif",
              color: "#4b5563",
              marginBottom: "32px",
              fontWeight: 300,
              letterSpacing: "0.025em",
              maxWidth: "672px",
              margin: "0 auto 32px",
              opacity: 0,
              transform: "translateY(50px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            Discover our latest styles that blend comfort with contemporary
            fashion
          </p>

          <div
            ref={ctaRef}
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
              opacity: 0,
              transform: "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <button
              style={{
                backgroundColor: "#3A4A0D",
                color: "#fff",
                padding: "16px 40px",
                fontSize: "1rem",
                fontFamily: "font1, sans-serif",
                fontWeight: 600,
                letterSpacing: "0.1em",
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#3a4a0dff";
                e.currentTarget.style.boxShadow = "0 20px 25px -5px #3a4a0d3f";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#3A4A0D"; // Fixed color
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              SHOP NOW
            </button>

            <button
              style={{
                backgroundColor: "transparent",
                color: "#000",
                border: "2px solid #000",
                padding: "16px 40px",
                fontSize: "1rem",
                fontFamily: "font1, sans-serif",
                fontWeight: 600,
                letterSpacing: "0.1em",
                borderRadius: "50px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              VIEW LOOKBOOK
            </button>
          </div>
        </div>

        {/* Featured Collections Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            marginTop: "32px",
          }}
        >
          {collections.map((collection, index) => (
            <div
              key={index}
              ref={(el) => (imageRefs.current[index] = el)}
              onClick={() => navigate(collection.path)}
              style={{
                position: "relative",
                height: "550px",
                overflow: "hidden",
                cursor: "pointer",
                opacity: 0,
                transform: "scale(0.8)",
                transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(${collection.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transition: "transform 0.7s ease-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
                  opacity: 0.85,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "32px",
                  transition: "opacity 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0.85";
                }}
              >
                <h3
                  style={{
                    color: "#fff",
                    fontSize: "2.25rem",
                    fontFamily: "font3, serif",
                    fontWeight: 700,
                    letterSpacing: "0.025em",
                  }}
                >
                  {collection.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "32px",
            marginTop: "96px",
            textAlign: "center",
          }}
        >
          {[
            { number: "500+", label: "Products" },
            { number: "50K+", label: "Happy Customers" },
            { number: "4.9", label: "Rating" },
          ].map((stat, index) => (
            <div key={index}>
              <div
                style={{
                  fontSize: "3.75rem",
                  fontFamily: "font1, sans-serif",
                  fontWeight: 900,
                  color: "#111827",
                  marginBottom: "8px",
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: "0.875rem",
                  fontFamily: "font2, sans-serif",
                  color: "#4b5563",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
