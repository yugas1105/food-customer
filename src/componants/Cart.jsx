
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
  clearCart,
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
  const { cartItem, cartTotal } = useSelector(
    (state) => state.cart
  );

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
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!res) {
      showAlert(
        "Razorpay SDK failed to load. Check your internet connection.",
        "error"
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

          // Backend signature verification is required here
          showAlert(
            "Payment completed. Verifying payment...",
            "success"
          );

          // Do not clear cart until backend verifies payment.
          // Add your payment verification API here.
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

        showAlert(
          "Payment Failed. Please try again.",
          "error"
        );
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
        backgroundColor: "#fff",
        pt: 13,
        pb: 6,
        px: { xs: 2, md: 5 },
      }}
    >
      {cartItem.length > 0 ? (
        <>
          {/* Page Heading - Only when cart has items */}
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <ShoppingCartIcon
              sx={{
                fontSize: 45,
                color: "#E85D04",
                mb: 1,
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#59351F",
                mb: 1,
              }}
            >
              My Shopping Cart
            </Typography>

            <Typography
              sx={{
                color: "#8B6B58",
                fontSize: "15px",
              }}
            >
              Your favorite food is just one step away!
            </Typography>
          </Box>

          {/* Cart Items and Order Summary */}
          <Grid container spacing={4}>
            {/* Cart Items */}
            <Grid item xs={12} md={8}>
              <Grid container spacing={3}>
                {cartItem.map((dish) => {
                  const dId = dish._id;

                  return (
                    <Grid
                      item
                      key={dish._id}
                      xs={12}
                      sm={6}
                      md={6}
                    >
                      <Card
                        sx={{
                          height: "100%",
                          minHeight: 350,
                          borderRadius: "18px",
                          overflow: "hidden",
                          backgroundColor: "#fff",
                          border: "1px solid #F3E1D1",
                          boxShadow:
                            "0 4px 15px rgba(89,53,31,0.08)",
                          transition: "all 0.3s ease",

                          "&:hover": {
                            transform: "translateY(-5px)",
                            boxShadow:
                              "0 10px 25px rgba(89,53,31,0.15)",
                          },
                        }}
                      >
                        {/* Food Image */}
                        <CardMedia
                          component="img"
                          image={getImageUrl(dish.image)}
                          alt={dish.foodname}
                          sx={{
                            height: 170,
                            objectFit: "cover",
                          }}
                        />

                        {/* Food Details */}
                        <CardContent sx={{ px: 2.5 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              color: "#59351F",
                              mb: 0.5,
                            }}
                          >
                            {dish.foodname}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: "#8B817A",
                              fontSize: "13px",
                              mb: 1,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {dish.description}
                          </Typography>

                          <Typography
                            sx={{
                              color: "#D62828",
                              fontWeight: 900,
                              fontSize: "18px",
                            }}
                          >
                            ₹ {dish.price}
                          </Typography>

                          <Typography
                            variant="caption"
                            sx={{
                              color: "#8B817A",
                              textTransform: "capitalize",
                            }}
                          >
                            {dish.category}
                          </Typography>
                        </CardContent>

                        {/* Quantity Controls */}
                        <CardActions
                          sx={{
                            px: 2,
                            pb: 2,
                            pt: 0,
                            justifyContent: "space-between",
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <IconButton
                              onClick={() =>
                                dispatcher(decreQty({ dId }))
                              }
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
                              onClick={() =>
                                dispatcher(increQty({ dId }))
                              }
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
                            onClick={() =>
                              dispatcher(removeItem({ dId }))
                            }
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
                            px: 2.5,
                            py: 1.5,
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
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: "20px",
                  backgroundColor: "#fff",
                  border: "1px solid #F3E1D1",
                  boxShadow:
                    "0 5px 20px rgba(89,53,31,0.08)",
                  position: { md: "sticky" },
                  top: { md: 100 },
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 900,
                    color: "#59351F",
                    mb: 2,
                  }}
                >
                  Order Summary
                </Typography>

                <Divider sx={{ mb: 3 }} />

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  sx={{ mb: 2 }}
                >
                  <Typography sx={{ color: "#8B6B58" }}>
                    Total Items
                  </Typography>

                  <Typography
                    sx={{
                      color: "#59351F",
                      fontWeight: 700,
                    }}
                  >
                    {cartItem.reduce(
                      (total, item) => total + item.Qty,
                      0
                    )}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  sx={{ mb: 2 }}
                >
                  <Typography sx={{ color: "#8B6B58" }}>
                    Subtotal
                  </Typography>

                  <Typography
                    sx={{
                      color: "#59351F",
                      fontWeight: 700,
                    }}
                  >
                    ₹ {cartTotal}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  sx={{ mb: 3 }}
                >
                  <Typography sx={{ color: "#8B6B58" }}>
                    Delivery Charges
                  </Typography>

                  <Typography
                    sx={{
                      color: "#E85D04",
                      fontWeight: 700,
                    }}
                  >
                    Free
                  </Typography>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                {/* Grand Total */}
                <Box
                  sx={{
                    backgroundColor: "#FFF0E2",
                    borderRadius: "14px",
                    p: 2,
                    mb: 3,
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#59351F",
                      }}
                    >
                      Grand Total
                    </Typography>

                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 900,
                        color: "#D62828",
                      }}
                    >
                      ₹ {cartTotal}
                    </Typography>
                  </Stack>
                </Box>

                {/* Payment Button */}
                <Button
                  fullWidth
                  variant="contained"
                  onClick={placeOrder}
                  disabled={loading || cartItem.length === 0}
                  startIcon={
                    loading ? (
                      <CircularProgress
                        size={18}
                        color="inherit"
                      />
                    ) : (
                      <PaymentIcon />
                    )
                  }
                  sx={{
                    py: 1.5,
                    borderRadius: "30px",
                    fontSize: "15px",
                    fontWeight: 800,
                    textTransform: "none",
                    background:
                      "linear-gradient(135deg, #E85D04, #D62828)",
                    boxShadow:
                      "0 5px 15px rgba(232,93,4,0.25)",

                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #D62828, #A4161A)",
                      transform: "translateY(-2px)",
                      boxShadow:
                        "0 8px 20px rgba(214,40,40,0.3)",
                    },

                    "&:disabled": {
                      background: "#D6C6BA",
                      color: "#fff",
                    },
                  }}
                >
                  {loading ? "Processing..." : "Place Order"}
                </Button>

                <Stack
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  spacing={1}
                  sx={{ mt: 2 }}
                >
                  <PaymentIcon
                    sx={{
                      fontSize: 17,
                      color: "#8B6B58",
                    }}
                  />

                  <Typography
                    variant="caption"
                    sx={{ color: "#8B6B58" }}
                  >
                    Secure payment powered by Razorpay
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </>
      ) : (
        /* Empty Cart */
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
              background:
                "linear-gradient(135deg, #E85D04, #D62828)",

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
