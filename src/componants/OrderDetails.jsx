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
} from "@mui/material";

import {
  Person,
  LocationOn,
  Phone,
  ReceiptLong,
  Cancel,
  ShoppingBag,
  ArrowBack,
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
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFF8F0",
          px: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            border: "1px solid #F3E1D1",
          }}
        >
          <Typography
            variant="h5"
            sx={{ color: "#59351F", fontWeight: 700, mb: 2 }}
          >
            Order Details Not Found
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/order")}
            sx={{
              background: "linear-gradient(135deg, #E85D04, #D62828)",
              textTransform: "capitalize",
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

  return (
    <Box
      sx={{
        minHeight: "80vh",
        backgroundColor: "#FFF8F0",
        py: { xs: 4, md: 6 },
        px: { xs: 2, sm: 4, md: 7 },
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 65,
              height: 65,
              mx: "auto",
              mb: 2,
              borderRadius: "50%",
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ReceiptLong sx={{ fontSize: 35 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              color: "#59351F",
              fontWeight: 800,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Order Details
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#8B6B58", mt: 1 }}
          >
            Here's a summary of your FoodKart order.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Customer Information */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 6px 20px rgba(89, 53, 31, 0.07)",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2.5}
              >
                <Person sx={{ color: "#E85D04", fontSize: 27 }} />

                <Typography
                  variant="h6"
                  sx={{ color: "#59351F", fontWeight: 800 }}
                >
                  Customer Information
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "#8B6B58", fontWeight: 600 }}
                >
                  CUSTOMER NAME
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ color: "#59351F", fontWeight: 600 }}
                >
                  {customer.name || "Not available"}
                </Typography>
              </Box>

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ color: "#E85D04", fontSize: 20 }} />

                  <Typography
                    variant="caption"
                    sx={{ color: "#8B6B58", fontWeight: 600 }}
                  >
                    DELIVERY ADDRESS
                  </Typography>
                </Stack>

                <Typography
                  variant="body1"
                  sx={{ color: "#59351F", fontWeight: 600, mt: 0.5 }}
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

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Phone sx={{ color: "#E85D04", fontSize: 20 }} />

                  <Typography
                    variant="caption"
                    sx={{ color: "#8B6B58", fontWeight: 600 }}
                  >
                    MOBILE NUMBER
                  </Typography>
                </Stack>

                <Typography
                  variant="body1"
                  sx={{ color: "#59351F", fontWeight: 600, mt: 0.5 }}
                >
                  {customer.Phone || "Not available"}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "#FFF8F0",
                  mb: 2,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ color: "#8B6B58", fontWeight: 600 }}
                >
                  ORDER STATUS
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "#E85D04",
                    fontWeight: 800,
                    mt: 0.5,
                  }}
                >
                  {orderData.status || "Unknown"}
                </Typography>
              </Box>

              <Typography
                variant="caption"
                sx={{ color: "#8B6B58", fontWeight: 600 }}
              >
                TOTAL AMOUNT
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  color: "#E85D04",
                  fontWeight: 800,
                  mt: 0.5,
                }}
              >
                ₹{orderData.totalPrice}
              </Typography>
            </Paper>
          </Grid>

          {/* Ordered Items */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 6px 20px rgba(89, 53, 31, 0.07)",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2.5}
              >
                <ShoppingBag sx={{ color: "#E85D04", fontSize: 27 }} />

                <Typography
                  variant="h6"
                  sx={{ color: "#59351F", fontWeight: 800 }}
                >
                  Ordered Items
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Stack spacing={2}>
                {orderData.items?.map((dish, index) => (
                  <Card
                    key={dish._id || dish.food?._id || index}
                    elevation={0}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 1.5,
                      borderRadius: 2.5,
                      backgroundColor: "#FFF8F0",
                      border: "1px solid #F3E1D1",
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
                        width: { xs: 75, sm: 90 },
                        height: { xs: 75, sm: 90 },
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
                          fontWeight: 700,
                          mt: 0.5,
                        }}
                      >
                        ₹{dish.food?.price ?? 0} each
                      </Typography>
                    </CardContent>
                  </Card>
                ))}

                {(!orderData.items || orderData.items.length === 0) && (
                  <Typography color="text.secondary">
                    No items found in this order.
                  </Typography>
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate("/order")}
            sx={{
              color: "#8B6B58",
              fontWeight: 700,
              textTransform: "capitalize",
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
          >
            <PDFDownloadLink
              document={<BillPDF order={orderData} />}
              fileName={`Invoice_${customer.name || "FoodKart"}.pdf`}
              style={{ textDecoration: "none" }}
            >
              {({ loading }) => (
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ReceiptLong />}
                  disabled={loading}
                  sx={{
                    minWidth: 175,
                    py: 1.2,
                    borderRadius: 2,
                    fontWeight: 700,
                    textTransform: "capitalize",
                    background:
                      "linear-gradient(135deg, #E85D04, #D62828)",
                    boxShadow: "0 5px 14px rgba(232, 93, 4, 0.2)",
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
              sx={{
                minWidth: 155,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "capitalize",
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
        </Box>
      </Box>
    </Box>
  );
};

export default OrderDetails;