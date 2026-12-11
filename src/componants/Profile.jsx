
import React from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Avatar,
  Divider,
  Grid,
} from "@mui/material";

import {
  Person,
  Email,
  LocationOn,
  Phone,
  Logout,
} from "@mui/icons-material";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "./reduxwork/UserSlice";

const Profile = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profileDetails = [
    {
      label: "Full Name",
      value: userData?.name || "Not available",
      icon: <Person />,
    },
    {
      label: "Email Address",
      value: userData?.email || "Not available",
      icon: <Email />,
    },
    {
      label: "Address",
      value:
        [
          userData?.address?.street,
          userData?.address?.city,
          userData?.address?.postalCode,
        ]
          .filter(Boolean)
          .join(", ") || "Not available",
      icon: <LocationOn />,
    },
    {
      label: "Mobile Number",
      value: userData?.Phone || "Not available",
      icon: <Phone />,
    },
  ];

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        boxSizing: "border-box",
        backgroundColor: "#FFF",
        pt:12,
        px: 2,
        py: { xs: 3, md: 4 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 850,
          p: { xs: 2.5, sm: 4 },
          borderRadius: 3,
          backgroundColor: "#fff",
          border: "1px solid #F3E1D1",
          boxShadow: "0 8px 25px rgba(89, 53, 31, 0.10)",
        }}
      >
        {/* Profile Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              width: 70,
              height: 70,
              bgcolor: "#FFF0E2",
              color: "#E85D04",
            }}
          >
            <Person sx={{ fontSize: 42 }} />
          </Avatar>

          <Box>
            <Typography
              variant="h5"
              sx={{ color: "#59351F", fontWeight: 800 }}
            >
              My Profile
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "#8B6B58" }}
            >
              Manage your FoodKart account information
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 3, borderColor: "#F3E1D1" }} />

        {/* Horizontal Profile Details */}
        <Grid container spacing={2}>
          {profileDetails.map((detail) => (
            <Grid item xs={12} sm={6} key={detail.label}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  p: 2,
                  height: "100%",
                  minHeight: 85,
                  boxSizing: "border-box",
                  borderRadius: 2,
                  backgroundColor: "#FFF8F0",
                  border: "1px solid #F3E1D1",
                  transition: "0.3s",

                  "&:hover": {
                    backgroundColor: "#FFF0E2",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 45,
                    height: 45,
                    flexShrink: 0,
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#E85D04",
                    backgroundColor: "#FFE5D0",
                  }}
                >
                  {detail.icon}
                </Box>

                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                      display: "block",
                    }}
                  >
                    {detail.label}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#59351F",
                      fontWeight: 700,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {detail.value}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Logout */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Button
            variant="contained"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              minWidth: 200,
              py: 1.2,
              borderRadius: 2,
              fontSize: 14,
              fontWeight: 700,
              textTransform: "none",
              background: "linear-gradient(135deg, #E85D04, #D62828)",
              boxShadow: "0 4px 12px rgba(232, 93, 4, 0.2)",

              "&:hover": {
                background: "linear-gradient(135deg, #D62828, #A4161A)",
              },
            }}
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile;
