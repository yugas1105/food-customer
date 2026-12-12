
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

    try {
      const res = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js"
      );

      if (!res) {
        showAlert(
          "Razorpay SDK failed to load. Check your internet connection.",
          "error"
        );
        return false;
      }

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

          showAlert(
            "Payment completed. Verifying payment...",
            "success"
          );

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
        backgroundColor: "#FFF8F0",
        pt: { xs: 10, sm: 11, md: 13 },
        pb: { xs: 4, md: 6 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 7 },
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {cartItem.length > 0 ? (
        <Box sx={{ width: "100%", maxWidth: 1500, mx: "auto" }}>

          {/* ORDER SUMMARY */}

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.5, md: 3 },
              mb: { xs: 3, md: 4 },
              borderRadius: { xs: 2.5, md: 3 },
              backgroundColor: "#fff",
              border: "1px solid #F3E1D1",
              boxShadow: "0 4px 15px rgba(89,53,31,0.06)",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                color: "#59351F",
                fontSize: { xs: 17, sm: 19, md: 21 },
                mb: 1.5,
              }}
            >
              Order Summary
            </Typography>

            <Divider sx={{ mb: 2, borderColor: "#F0E2D8" }} />

            <Grid container spacing={{ xs: 2, sm: 2.5 }}>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Total Items
                </Typography>

                <Typography
                  fontWeight={800}
                  fontSize={{ xs: 15, sm: 17 }}
                  color="#59351F"
                >
                  {cartItem.reduce(
                    (total, item) => total + item.Qty,
                    0
                  )}
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Subtotal
                </Typography>

                <Typography
                  fontWeight={800}
                  fontSize={{ xs: 15, sm: 17 }}
                  color="#59351F"
                >
                  ₹ {cartTotal}
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Delivery Charges
                </Typography>

                <Typography
                  fontWeight={800}
                  fontSize={{ xs: 15, sm: 17 }}
                  color="#16834A"
                >
                  Free
                </Typography>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="#8B6B58">
                  Grand Total
                </Typography>

                <Typography
                  fontWeight={900}
                  fontSize={{ xs: 17, sm: 19 }}
                  color="#D62828"
                >
                  ₹ {cartTotal}
                </Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 2, borderColor: "#F0E2D8" }} />

            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              spacing={2}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
              >
                <PaymentIcon
                  sx={{ fontSize: 19, color: "#8B6B58" }}
                />

                <Typography
                  sx={{
                    color: "#8B6B58",
                    fontSize: { xs: 12, sm: 13 },
                  }}
                >
                  Secure payment by Razorpay
                </Typography>
              </Stack>

              <Button
                variant="contained"
                onClick={placeOrder}
                disabled={loading || cartItem.length === 0}
                fullWidth={false}
                startIcon={
                  loading ? (
                    <CircularProgress size={17} color="inherit" />
                  ) : (
                    <PaymentIcon />
                  )
                }
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  minWidth: { sm: 175 },
                  px: 3,
                  py: 1.2,
                  borderRadius: 2,
                  fontSize: { xs: 13, sm: 14 },
                  fontWeight: 800,
                  textTransform: "none",
                  background:
                    "linear-gradient(135deg, #E85D04, #D62828)",
                  boxShadow: "0 4px 12px rgba(232,93,4,0.2)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #D62828, #A4161A)",
                    boxShadow: "0 5px 15px rgba(214,40,40,0.2)",
                  },
                  "&:disabled": {
                    background: "#D6C6BA",
                    color: "#fff",
                  },
                }}
              >
                {loading ? "Processing..." : "Place Order"}
              </Button>
            </Stack>
          </Paper>

          {/* CART ITEMS HEADING */}

          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              color: "#59351F",
              mb: { xs: 2, md: 3 },
              fontSize: { xs: 20, sm: 23, md: 26 },
            }}
          >
            Your Cart Items
          </Typography>

          {/* CART GRID */}

          <Grid
            container
            spacing={{ xs: 2, sm: 2.5, md: 3 }}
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
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: { xs: 2.5, md: 3 },
                      overflow: "hidden",
                      backgroundColor: "#fff",
                      border: "1px solid #F3E1D1",
                      boxShadow: "0 4px 15px rgba(89,53,31,0.07)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: {
                          xs: "none",
                          md: "translateY(-6px)",
                        },
                        boxShadow:
                          "0 12px 25px rgba(89,53,31,0.14)",
                      },
                    }}
                  >
                    {/* FOOD IMAGE */}

                    <Box
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={getImageUrl(dish.image)}
                        alt={dish.foodname}
                        sx={{
                          width: "100%",
                          height: {
                            xs: 190,
                            sm: 180,
                            md: 190,
                            lg: 200,
                          },
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block",
                          transition: "transform 0.4s ease",
                          "&:hover": {
                            transform: {
                              xs: "none",
                              md: "scale(1.05)",
                            },
                          },
                        }}
                      />
                    </Box>

                    {/* CATEGORY */}

                    <Box sx={{ px: 2, pt: 1.5 }}>
                      <Typography
                        component="span"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          color: "#E85D04",
                          backgroundColor: "#FFF1E6",
                          px: 1.3,
                          py: 0.5,
                          borderRadius: 1,
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: "0.5px",
                          textTransform: "uppercase",
                        }}
                      >
                        {dish.category?.replace("-", " ")}
                      </Typography>
                    </Box>

                    {/* FOOD DETAILS */}

                    <CardContent
                      sx={{
                        flexGrow: 1,
                        p: 2,
                        pb: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "#59351F",
                          mb: 0.8,
                          fontSize: { xs: 17, sm: 18 },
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
                          fontSize: 13,
                          lineHeight: 1.6,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          minHeight: 42,
                        }}
                      >
                        {dish.description}
                      </Typography>

                      <Typography
                        variant="h6"
                        sx={{
                          color: "#D62828",
                          fontWeight: 900,
                          mt: 1,
                          fontSize: 19,
                        }}
                      >
                        ₹ {dish.price}
                      </Typography>
                    </CardContent>

                    {/* QUANTITY CONTROLS */}

                    <CardActions
                      sx={{
                        px: 2,
                        pb: 1.5,
                        pt: 0,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={{ xs: 0.8, sm: 1 }}
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatcher(decreQty({ dId }))
                          }
                          disabled={dish.Qty <= 1}
                          sx={{
                            width: 34,
                            height: 34,
                            backgroundColor: "#FFF0E2",
                            color: "#E85D04",
                            borderRadius: 1.5,
                            "&:hover": {
                              backgroundColor: "#FFE0C2",
                            },
                          }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>

                        <Typography
                          sx={{
                            fontWeight: 900,
                            color: "#59351F",
                            minWidth: 25,
                            textAlign: "center",
                            fontSize: 17,
                          }}
                        >
                          {dish.Qty}
                        </Typography>

                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatcher(increQty({ dId }))
                          }
                          sx={{
                            width: 34,
                            height: 34,
                            backgroundColor: "#E85D04",
                            color: "#fff",
                            borderRadius: 1.5,
                            "&:hover": {
                              backgroundColor: "#D62828",
                            },
                          }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Stack>

                      <Button
                        size="small"
                        onClick={() =>
                          dispatcher(removeItem({ dId }))
                        }
                        startIcon={
                          <DeleteOutlineIcon fontSize="small" />
                        }
                        sx={{
                          color: "#D62828",
                          fontWeight: 800,
                          fontSize: 12,
                          textTransform: "none",
                          px: 1,
                          "&:hover": {
                            backgroundColor: "#FFF0E2",
                          },
                        }}
                      >
                        Remove
                      </Button>
                    </CardActions>

                    <Divider sx={{ borderColor: "#F3E1D1" }} />

                    {/* SUBTOTAL */}

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        px: 2,
                        py: 1.5,
                        backgroundColor: "#FFFAF6",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                      >
                        Subtotal
                      </Typography>

                      <Typography
                        sx={{
                          color: "#59351F",
                          fontWeight: 900,
                          fontSize: 15,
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

        /* EMPTY CART */

        <Box
          sx={{
            minHeight: {
              xs: "65vh",
              md: "70vh",
            },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 2,
          }}
        >
          <Box
            sx={{
              width: { xs: 110, sm: 130 },
              height: { xs: 110, sm: 130 },
              borderRadius: "50%",
              backgroundColor: "#FFF0E2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2.5,
            }}
          >
            <ShoppingCartIcon
              sx={{
                fontSize: { xs: 55, sm: 65 },
                color: "#E8CBB3",
              }}
            />
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              color: "#59351F",
              mb: 1,
              fontSize: { xs: 21, sm: 25 },
            }}
          >
            Your Cart is Empty!
          </Typography>

          <Typography
            sx={{
              color: "#8B817A",
              mb: 3,
              fontSize: { xs: 13, sm: 15 },
              maxWidth: 350,
            }}
          >
            Looks like you haven't added any delicious food yet.
            Explore our menu and find something tasty!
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
              fontSize: 14,
              background:
                "linear-gradient(135deg, #E85D04, #D62828)",
              boxShadow: "0 4px 12px rgba(232,93,4,0.2)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #D62828, #A4161A)",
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
