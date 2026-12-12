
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
  ShoppingBag,
  ArrowBack,
  Print,
  Delete,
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

  // Delete Order
  const deleteOrderReq = async (orderId) => {
    if (!orderId) {
      showAlert("Order ID not found", "error");
      return;
    }

    const confirmCancel = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmCancel) return;

    try {
      await API.delete("/api/deleteorder", {
        data: { orderId },
      });

      showAlert("Order Deleted Successfully", "success");

      navigate("/order");
    } catch (error) {
      console.error("Error deleting order:", error);

      showAlert(
        error.response?.data?.message || "Unable to delete order",
        "error"
      );
    }
  };

  // Print Invoice
  const handlePrintInvoice = () => {
    window.print();
  };

  // Order Not Found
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
            sx={{
              color: "#59351F",
              fontWeight: 700,
              mb: 2,
            }}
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
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          width: "100%",
        }}
      >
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
            sx={{
              color: "#8B6B58",
              mt: 1,
            }}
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
                height: "100%",
                boxSizing: "border-box",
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
                  sx={{
                    color: "#59351F",
                    fontWeight: 800,
                  }}
                >
                  Customer Information
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* Customer Name */}
              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 600,
                  }}
                >
                  CUSTOMER NAME
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    overflowWrap: "anywhere",
                  }}
                >
                  {customer.name || "Not available"}
                </Typography>
              </Box>

              {/* Delivery Address */}
              <Box sx={{ mb: 2.5 }}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                >
                  <LocationOn
                    sx={{
                      color: "#E85D04",
                      fontSize: 20,
                    }}
                  />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                    }}
                  >
                    DELIVERY ADDRESS
                  </Typography>
                </Stack>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.5,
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

              {/* Mobile Number */}
              <Box sx={{ mb: 2.5 }}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                >
                  <Phone
                    sx={{
                      color: "#E85D04",
                      fontSize: 20,
                    }}
                  />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                    }}
                  >
                    MOBILE NUMBER
                  </Typography>
                </Stack>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.5,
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
                  mb: 2,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 600,
                  }}
                >
                  ORDER STATUS
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "#E85D04",
                    fontWeight: 800,
                    mt: 0.5,
                    textTransform: "capitalize",
                  }}
                >
                  {orderData.status || "Unknown"}
                </Typography>
              </Box>

              {/* Total Amount */}
              <Typography
                variant="caption"
                sx={{
                  color: "#8B6B58",
                  fontWeight: 600,
                }}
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
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2.5}
              >
                <ShoppingBag
                  sx={{
                    color: "#E85D04",
                    fontSize: 27,
                  }}
                />

                <Typography
                  variant="h6"
                  sx={{
                    color: "#59351F",
                    fontWeight: 800,
                  }}
                >
                  Ordered Items
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Stack spacing={2}>
                {orderData.items?.map((dish, index) => (
                  <Card
                    key={
                      dish._id ||
                      dish.food?._id ||
                      index
                    }
                    elevation={0}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 1.5,
                      borderRadius: 2.5,
                      backgroundColor: "#FFF8F0",
                      border: "1px solid #F3E1D1",
                      minWidth: 0,
                    }}
                  >
                    {/* Food Image */}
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
                        minWidth: { xs: 75, sm: 90 },
                        borderRadius: 2,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />

                    {/* Food Details */}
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
                        sx={{
                          color: "#8B6B58",
                          mt: 0.5,
                        }}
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

                {(!orderData.items ||
                  orderData.items.length === 0) && (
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
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            gap: 2,
          }}
        >
          {/* Back Button */}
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
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={2}
            sx={{
              width: {
                xs: "100%",
                sm: "auto",
              },
            }}
          >
            {/* Download Invoice PDF */}
            <PDFDownloadLink
              document={<BillPDF order={orderData} />}
              fileName={`FoodKart-Invoice-${orderData._id || "order"}.pdf`}
              style={{
                textDecoration: "none",
                width: "100%",
              }}
            >
              {({ loading }) => (
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Print />}
                  disabled={loading}
                  sx={{
                    borderColor: "#E85D04",
                    color: "#E85D04",
                    borderRadius: 2,
                    px: 3,
                    py: 1.2,
                    fontWeight: 700,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      borderColor: "#D62828",
                      backgroundColor: "#FFF0E2",
                    },
                  }}
                >
                  {loading
                    ? "Generating PDF..."
                    : "Download Invoice"}
                </Button>
              )}
            </PDFDownloadLink>

            {/* Delete Order */}
            <Button
              fullWidth
              variant="contained"
              startIcon={<Delete />}
              onClick={() => deleteOrderReq(orderData._id)}
              sx={{
                backgroundColor: "#D62828",
                borderRadius: 2,
                px: 3,
                py: 1.2,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": {
                  backgroundColor: "#B71C1C",
                },
              }}
            >
              Delete Order
            </Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default OrderDetails;
