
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
          backgroundColor: "#FFFCF9",
          px: 2,
          pt: 12,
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

  const status = orderData.status?.toLowerCase();

  const statusColor =
    status === "delivered"
      ? "success"
      : status === "cancelled"
      ? "error"
      : "warning";

  const formatAddress = [
    address.street,
    address.city,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFFCF9",
        pt: { xs: 11, md: 12 },
        pb: 6,
        px: { xs: 2, sm: 3, md: 4, lg: 5 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1500,
          mx: "auto",
          width: "100%",
        }}
      >
        {/* Page Header */}
        <Box
          sx={{
            mb: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                color: "#59351F",
                fontWeight: 900,
                fontSize: { xs: "1.7rem", sm: "2rem" },
              }}
            >
              Order Details
            </Typography>

            <Typography
              sx={{
                color: "#8B6B58",
                mt: 0.5,
                fontSize: 14,
              }}
            >
              View your order information and purchased items.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              flexWrap: "wrap",
            }}
          >
            <Typography
              sx={{
                color: "#8B6B58",
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Order ID:
            </Typography>

            <Typography
              sx={{
                color: "#59351F",
                fontWeight: 800,
                fontSize: 13,
                overflowWrap: "anywhere",
              }}
            >
              {orderData._id || "N/A"}
            </Typography>

            <Chip
              label={orderData.status || "Unknown"}
              color={statusColor}
              size="small"
              sx={{
                fontWeight: 800,
                textTransform: "capitalize",
                borderRadius: 2,
              }}
            />
          </Box>
        </Box>

        {/* Main Information Grid */}
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          alignItems="stretch"
        >
          {/* Customer Information */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2.5, md: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 5px 20px rgba(89,53,31,0.06)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Card Heading */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ mb: 2.5 }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    backgroundColor: "#FFF0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Person sx={{ color: "#E85D04", fontSize: 24 }} />
                </Box>

                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    Customer Information
                  </Typography>

                  <Typography
                    sx={{ color: "#8B6B58", fontSize: 12 }}
                  >
                    Delivery details
                  </Typography>
                </Box>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* Customer Name */}
              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 700,
                    letterSpacing: 0.7,
                  }}
                >
                  CUSTOMER NAME
                </Typography>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    mt: 0.6,
                    fontSize: 15,
                    overflowWrap: "anywhere",
                  }}
                >
                  {customer.name || "Not available"}
                </Typography>
              </Box>

              {/* Delivery Address */}
              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ color: "#E85D04", fontSize: 19 }} />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    DELIVERY ADDRESS
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.8,
                    ml: 3.5,
                    lineHeight: 1.7,
                    fontSize: 14,
                    overflowWrap: "anywhere",
                  }}
                >
                  {formatAddress || "Not available"}
                </Typography>
              </Box>

              {/* Phone Number */}
              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Phone sx={{ color: "#E85D04", fontSize: 19 }} />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    MOBILE NUMBER
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 600,
                    mt: 0.8,
                    ml: 3.5,
                    fontSize: 14,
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
                  borderRadius: 2.5,
                  backgroundColor: "#FFF8F0",
                  border: "1px solid #F3E1D1",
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
              <Box
                sx={{
                  mt: "auto",
                  p: 2,
                  borderRadius: 2.5,
                  backgroundColor: "#FFF0E2",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 700,
                    letterSpacing: 0.6,
                  }}
                >
                  TOTAL ORDER AMOUNT
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    color: "#E85D04",
                    fontWeight: 900,
                    mt: 0.5,
                    fontSize: { xs: 28, md: 32 },
                  }}
                >
                  ₹{orderData.totalPrice ?? 0}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Ordered Items */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2, sm: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 5px 20px rgba(89,53,31,0.06)",
              }}
            >
              {/* Card Heading */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ mb: 2.5 }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    backgroundColor: "#FFF0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShoppingBag
                    sx={{ color: "#E85D04", fontSize: 24 }}
                  />
                </Box>

                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    Ordered Items
                  </Typography>

                  <Typography
                    sx={{ color: "#8B6B58", fontSize: 12 }}
                  >
                    Items included in this order
                  </Typography>
                </Box>

                <Chip
                  label={`${orderItems.length} Items`}
                  size="small"
                  sx={{
                    backgroundColor: "#FFF0E2",
                    color: "#E85D04",
                    fontWeight: 800,
                  }}
                />
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* Food Items */}
              <Stack spacing={2}>
                {orderItems.map((dish, index) => {
                  const price = dish.food?.price ?? 0;
                  const quantity = dish.quantity ?? 0;
                  const subtotal = price * quantity;

                  return (
                    <Card
                      key={dish._id || dish.food?._id || index}
                      elevation={0}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        minHeight: 125,
                        p: { xs: 1, sm: 1.5 },
                        borderRadius: 2.5,
                        backgroundColor: "#fff",
                        border: "1px solid #F1E4D9",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          borderColor: "#E85D04",
                          boxShadow: "0 5px 15px rgba(89,53,31,0.08)",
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
                          width: { xs: 78, sm: 105 },
                          height: { xs: 78, sm: 105 },
                          borderRadius: 2,
                          objectFit: "cover",
                          flexShrink: 0,
                        }}
                      />

                      <CardContent
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          p: "0 12px !important",
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          sx={{
                            color: "#59351F",
                            fontWeight: 800,
                            fontSize: { xs: 14, sm: 16 },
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
                            fontSize: 13,
                          }}
                        >
                          Quantity: {quantity}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: "#E85D04",
                            fontWeight: 800,
                            mt: 0.8,
                            fontSize: 13,
                          }}
                        >
                          ₹{price} each
                        </Typography>
                      </CardContent>

                      {/* Subtotal */}
                      <Box
                        sx={{
                          ml: 1,
                          px: { xs: 0.5, sm: 1.5 },
                          textAlign: "right",
                          flexShrink: 0,
                          borderLeft: { xs: "none", sm: "1px solid #F3E1D1" },
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          minWidth: { sm: 105 },
                        }}
                      >
                        <Typography
                          variant="caption"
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
                            fontWeight: 900,
                            fontSize: { xs: 13, sm: 17 },
                            mt: 0.5,
                          }}
                        >
                          ₹{subtotal}
                        </Typography>
                      </Box>
                    </Card>
                  );
                })}

                {orderItems.length === 0 && (
                  <Box sx={{ textAlign: "center", py: 8 }}>
                    <Restaurant
                      sx={{ fontSize: 60, color: "#E8CBB3", mb: 1 }}
                    />

                    <Typography
                      sx={{
                        color: "#59351F",
                        fontWeight: 700,
                      }}
                    >
                      No items found in this order.
                    </Typography>
                  </Box>
                )}
              </Stack>

              {/* Items Total */}
              {orderItems.length > 0 && (
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderRadius: 2.5,
                    backgroundColor: "#FFF8F0",
                    border: "1px solid #F3E1D1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                    }}
                  >
                    Order Total
                  </Typography>

                  <Typography
                    sx={{
                      color: "#E85D04",
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    ₹{orderData.totalPrice ?? 0}
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: { xs: 2, sm: 2.5 },
            borderRadius: 3,
            border: "1px solid #F3E1D1",
            backgroundColor: "#fff",
            boxShadow: "0 5px 20px rgba(89,53,31,0.04)",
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
                style={{
                  textDecoration: "none",
                  width: "100%",
                }}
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
                disabled={["cancelled", "delivered"].includes(status)}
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
