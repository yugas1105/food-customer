
import React from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Paper,
  Stack,
  Divider,
  Chip,
} from "@mui/material";

import {
  Person,
  LocationOn,
  Phone,
  ReceiptLong,
  Cancel,
  ShoppingBag,
  ArrowBack,
  Restaurant,
  Receipt,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import { useAlert } from "../custom/CustomAlert";
import { PDFDownloadLink } from "@react-pdf/renderer";
import BillPDF from "../template/BillPDF";
import API from "../API";
import getImageUrl from "../utils/getImageUrl";

const OrderDetails = () => {
  const location = useLocation();
  const orderData = location.state;

  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const deleteOrderReq = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      await API.delete("/api/deleteorder", {
        data: { orderId },
      });

      showAlert("Order Cancelled Successfully", "success");
      navigate("/order");
    } catch (error) {
      console.error("Error cancelling order:", error);

      showAlert(
        error.response?.data?.message || "Unable to cancel order",
        "error"
      );
    }
  };

  if (!orderData) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFF8F0",
          px: 2,
          pt: 10,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 4,
            border: "1px solid #F3E1D1",
            maxWidth: 450,
            width: "100%",
          }}
        >
          <Receipt sx={{ fontSize: 65, color: "#E85D04", mb: 2 }} />

          <Typography
            variant="h5"
            sx={{ color: "#59351F", fontWeight: 800, mb: 2 }}
          >
            Order Details Not Found
          </Typography>

          <Typography sx={{ color: "#8B6B58", mb: 3 }}>
            Please go back to your orders and select an order.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/order")}
            sx={{
              px: 4,
              py: 1.2,
              borderRadius: 3,
              background: "linear-gradient(135deg, #E85D04, #D62828)",
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Go to My Orders
          </Button>
        </Paper>
      </Box>
    );
  }

  const customer = orderData.customer || {};
  const address = customer.address || {};

  const orderItems = orderData.items || [];

  const statusColor =
    orderData.status?.toLowerCase() === "delivered"
      ? "success"
      : orderData.status?.toLowerCase() === "cancelled"
      ? "error"
      : "warning";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        pt: { xs: 11, md: 13 },
        pb: 6,
        px: { xs: 2, sm: 3, md: 5 },
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>

        {/* Page Heading */}
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Box
            sx={{
              display: "inline-flex",
              justifyContent: "center",
              alignItems: "center",
              width: 65,
              height: 65,
              borderRadius: "50%",
              backgroundColor: "#FFE9D5",
              mb: 2,
            }}
          >
            <ReceiptLong sx={{ fontSize: 35, color: "#E85D04" }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              color: "#59351F",
              mb: 1,
            }}
          >
            Order Details
          </Typography>

          <Typography sx={{ color: "#8B6B58", fontSize: 15 }}>
            View your order information and purchased food items.
          </Typography>
        </Box>

        {/* Order Information Cards */}
        <Grid container spacing={3} alignItems="stretch">

          {/* Customer Information */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 5px 20px rgba(89,53,31,0.07)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ mb: 2.5 }}
              >
                <Person sx={{ color: "#E85D04", fontSize: 28 }} />

                <Typography
                  variant="h6"
                  sx={{ color: "#59351F", fontWeight: 800 }}
                >
                  Customer Information
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 3 }} />

              {/* Customer Name */}
              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 700,
                    letterSpacing: 0.6,
                  }}
                >
                  CUSTOMER NAME
                </Typography>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    mt: 0.5,
                    overflowWrap: "anywhere",
                  }}
                >
                  {customer.name || "Not available"}
                </Typography>
              </Box>

              {/* Address */}
              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ color: "#E85D04", fontSize: 20 }} />

                  <Typography
                    variant="caption"
                    sx={{ color: "#8B6B58", fontWeight: 700 }}
                  >
                    DELIVERY ADDRESS
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.8,
                    lineHeight: 1.7,
                    overflowWrap: "anywhere",
                  }}
                >
                  {[
                    address.street,
                    address.city,
                    address.postalCode,
                  ]
                    .filter(Boolean)
                    .join(", ") || "Not available"}
                </Typography>
              </Box>

              {/* Mobile */}
              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Phone sx={{ color: "#E85D04", fontSize: 20 }} />

                  <Typography
                    variant="caption"
                    sx={{ color: "#8B6B58", fontWeight: 700 }}
                  >
                    MOBILE NUMBER
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.8,
                  }}
                >
                  {customer.Phone || "Not available"}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* Order Status */}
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
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 700,
                    letterSpacing: 0.5,
                  }}
                >
                  ORDER STATUS
                </Typography>

                <Box sx={{ mt: 1 }}>
                  <Chip
                    label={orderData.status || "Unknown"}
                    color={statusColor}
                    sx={{
                      fontWeight: 800,
                      textTransform: "capitalize",
                      borderRadius: 2,
                    }}
                  />
                </Box>
              </Box>

              {/* Total Amount */}
              <Box sx={{ mt: "auto" }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 700,
                    letterSpacing: 0.5,
                  }}
                >
                  TOTAL AMOUNT
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    color: "#E85D04",
                    fontWeight: 900,
                    mt: 0.5,
                  }}
                >
                  ₹{orderData.totalPrice}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Ordered Items */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2, sm: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 5px 20px rgba(89,53,31,0.07)",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ mb: 2.5 }}
              >
                <ShoppingBag sx={{ color: "#E85D04", fontSize: 28 }} />

                <Typography
                  variant="h6"
                  sx={{ color: "#59351F", fontWeight: 800 }}
                >
                  Ordered Items
                </Typography>

                <Chip
                  label={`${orderItems.length} Items`}
                  size="small"
                  sx={{
                    ml: "auto !important",
                    backgroundColor: "#FFF0E2",
                    color: "#E85D04",
                    fontWeight: 800,
                  }}
                />
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Stack spacing={2}>
                {orderItems.map((dish, index) => (
                  <Card
                    key={dish._id || dish.food?._id || index}
                    elevation={0}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      minHeight: 120,
                      p: 1.5,
                      borderRadius: 2.5,
                      backgroundColor: "#FFF8F0",
                      border: "1px solid #F3E1D1",
                      transition: "0.3s",

                      "&:hover": {
                        borderColor: "#E85D04",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={
                        dish.food?.image
                          ? getImageUrl(dish.food.image)
                          : "/food-png-6.png"
                      }
                      alt={dish.food?.foodname || "Food item"}
                      sx={{
                        width: { xs: 80, sm: 100 },
                        height: { xs: 80, sm: 100 },
                        borderRadius: 2,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />

                    <CardContent
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        p: "0 0 0 16px !important",
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: "#59351F",
                          fontWeight: 800,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {dish.food?.foodname || "Food Item"}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ color: "#8B6B58", mt: 0.5 }}
                      >
                        Quantity: {dish.quantity}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "#E85D04",
                          fontWeight: 800,
                          mt: 0.8,
                        }}
                      >
                        ₹{dish.food?.price ?? 0} each
                      </Typography>
                    </CardContent>

                    <Box
                      sx={{
                        ml: 1,
                        textAlign: "right",
                        flexShrink: 0,
                        display: { xs: "none", sm: "block" },
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "#8B6B58" }}
                      >
                        Subtotal
                      </Typography>

                      <Typography
                        sx={{
                          color: "#59351F",
                          fontWeight: 900,
                        }}
                      >
                        ₹{(dish.food?.price ?? 0) * (dish.quantity ?? 0)}
                      </Typography>
                    </Box>
                  </Card>
                ))}

                {orderItems.length === 0 && (
                  <Box sx={{ textAlign: "center", py: 6 }}>
                    <Restaurant
                      sx={{ fontSize: 55, color: "#E8CBB3", mb: 1 }}
                    />

                    <Typography color="text.secondary">
                      No items found in this order.
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Paper
          elevation={0}
          sx={{
            mt: 4,
            p: { xs: 2, sm: 2.5 },
            borderRadius: 3,
            border: "1px solid #F3E1D1",
            backgroundColor: "#fff",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "stretch", sm: "center" }}
            justifyContent="space-between"
            spacing={2}
          >
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate("/order")}
              sx={{
                color: "#8B6B58",
                fontWeight: 700,
                textTransform: "none",
                alignSelf: { xs: "flex-start", sm: "center" },

                "&:hover": {
                  backgroundColor: "#FFF0E2",
                },
              }}
            >
              Back to Orders
            </Button>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              <PDFDownloadLink
                document={<BillPDF order={orderData} />}
                fileName={`Invoice_${customer.name || "FoodKart"}.pdf`}
                style={{ textDecoration: "none", width: "100%" }}
              >
                {({ loading }) => (
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ReceiptLong />}
                    disabled={loading}
                    sx={{
                      minWidth: 190,
                      py: 1.3,
                      borderRadius: 2,
                      fontWeight: 800,
                      textTransform: "none",
                      background:
                        "linear-gradient(135deg, #E85D04, #D62828)",
                      boxShadow: "0 5px 14px rgba(232,93,4,0.2)",

                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #D62828, #A4161A)",
                      },
                    }}
                  >
                    {loading ? "Generating..." : "Download Invoice"}
                  </Button>
                )}
              </PDFDownloadLink>

              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<Cancel />}
                onClick={() => deleteOrderReq(orderData._id)}
                disabled={
                  ["cancelled", "delivered"].includes(
                    orderData.status?.toLowerCase()
                  )
                }
                sx={{
                  minWidth: 165,
                  py: 1.3,
                  borderRadius: 2,
                  fontWeight: 800,
                  textTransform: "none",
                  borderColor: "#D62828",
                  color: "#D62828",

                  "&:hover": {
                    backgroundColor: "#FFF0E2",
                    borderColor: "#A4161A",
                  },
                }}
              >
                Cancel Order
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
};

export default OrderDetails;
