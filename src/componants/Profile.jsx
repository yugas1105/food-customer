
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
      value: [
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
        height: "calc(100vh - 75px)",
        minHeight: 0,
        boxSizing: "border-box",
        overflow: "hidden",
        backgroundColor: "#FFF8F0",
        px: 2,
        pt: "85px",
        pb: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 500,
          p: { xs: 2, sm: 2.5 },
          borderRadius: 3,
          backgroundColor: "#fff",
          border: "1px solid #F3E1D1",
          boxShadow: "0 8px 25px rgba(89, 53, 31, 0.10)",
        }}
      >
        {/* Profile Header */}
        <Stack alignItems="center" spacing={0.5}>
          <Avatar
            sx={{
              width: 65,
              height: 65,
              bgcolor: "#FFF0E2",
              color: "#E85D04",
            }}
          >
            <Person sx={{ fontSize: 38 }} />
          </Avatar>

          <Typography
            variant="h5"
            sx={{
              color: "#59351F",
              fontWeight: 800,
            }}
          >
            My Profile
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#8B6B58",
              textAlign: "center",
              fontSize: 13,
            }}
          >
            Manage your FoodKart account information
          </Typography>
        </Stack>

        <Divider sx={{ my: 2, borderColor: "#F3E1D1" }} />

        {/* Profile Details */}
        <Stack spacing={1.5}>
          {profileDetails.map((detail) => (
            <Box
              key={detail.label}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "#FFF8F0",
                minHeight: 55,
                boxSizing: "border-box",
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  flexShrink: 0,
                  borderRadius: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#E85D04",
                  backgroundColor: "#FFF0E2",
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
                    lineHeight: 1.3,
                  }}
                >
                  {detail.label}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    overflowWrap: "anywhere",
                    lineHeight: 1.4,
                  }}
                >
                  {detail.value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>

        {/* Logout */}
        <Button
          fullWidth
          variant="contained"
          startIcon={<Logout />}
          onClick={handleLogout}
          sx={{
            mt: 2.5,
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
      </Paper>
    </Box>
  );
};

export default Profile;
