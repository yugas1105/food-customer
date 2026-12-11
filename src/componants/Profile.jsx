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
  Restaurant,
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
        minHeight: "80vh",
        backgroundColor: "#FFF8F0",
        py: { xs: 5, md: 8 },
        px: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 550,
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          backgroundColor: "#fff",
          border: "1px solid #F3E1D1",
          boxShadow: "0 12px 35px rgba(89, 53, 31, 0.10)",
        }}
      >
        <Stack alignItems="center" spacing={1}>
          <Avatar
            sx={{
              width: 85,
              height: 85,
              bgcolor: "#FFF0E2",
              color: "#E85D04",
            }}
          >
            <Person sx={{ fontSize: 48 }} />
          </Avatar>

          <Typography
            variant="h4"
            sx={{
              color: "#59351F",
              fontWeight: 800,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            My Profile
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#8B6B58", textAlign: "center" }}
          >
            Manage your FoodKart account information
          </Typography>
        </Stack>

        <Divider sx={{ my: 3, borderColor: "#F3E1D1" }} />

        <Stack spacing={2.5}>
          {profileDetails.map((detail) => (
            <Box
              key={detail.label}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                p: 2,
                borderRadius: 2.5,
                backgroundColor: "#FFF8F0",
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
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

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 600,
                    display: "block",
                    mb: 0.3,
                  }}
                >
                  {detail.label}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    overflowWrap: "anywhere",
                  }}
                >
                  {detail.value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>

        <Button
          fullWidth
          variant="contained"
          startIcon={<Logout />}
          onClick={handleLogout}
          sx={{
            mt: 4,
            py: 1.4,
            borderRadius: 2.5,
            fontSize: 15,
            fontWeight: 700,
            textTransform: "capitalize",
            background: "linear-gradient(135deg, #E85D04, #D62828)",
            boxShadow: "0 5px 14px rgba(232, 93, 4, 0.25)",
            "&:hover": {
              background: "linear-gradient(135deg, #D62828, #A4161A)",
              boxShadow: "0 7px 18px rgba(214, 40, 40, 0.3)",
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