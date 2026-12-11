
import React from "react";

import {
  Box,
  Divider,
  Typography,
  IconButton,
  Stack,
  Container,
  Link,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Dishes", path: "/dishes" },
    { label: "Cart", path: "/cart" },
    { label: "Order", path: "/order" },
    { label: "Profile", path: "/profile" },
    { label: "Login", path: "/login" },
  ];

  const socialLinks = [
    {
      icon: <GoogleIcon />,
      link: "https://www.google.com",
      label: "Google",
    },
    {
      icon: <WhatsAppIcon />,
      link: "https://web.whatsapp.com/",
      label: "WhatsApp",
    },
    {
      icon: <InstagramIcon />,
      link: "https://www.instagram.com/",
      label: "Instagram",
    },
    {
      icon: <FacebookIcon />,
      link: "https://www.facebook.com/",
      label: "Facebook",
    },
    {
      icon: <XIcon />,
      link: "https://x.com/",
      label: "X",
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background:
          "linear-gradient(135deg, #3D2314 0%, #59351F 55%, #7A321C 100%)",
        color: "#FFF8F0",
        mt: 5,
        pt: 5,
        pb: 2,
      }}
    >
      <Container maxWidth="lg">

        {/* Footer Main Content */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 4,
            pb: 4,
          }}
        >

          {/* Brand Section */}
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 1,
                mb: 1,
              }}
            >
              <RestaurantIcon
                sx={{
                  fontSize: 38,
                  color: "#FFBA08",
                }}
              />

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  letterSpacing: "-1px",
                  color: "#FFF8F0",
                }}
              >
                Food
                <Box
                  component="span"
                  sx={{ color: "#FFBA08" }}
                >
                  Kart
                </Box>
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#E8CBB3",
                maxWidth: 280,
                lineHeight: 1.8,
              }}
            >
              Delicious food, fresh flavors and happiness
              delivered straight to your doorstep!
            </Typography>
          </Box>

          {/* Quick Links */}
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "#FFBA08",
                mb: 2,
              }}
            >
              Quick Links
            </Typography>

            <Stack
              direction="row"
              flexWrap="wrap"
              justifyContent="center"
              sx={{
                gap: { xs: 2, md: 2.5 },
                maxWidth: 380,
              }}
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  component="button"
                  underline="none"
                  onClick={() => navigate(item.path)}
                  sx={{
                    color: "#E8CBB3",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                    transition: "0.3s",

                    "&:hover": {
                      color: "#FFBA08",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* Social Media */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "#FFBA08",
                mb: 2,
              }}
            >
              Follow Us
            </Typography>

            <Stack
              direction="row"
              spacing={1.2}
              justifyContent="center"
            >
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  aria-label={social.label}
                  onClick={() =>
                    window.open(
                      social.link,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  sx={{
                    width: 40,
                    height: 40,
                    color: "#59351F",
                    backgroundColor: "#FFF8F0",
                    transition: "all 0.3s ease",

                    "&:hover": {
                      backgroundColor: "#E85D04",
                      color: "#fff",
                      transform: "translateY(-5px)",
                      boxShadow:
                        "0 5px 12px rgba(0,0,0,0.25)",
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Box>
        </Box>

        {/* Divider */}
        <Divider
          sx={{
            borderColor: "rgba(255,248,240,0.2)",
            mb: 2,
          }}
        />

        {/* Copyright */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
            textAlign: "center",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "#E8CBB3",
              fontSize: "13px",
            }}
          >
            © {new Date().getFullYear()} FoodKart. All rights reserved.
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "#FFBA08",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Made with ❤️ for Food Lovers
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
