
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
  Refresh,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import API from "../API.js";

const Order = () => {
  const navigate = useNavigate();

  const [allOrdersData, setAllOrdersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { userData } = useSelector((state) => state.user);

  const fetchOrders = async () => {
    if (!userData?._id) {
      setAllOrdersData([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await API.post("/api/fetchordersbycustomer", {
        customerId: userData._id,
      });

      setAllOrdersData(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Unable to load your orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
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
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        pt: { xs: 10, sm: 11, md: 13 },
        pb: { xs: 5, md: 8 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 7 },
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          maxWidth: 1400,
          mx: "auto",
          width: "100%",
        }}
      >
        {/* PAGE HEADING */}

        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Typography
            sx={{
              fontWeight: 900,
              color: "#59351F",
              fontSize: { xs: 23, sm: 27, md: 32 },
            }}
          >
            My Orders
          </Typography>

          <Typography
            sx={{
              color: "#8B6B58",
              fontSize: { xs: 13, sm: 14 },
              mt: 0.5,
            }}
          >
            Track and manage all your food orders.
          </Typography>
        </Box>

        {/* LOADING */}

        {loading ? (
          <Box
            sx={{
              minHeight: "45vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <CircularProgress
              size={45}
              thickness={4}
              sx={{ color: "#E85D04" }}
            />

            <Typography
              sx={{
                color: "#8B6B58",
                fontWeight: 600,
              }}
            >
              Loading your orders...
            </Typography>
          </Box>
        ) : error ? (

          /* ERROR */

          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              textAlign: "center",
              borderRadius: 3,
              border: "1px solid #F3E1D1",
              backgroundColor: "#fff",
              boxShadow: "0 5px 18px rgba(89,53,31,0.05)",
            }}
          >
            <ShoppingBag
              sx={{
                fontSize: 55,
                color: "#E8CBB3",
                mb: 1,
              }}
            />

            <Typography
              sx={{
                color: "#D62828",
                fontWeight: 700,
                mb: 2,
              }}
            >
              {error}
            </Typography>

            <Button
              variant="contained"
              startIcon={<Refresh />}
              onClick={fetchOrders}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2,
                background: "linear-gradient(135deg, #E85D04, #D62828)",
                textTransform: "none",
                fontWeight: 700,
                "&:hover": {
                  background: "linear-gradient(135deg, #D62828, #A4161A)",
                },
              }}
            >
              Try Again
            </Button>
          </Paper>
        ) : allOrdersData.length === 0 ? (

          /* EMPTY ORDERS */

          <Paper
            elevation={0}
            sx={{
              py: { xs: 6, sm: 8 },
              px: { xs: 2, sm: 4 },
              textAlign: "center",
              borderRadius: 4,
              border: "1px solid #F3E1D1",
              backgroundColor: "#fff",
              boxShadow: "0 8px 25px rgba(89,53,31,0.06)",
            }}
          >
            <Box
              sx={{
                width: { xs: 85, sm: 105 },
                height: { xs: 85, sm: 105 },
                borderRadius: "50%",
                backgroundColor: "#FFF0E2",
                color: "#E85D04",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2.5,
              }}
            >
              <ShoppingBag
                sx={{ fontSize: { xs: 43, sm: 53 } }}
              />
            </Box>

            <Typography
              sx={{
                color: "#59351F",
                fontWeight: 900,
                mb: 1,
                fontSize: { xs: 21, sm: 25 },
              }}
            >
              No Orders Yet!
            </Typography>

            <Typography
              sx={{
                color: "#8B6B58",
                mb: 3,
                fontSize: { xs: 13, sm: 15 },
                maxWidth: 430,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              You haven't placed any orders. Explore our delicious
              menu and order your favorite food.
            </Typography>

            <Button
              variant="contained"
              startIcon={<Restaurant />}
              onClick={() => navigate("/dishes")}
              sx={{
                px: 4,
                py: 1.3,
                borderRadius: 2,
                fontWeight: 800,
                textTransform: "none",
                background: "linear-gradient(135deg, #E85D04, #D62828)",
                boxShadow: "0 4px 12px rgba(232,93,4,0.2)",
                "&:hover": {
                  background: "linear-gradient(135deg, #D62828, #A4161A)",
                },
              }}
            >
              Explore Dishes
            </Button>
          </Paper>
        ) : (

          /* ORDER CARDS */

          <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
            {allOrdersData.map((order, index) => {
              const styles = getStatusStyles(order.status);

              return (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  lg={3}
                  key={order._id}
                  sx={{ display: "flex", minWidth: 0 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      p: { xs: 2, sm: 2.5, md: 3 },
                      borderRadius: 3,
                      backgroundColor: "#fff",
                      border: "1px solid #F3E1D1",
                      boxShadow: "0 5px 18px rgba(89,53,31,0.07)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: {
                          xs: "none",
                          md: "translateY(-6px)",
                        },
                        boxShadow: "0 12px 28px rgba(89,53,31,0.14)",
                      },
                    }}
                  >
                    {/* CARD HEADER */}

                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={2.5}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          flexShrink: 0,
                          borderRadius: 2,
                          backgroundColor: "#FFF0E2",
                          color: "#E85D04",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ShoppingBag sx={{ fontSize: 23 }} />
                      </Box>

                      <Typography
                        variant="caption"
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 800,
                          letterSpacing: 0.5,
                        }}
                      >
                        ORDER #{index + 1}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        color: "#59351F",
                        fontWeight: 900,
                        fontSize: { xs: 17, sm: 19 },
                        mb: 2,
                      }}
                    >
                      Your Food Order
                    </Typography>

                    {/* ORDER STATUS */}

                    <Box
                      sx={{
                        display: "inline-flex",
                        alignSelf: "flex-start",
                        alignItems: "center",
                        gap: 0.8,
                        px: 1.5,
                        py: 0.8,
                        borderRadius: 2,
                        backgroundColor: styles.background,
                        color: styles.color,
                        mb: 2.5,
                        maxWidth: "100%",
                      }}
                    >
                      {React.cloneElement(styles.icon, {
                        sx: { fontSize: 18 },
                      })}

                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        {styles.label}
                      </Typography>
                    </Box>

                    {/* TOTAL AMOUNT */}

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#FFF8F0",
                        border: "1px solid #F3E1D1",
                        mb: 2.5,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 600,
                        }}
                      >
                        Total Amount
                      </Typography>

                      <Typography
                        sx={{
                          color: "#E85D04",
                          fontWeight: 900,
                          fontSize: { xs: 22, sm: 24 },
                          mt: 0.3,
                        }}
                      >
                        ₹{order.totalPrice}
                      </Typography>
                    </Box>

                    <Box sx={{ flexGrow: 1 }} />

                    {/* VIEW DETAILS */}

                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() =>
                        navigate("/orderdetails", { state: order })
                      }
                      sx={{
                        py: 1.2,
                        borderRadius: 2,
                        fontWeight: 800,
                        fontSize: 13,
                        textTransform: "none",
                        background: "linear-gradient(135deg, #E85D04, #D62828)",
                        boxShadow: "none",
                        "&:hover": {
                          background: "linear-gradient(135deg, #D62828, #A4161A)",
                          boxShadow: "0 4px 12px rgba(214,40,40,0.15)",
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
