
import React from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Avatar,
  Divider,
  Stack,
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
        backgroundColor: "#fff",
        px: 2,
      
        // py: { xs: 3, md: 6 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 950,
          borderRadius: 4,
          mt:12,
          overflow: "hidden",
          border: "1px solid #F0E2D8",
          boxShadow: "0 10px 35px rgba(89, 53, 31, 0.09)",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Left Profile Sidebar */}
        <Box
          sx={{
            width: { xs: "100%", md: "32%" },
            background: "linear-gradient(145deg, #FFF0E2, #FFE1CC)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            p: { xs: 3, md: 4 },
          }}
        >
          <Avatar
            sx={{
              width: 105,
              height: 105,
              bgcolor: "#fff",
              color: "#E85D04",
              mb: 2,
              boxShadow: "0 5px 18px rgba(89, 53, 31, 0.12)",
            }}
          >
            <Person sx={{ fontSize: 65 }} />
          </Avatar>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "#59351F",
              overflowWrap: "anywhere",
            }}
          >
            {userData?.name || "User"}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#8B6B58",
              mt: 0.5,
              overflowWrap: "anywhere",
            }}
          >
            {userData?.email || "FoodKart Customer"}
          </Typography>

          <Box
            sx={{
              width: 55,
              height: 3,
              borderRadius: 5,
              backgroundColor: "#E85D04",
              my: 3,
            }}
          />

          <Typography
            variant="body2"
            sx={{ color: "#8B6B58", mb: 3 }}
          >
            Manage your FoodKart account information
          </Typography>

          <Button
            fullWidth
            variant="contained"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              maxWidth: 220,
              py: 1.2,
              borderRadius: 2,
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

        {/* Right Profile Details */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 2.5, sm: 4, md: 5 },
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "#59351F",
              mb: 0.5,
            }}
          >
            Personal Information
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#8B6B58", mb: 3 }}
          >
            Your registered account details
          </Typography>

          <Divider sx={{ borderColor: "#F0E2D8", mb: 1 }} />

          <Stack divider={<Divider sx={{ borderColor: "#F0E2D8" }} />}>
            {profileDetails.map((detail) => (
              <Box
                key={detail.label}
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "40px 1fr",
                    sm: "45px 145px minmax(0, 1fr)",
                  },
                  alignItems: "center",
                  columnGap: 2,
                  py: 2.2,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#E85D04",
                    backgroundColor: "#FFF0E2",
                  }}
                >
                  {detail.icon}
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    display: { xs: "none", sm: "block" },
                    fontWeight: 700,
                    color: "#8B6B58",
                  }}
                >
                  {detail.label}
                </Typography>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: { xs: "block", sm: "none" },
                      fontWeight: 600,
                      color: "#8B6B58",
                      mb: 0.3,
                    }}
                  >
                    {detail.label}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 700,
                      color: "#59351F",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {detail.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile;
