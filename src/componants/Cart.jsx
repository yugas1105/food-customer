import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  IconButton,
  Divider,
  Paper,
  Stack,
  CircularProgress,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";

import {
  decreQty,
  increQty,
  calculateTotal,
  removeItem,
} from "./reduxwork/CartSlice";

import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import PaymentIcon from "@mui/icons-material/Payment";

import { useAlert } from "../custom/CustomAlert";
import API from "../API";
import getImageUrl from "../utils/getImageUrl";

const Cart = () => {
  const { cartItem, cartTotal } = useSelector((state) => state.cart);
  const { userData } = useSelector((state) => state.user);

  const { showAlert } = useAlert();
  const dispatcher = useDispatch();

  const [loading, setLoading] = useState(false);

  // Calculate total whenever cart items change
  useEffect(() => {
    dispatcher(calculateTotal());
  }, [cartItem, dispatcher]);

  // Razorpay Payment
  const handlePayment = async () => {
    const loadScript = (src) => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
      });
    };

    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js",
    );

    if (!res) {
      showAlert(
        "Razorpay SDK failed to load. Check your internet connection.",
        "error",
      );
      return false;
    }

    try {
      const razorpay = await API.post("/api/razorpayorder", {
        customer: userData._id,
        amount: cartTotal,
      });

      const options = {
        key: "rzp_test_RRRqrm1ahDFT82",
        amount: cartTotal * 100,
        currency: "INR",
        name: "FoodKart",
        description: "Food Order Payment",
        order_id: razorpay.data.order.id,

        handler: function (response) {
          console.log("Payment response:", response);

          showAlert("Payment completed. Verifying payment...", "success");

          // Verify payment signature on backend.
          // Clear cart only after successful backend verification.
        },

        prefill: {
          name: userData?.Name || "Customer",
          email: userData?.Email || "",
          contact: userData?.Mobile || "",
        },

        theme: {
          color: "#E85D04",
        },

        modal: {
          ondismiss: function () {
            showAlert("Payment cancelled", "warning");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);
        showAlert("Payment Failed. Please try again.", "error");
      });

      paymentObject.open();

      return true;
    } catch (error) {
      console.error(error);
      showAlert("Unable to initiate payment", "error");
      return false;
    }
  };

  // Place Order
  const placeOrder = async () => {
    if (!userData?._id) {
      showAlert("Please login to place your order", "warning");
      return;
    }

    if (cartItem.length === 0) {
      showAlert("Your cart is empty!", "warning");
      return;
    }

    setLoading(true);

    const orderItems = cartItem.map((item) => ({
      food: item._id,
      quantity: item.Qty,
    }));

    const reqBody = {
      customer: userData._id,
      items: orderItems,
      totalPrice: cartTotal,
    };

    try {
      const result = await API.post("/api/createorder", reqBody);

      console.log("Order:", result.data);

      showAlert("Order created successfully", "success");

      await handlePayment();
    } catch (error) {
      console.error(error);
      showAlert("Unable to place order", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF",
        pt: { xs: 11, md: 13 },
        pb: 6,
        px: { xs: 2, sm: 3, md: 5 },
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {cartItem.length > 0 ? (
        <Box sx={{ width: "100%" }}>
          {/* ================= ORDER SUMMARY ================= */}

          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.5, sm: 2 },
              mb: 2,
              borderRadius: 2.5,
              backgroundColor: "#fff",
              border: "1px solid #F0E2D8",
              boxShadow: "0 2px 10px rgba(89,53,31,0.05)",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Heading */}
            <Typography
              sx={{
                fontWeight: 800,
                color: "#59351F",
                fontSize: "16px",
                mb: 1,
              }}
            >
              Order Summary
            </Typography>

            <Divider sx={{ mb: 1.5, borderColor: "#F0E2D8" }} />

            {/* Summary Details */}
            <Grid container spacing={1}>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Total Items
                </Typography>
                <Typography fontWeight={700} fontSize="14px" color="#59351F">
                  {cartItem.reduce((total, item) => total + item.Qty, 0)}
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Subtotal
                </Typography>
                <Typography fontWeight={700} fontSize="14px" color="#59351F">
                  ₹ {cartTotal}
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Delivery Charges
                </Typography>
                <Typography fontWeight={700} fontSize="14px" color="#16834A">
                  Free
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Grand Total
                </Typography>
                <Typography fontWeight={900} fontSize="16px" color="#D62828">
                  ₹ {cartTotal}
                </Typography>
              </Grid>
            </Grid>

            {/* Compact Bottom Section */}
            <Box
              sx={{
                mt: 1.5,
                pt: 1.2,
                borderTop: "1px solid #F0E2D8",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={0.6}
                sx={{ minWidth: 0 }}
              >
                <PaymentIcon sx={{ fontSize: 15, color: "#8B6B58" }} />
                <Typography
                  sx={{
                    color: "#8B6B58",
                    fontSize: "11px",
                  }}
                >
                  Secure payment by Razorpay
                </Typography>
              </Stack>

              <Button
                variant="contained"
                onClick={placeOrder}
                disabled={loading || cartItem.length === 0}
                startIcon={
                  loading ? (
                    <CircularProgress size={13} color="inherit" />
                  ) : (
                    <PaymentIcon sx={{ fontSize: 15 }} />
                  )
                }
                sx={{
                  flexShrink: 0,
                  minWidth: 145,
                  px: 2,
                  py: 0.7,
                  borderRadius: 1.5,
                  fontSize: "12px",
                  fontWeight: 700,
                  textTransform: "none",
                  background: "linear-gradient(135deg, #E85D04, #D62828)",
                  boxShadow: "none",
                  "&:hover": {
                    background: "linear-gradient(135deg, #D62828, #A4161A)",
                    boxShadow: "0 3px 8px rgba(214,40,40,0.15)",
                  },
                  "&:disabled": {
                    background: "#D6C6BA",
                    color: "#fff",
                  },
                }}
              >
                {loading ? "Processing..." : "Place Order"}
              </Button>
            </Box>
          </Paper>

          {/* ================= CART ITEMS ================= */}

          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              color: "#59351F",
              mb: 3,
            }}
          >
            Your Cart Items
          </Typography>

          <Grid
            container
            spacing={3}
            justifyContent="flex-start"
            alignItems="stretch"
          >
            {cartItem.map((dish) => {
              const dId = dish._id;

              return (
                <Grid
                  item
                  key={dish._id}
                  xs={12}
                  sm={6}
                  md={4}
                  lg={3}
                  sx={{
                    display: "flex",
                    minWidth: 0,
                  }}
                >
                  <Card
                    sx={{
                      width: "100%",
                      height: 420,
                      minHeight: 420,
                      maxWidth: "100%",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      borderRadius: "18px",
                      overflow: "hidden",
                      backgroundColor: "#fff",
                      border: "1px solid #F3E1D1",
                      boxShadow: "0 4px 15px rgba(89,53,31,0.08)",
                      transition: "all 0.3s ease",

                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 28px rgba(89,53,31,0.18)",
                      },
                    }}
                  >
                    {/* Food Image */}
                    <Box sx={{ position: "relative", overflow: "hidden" }}>
                      <CardMedia
                        component="img"
                        image={getImageUrl(dish.image)}
                        alt={dish.foodname}
                        sx={{
                          width: "100%",
                          minWidth: "300px",
                          height: 200,
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block",
                          transition: "transform 0.4s ease",

                          "&:hover": {
                            transform: "scale(1.04)",
                          },
                        }}
                      />
                    </Box>

                    {/* Category Label */}
                    <Box sx={{ px: 2.2, pt: 1.5 }}>
                      <Typography
                        component="span"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          color: "#E85D04",
                          backgroundColor: "#FFF1E6",
                          px: 1.3,
                          py: 0.5,
                          borderRadius: "6px",
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "0.6px",
                          textTransform: "uppercase",
                        }}
                      >
                        {dish.category?.replace("-", " ")}
                      </Typography>
                    </Box>

                    {/* Food Details */}
                    <CardContent
                      sx={{
                        flexGrow: 1,
                        p: 2.2,
                        pt: 1.5,
                        pb: 1,
                        minHeight: 0,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "#59351F",
                          mb: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {dish.foodname}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "#8B817A",
                          fontSize: "13px",
                          lineHeight: 1.6,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          minHeight: "42px",
                        }}
                      >
                        {dish.description}
                      </Typography>

                      {/* Price */}
                      <Typography
                        variant="h6"
                        sx={{
                          color: "#D62828",
                          fontWeight: 900,
                          mb: 1,
                        }}
                      >
                        ₹ {dish.price}
                      </Typography>
                    </CardContent>

                    {/* Quantity Controls */}
                    <CardActions
                      sx={{
                        p: 2,
                        pt: 0,
                        justifyContent: "space-between",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton
                          onClick={() => dispatcher(decreQty({ dId }))}
                          disabled={dish.Qty <= 1}
                          sx={{
                            backgroundColor: "#FFF0E2",
                            color: "#E85D04",
                            borderRadius: "10px",

                            "&:hover": {
                              backgroundColor: "#FFE0C2",
                            },
                          }}
                        >
                          <RemoveIcon />
                        </IconButton>

                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 800,
                            color: "#59351F",
                            minWidth: 22,
                            textAlign: "center",
                          }}
                        >
                          {dish.Qty}
                        </Typography>

                        <IconButton
                          onClick={() => dispatcher(increQty({ dId }))}
                          sx={{
                            backgroundColor: "#E85D04",
                            color: "#fff",
                            borderRadius: "10px",

                            "&:hover": {
                              backgroundColor: "#D62828",
                            },
                          }}
                        >
                          <AddIcon />
                        </IconButton>
                      </Stack>

                      {/* Remove Item */}
                      <Button
                        onClick={() => dispatcher(removeItem({ dId }))}
                        startIcon={<DeleteOutlineIcon />}
                        sx={{
                          color: "#D62828",
                          fontWeight: 700,
                          textTransform: "none",

                          "&:hover": {
                            backgroundColor: "#FFF0E2",
                          },
                        }}
                      >
                        Remove
                      </Button>
                    </CardActions>

                    <Divider sx={{ borderColor: "#F3E1D1" }} />

                    {/* Subtotal */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        px: 2.5,
                        py: 1.5,
                        backgroundColor: "#FFFAF6",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 600,
                        }}
                      >
                        Subtotal
                      </Typography>

                      <Typography
                        sx={{
                          color: "#59351F",
                          fontWeight: 800,
                        }}
                      >
                        ₹ {dish.price * dish.Qty}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      ) : (
        /* ================= EMPTY CART ================= */

        <Box
          sx={{
            textAlign: "center",
            py: 8,
          }}
        >
          <ShoppingCartIcon
            sx={{
              fontSize: 85,
              color: "#E8CBB3",
              mb: 2,
            }}
          />

          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              color: "#59351F",
              mb: 1,
            }}
          >
            Your Cart is Empty!
          </Typography>

          <Typography
            sx={{
              color: "#8B817A",
              mb: 3,
            }}
          >
            Looks like you haven't added any delicious food yet.
          </Typography>

          <Button
            onClick={() => (window.location.href = "/dishes")}
            variant="contained"
            startIcon={<RestaurantIcon />}
            sx={{
              px: 4,
              py: 1.3,
              borderRadius: "30px",
              fontWeight: 800,
              textTransform: "none",
              background: "linear-gradient(135deg, #E85D04, #D62828)",

              "&:hover": {
                background: "linear-gradient(135deg, #D62828, #A4161A)",
              },
            }}
          >
            Explore Dishes
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default Cart;
