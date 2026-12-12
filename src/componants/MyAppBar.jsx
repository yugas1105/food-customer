
import React, { useState } from "react";

import {
  AppBar,
  Badge,
  Box,
  IconButton,
  List,
  ListItem,
  Toolbar,
  Typography,
  Button,
  Drawer,
  Divider,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const MyAppBar = () => {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  const { itemCount } = useSelector((state) => state.cart);
  const { isLogin } = useSelector((state) => state.user);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Dishes", path: "/dishes" },
    { label: "Order", path: "/order" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleAccount = () => {
    handleNavigate(isLogin ? "/profile" : "/login");
  };

  const mobileMenu = (
    <Box
      sx={{
        width: { xs: 260, sm: 300 },
        height: "100%",
        backgroundColor: "#FFF8F0",
        color: "#3D2314",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2.5,
          py: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <RestaurantIcon sx={{ fontSize: 30, color: "#E85D04" }} />

          <Typography
            variant="h6"
            sx={{ fontWeight: 900, color: "#D62828" }}
          >
            Food
            <Box component="span" sx={{ color: "#E85D04" }}>
              Kart
            </Box>
          </Typography>
        </Box>

        <IconButton onClick={() => setMobileOpen(false)}>
          <CloseIcon sx={{ color: "#59351F" }} />
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: "#F4D5B5" }} />

      <List sx={{ px: 2, py: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              onClick={() => handleNavigate(item.path)}
              sx={{
                borderRadius: 2,
                py: 1.3,
                color: "#59351F",
                "&:hover": {
                  backgroundColor: "#FFE4CC",
                  color: "#E85D04",
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: 700,
                  fontSize: 15,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}

        {isLogin && (
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              onClick={() => handleNavigate("/cart")}
              sx={{
                borderRadius: 2,
                py: 1.3,
                color: "#59351F",
                "&:hover": {
                  backgroundColor: "#FFE4CC",
                  color: "#E85D04",
                },
              }}
            >
              <Badge
                badgeContent={itemCount}
                color="error"
                sx={{ mr: 2 }}
              >
                <ShoppingCartIcon />
              </Badge>

              <ListItemText
                primary="Cart"
                primaryTypographyProps={{
                  fontWeight: 700,
                  fontSize: 15,
                }}
              />
            </ListItemButton>
          </ListItem>
        )}
      </List>

      <Divider sx={{ borderColor: "#F4D5B5" }} />

      <Box sx={{ p: 2.5 }}>
        <Button
          fullWidth
          onClick={handleAccount}
          variant="contained"
          startIcon={<AccountCircleIcon />}
          sx={{
            backgroundColor: "#E85D04",
            color: "#fff",
            fontWeight: 700,
            borderRadius: "25px",
            py: 1.2,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#D62828",
            },
          }}
        >
          {isLogin ? "My Account" : "Login"}
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={3}
        sx={{
          background: "#FFF8F0",
          color: "#3D2314",
          borderBottom: "2px solid #F4D5B5",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: "64px !important", sm: "70px !important", md: "75px !important" },
            px: { xs: 2, sm: 3, md: 5, lg: 8 },
            display: "flex",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          {/* Logo */}
          <Box
            onClick={() => handleNavigate("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              gap: { xs: 0.5, sm: 1 },
              flexShrink: 0,
            }}
          >
            <RestaurantIcon
              sx={{
                fontSize: { xs: 30, sm: 34, md: 38 },
                color: "#E85D04",
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: "21px", sm: "24px", md: "28px" },
                fontWeight: 900,
                color: "#D62828",
                letterSpacing: "-1px",
              }}
            >
              Food
              <Box component="span" sx={{ color: "#E85D04" }}>
                Kart
              </Box>
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <List
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: { md: 0.5, lg: 1 },
              p: 0,
            }}
          >
            {navItems.map((item) => (
              <ListItem
                key={item.label}
                disablePadding
                sx={{ width: "auto" }}
              >
                <Button
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    fontSize: { md: "14px", lg: "15px" },
                    px: { md: 1.5, lg: 2 },
                    py: 1,
                    borderRadius: "25px",
                    textTransform: "none",
                    transition: "0.3s",
                    "&:hover": {
                      backgroundColor: "#E85D04",
                      color: "#fff",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              </ListItem>
            ))}

            {isLogin && (
              <ListItem disablePadding sx={{ width: "auto" }}>
                <Button
                  onClick={() => handleNavigate("/cart")}
                  startIcon={
                    <Badge
                      badgeContent={itemCount}
                      color="error"
                      overlap="circular"
                    >
                      <ShoppingCartIcon />
                    </Badge>
                  }
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    fontSize: { md: "14px", lg: "15px" },
                    px: { md: 1.5, lg: 2 },
                    py: 1,
                    borderRadius: "25px",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#E85D04",
                      color: "#fff",
                    },
                  }}
                >
                  Cart
                </Button>
              </ListItem>
            )}
          </List>

          {/* Desktop Login / Account */}
          <Button
            onClick={handleAccount}
            variant="contained"
            startIcon={<AccountCircleIcon />}
            sx={{
              display: { xs: "none", md: "inline-flex" },
              background: "#E85D04",
              color: "#fff",
              fontWeight: 700,
              borderRadius: "25px",
              px: { md: 2, lg: 3 },
              py: 1,
              textTransform: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(232,93,4,0.25)",
              "&:hover": {
                background: "#D62828",
                boxShadow: "0 6px 16px rgba(214,40,40,0.3)",
                transform: "translateY(-2px)",
              },
            }}
          >
            {isLogin ? "My Account" : "Login"}
          </Button>

          {/* Mobile Menu Button */}
          <IconButton
            onClick={() => setMobileOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#59351F",
              backgroundColor: "#FFE8D6",
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "#FFD5B5",
              },
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: { xs: 260, sm: 300 },
          },
        }}
      >
        {mobileMenu}
      </Drawer>
    </>
  );
};

export default MyAppBar;
