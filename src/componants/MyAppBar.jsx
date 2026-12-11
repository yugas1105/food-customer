
import React from "react";
import {
  AppBar,
  Badge,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Typography,
  Button,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const MyAppBar = () => {
  const navigate = useNavigate();

  const { itemCount } = useSelector((state) => state.cart);
  const { isLogin } = useSelector((state) => state.user);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Dishes", path: "/dishes" },
    { label: "Order", path: "/order" },
    // ...(isLogin ? [{ label: "Profile", path: "/profile" }] : []),
  ];

  return (
    <AppBar
      position="fixed"
      elevation={3}
      sx={{
        background: "#FFF8F0",
        color: "#3D2314",
        borderBottom: "2px solid #F4D5B5",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "75px !important",
          px: { xs: 2, md: 5 },
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Box
          onClick={() => navigate("/")}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            gap: 1,
          }}
        >
          <RestaurantIcon
            sx={{
              fontSize: 38,
              color: "#E85D04",
            }}
          />

          <Typography
            variant="h5"
            sx={{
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

        {/* Navigation */}
        <List
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 1,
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
                onClick={() => navigate(item.path)}
                sx={{
                  color: "#59351F",
                  fontWeight: 700,
                  fontSize: "15px",
                  px: 2,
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

          {/* Cart */}
          {isLogin && (
            <ListItem disablePadding sx={{ width: "auto" }}>
              <Button
                onClick={() => navigate("/cart")}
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
                  fontSize: "15px",
                  px: 2,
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

        {/* Login */}
        <Button
          onClick={() => navigate(isLogin ? "/profile" : "/login")}
          variant="contained"
          startIcon={<AccountCircleIcon />}
          sx={{
            background: "#E85D04",
            color: "#fff",
            fontWeight: 700,
            borderRadius: "25px",
            px: 3,
            py: 1,
            textTransform: "none",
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
      </Toolbar>
    </AppBar>
  );
};

export default MyAppBar;
