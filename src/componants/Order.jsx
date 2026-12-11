import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  Paper,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  CheckCircle,
  HourglassEmpty,
  LocalDining,
  LocalShipping,
  ShoppingBag,
  Restaurant,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import API from "../API";

const Order = () => {
  const navigate = useNavigate();

  const [allOrdersData, setAllOrdersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await API.post("/api/fetchordersbycustomer", {
          customerId: userData._id,
        });

        setAllOrdersData(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (error) {
        console.error("Error fetching orders:", error);
        setError("Unable to load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (userData?._id) {
      fetchOrders();
    } else {
      setAllOrdersData([]);
      setLoading(false);
    }
  }, [userData?._id]);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Delivered":
        return {
          icon: <CheckCircle />,
          color: "#2E7D32",
          background: "#E8F5E9",
          label: "Delivered",
        };

      case "Pending":
        return {
          icon: <HourglassEmpty />,
          color: "#E65100",
          background: "#FFF3E0",
          label: "Pending",
        };

      case "Preparing":
        return {
          icon: <LocalDining />,
          color: "#8E4B20",
          background: "#FFF0E2",
          label: "Preparing",
        };

      case "Dispatched":
        return {
          icon: <LocalShipping />,
          color: "#0277BD",
          background: "#E1F5FE",
          label: "Dispatched",
        };

      default:
        return {
          icon: <ShoppingBag />,
          color: "#8B6B58",
          background: "#F5EDE6",
          label: status || "Unknown",
        };
    }
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        backgroundColor: "#FFF8F0",
        pt: { xs: 5, md: 7 },
        pb: 8,
        px: { xs: 2, sm: 4, md: 7 },
      }}
    >
      <Box sx={{ maxWidth: 1250, mx: "auto" }}>
        <Typography
          variant="subtitle1"
          sx={{
            color: "#8B6B58",
            fontWeight: 600,
            mb: 1,
          }}
        >
          Welcome back,{" "}
          <Box component="span" sx={{ color: "#E85D04" }}>
            {userData?.name || "Food Lover"}
          </Box>
        </Typography>

        <Typography
          variant="h4"
          sx={{
            color: "#59351F",
            fontWeight: 800,
            fontFamily: "Poppins, sans-serif",
            mb: 1,
          }}
        >
          My Orders
        </Typography>

        <Typography
          variant="body1"
          sx={{ color: "#8B6B58", mb: 4 }}
        >
          Track your delicious orders and check their delivery status.
        </Typography>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 8,
            }}
          >
            <CircularProgress sx={{ color: "#E85D04" }} />
          </Box>
        ) : error ? (
          <Paper
            elevation={0}
            sx={{
              p: 4,
              textAlign: "center",
              borderRadius: 3,
              border: "1px solid #F3E1D1",
              backgroundColor: "#fff",
            }}
          >
            <Typography sx={{ color: "#D62828", mb: 2 }}>
              {error}
            </Typography>

            <Button
              variant="contained"
              onClick={() => window.location.reload()}
              sx={{
                background: "linear-gradient(135deg, #E85D04, #D62828)",
                textTransform: "capitalize",
              }}
            >
              Try Again
            </Button>
          </Paper>
        ) : allOrdersData.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              py: 7,
              px: 3,
              textAlign: "center",
              borderRadius: 4,
              border: "1px solid #F3E1D1",
              backgroundColor: "#fff",
              boxShadow: "0 8px 25px rgba(89, 53, 31, 0.06)",
            }}
          >
            <Box
              sx={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                backgroundColor: "#FFF0E2",
                color: "#E85D04",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <ShoppingBag sx={{ fontSize: 48 }} />
            </Box>

            <Typography
              variant="h5"
              sx={{ color: "#59351F", fontWeight: 800, mb: 1 }}
            >
              No Orders Yet!
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "#8B6B58", mb: 3 }}
            >
              You haven't placed any orders. Explore our delicious menu
              and order your favorite food.
            </Typography>

            <Button
              variant="contained"
              startIcon={<Restaurant />}
              onClick={() => navigate("/dishes")}
              sx={{
                px: 4,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "capitalize",
                background: "linear-gradient(135deg, #E85D04, #D62828)",
                "&:hover": {
                  background: "linear-gradient(135deg, #D62828, #A4161A)",
                },
              }}
            >
              Explore Dishes
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {allOrdersData.map((order, index) => {
              const styles = getStatusStyles(order.status);

              return (
                <Grid item xs={12} sm={6} md={4} key={order._id}>
                  <Paper
                    elevation={0}
                    sx={{
                      height: "100%",
                      p: 3,
                      borderRadius: 3,
                      backgroundColor: "#fff",
                      border: "1px solid #F3E1D1",
                      boxShadow: "0 6px 20px rgba(89, 53, 31, 0.07)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 12px 28px rgba(89, 53, 31, 0.13)",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={2}
                    >
                      <Box
                        sx={{
                          width: 45,
                          height: 45,
                          borderRadius: 2,
                          backgroundColor: "#FFF0E2",
                          color: "#E85D04",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ShoppingBag />
                      </Box>

                      <Typography
                        variant="caption"
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 600,
                        }}
                      >
                        ORDER #{index + 1}
                      </Typography>
                    </Stack>

                    <Typography
                      variant="h6"
                      sx={{
                        color: "#59351F",
                        fontWeight: 800,
                        mb: 2,
                      }}
                    >
                      Your Food Order
                    </Typography>

                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        px: 1.5,
                        py: 0.8,
                        borderRadius: 2,
                        backgroundColor: styles.background,
                        color: styles.color,
                        mb: 2,
                      }}
                    >
                      {styles.icon}
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 700 }}
                      >
                        {styles.label}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#FFF8F0",
                        mb: 2.5,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "#8B6B58" }}
                      >
                        Total Amount
                      </Typography>

                      <Typography
                        variant="h5"
                        sx={{
                          color: "#E85D04",
                          fontWeight: 800,
                        }}
                      >
                        ₹{order.totalPrice}
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() =>
                        navigate("/orderdetails", { state: order })
                      }
                      sx={{
                        py: 1.2,
                        borderRadius: 2,
                        fontWeight: 700,
                        textTransform: "capitalize",
                        background:
                          "linear-gradient(135deg, #E85D04, #D62828)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #D62828, #A4161A)",
                        },
                      }}
                    >
                      View Order Details
                    </Button>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default Order;