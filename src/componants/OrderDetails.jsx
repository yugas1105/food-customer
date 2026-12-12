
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
  ShoppingBag,
  ArrowBack,
  Print,
  Delete,
  ReceiptLong,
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
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFF8F0",
          px: 2,
          pt: { xs: 9, md: 10 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            textAlign: "center",
            borderRadius: 3,
            border: "1px solid #F3E1D1",
            backgroundColor: "#fff",
            boxShadow: "0 6px 20px rgba(89,53,31,0.06)",
            maxWidth: 420,
            width: "100%",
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
              color: "#59351F",
              fontWeight: 900,
              mb: 2,
              fontSize: { xs: 20, sm: 23 },
            }}
          >
            Order Details Not Found
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/order")}
            sx={{
              background: "linear-gradient(135deg, #E85D04, #D62828)",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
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
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        pt: { xs: 10, sm: 11, md: 13 },
        pb: { xs: 4, md: 6 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 7 },
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          maxWidth: 1300,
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
              fontSize: { xs: 22, sm: 26, md: 30 },
            }}
          >
            Order Details
          </Typography>

          <Typography
            sx={{
              color: "#8B6B58",
              fontSize: { xs: 12, sm: 14 },
              mt: 0.5,
              overflowWrap: "anywhere",
            }}
          >
            Order ID: {orderData._id}
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 2, sm: 2.5, md: 3 }}
          alignItems="stretch"
        >
          {/* CUSTOMER INFORMATION */}

          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 6px 20px rgba(89,53,31,0.07)",
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 2,
                    backgroundColor: "#FFF0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Person sx={{ color: "#E85D04", fontSize: 23 }} />
                </Box>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 900,
                    fontSize: { xs: 17, sm: 19 },
                  }}
                >
                  Customer Information
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* CUSTOMER NAME */}

              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8B6B58",
                    fontWeight: 800,
                    letterSpacing: 0.5,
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
                    fontSize: 14,
                  }}
                >
                  {customer.name || "Not available"}
                </Typography>
              </Box>

              {/* DELIVERY ADDRESS */}

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ color: "#E85D04", fontSize: 20 }} />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 800,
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
                    mt: 0.7,
                    fontSize: 14,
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

              {/* MOBILE NUMBER */}

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Phone sx={{ color: "#E85D04", fontSize: 19 }} />

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 800,
                      letterSpacing: 0.5,
                    }}
                  >
                    MOBILE NUMBER
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 700,
                    mt: 0.7,
                    fontSize: 14,
                    overflowWrap: "anywhere",
                  }}
                >
                  {customer.Phone || "Not available"}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              {/* ORDER STATUS */}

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
                    fontWeight: 800,
                    letterSpacing: 0.5,
                  }}
                >
                  ORDER STATUS
                </Typography>

                <Typography
                  sx={{
                    color: "#E85D04",
                    fontWeight: 900,
                    fontSize: 17,
                    mt: 0.5,
                    textTransform: "capitalize",
                    overflowWrap: "anywhere",
                  }}
                >
                  {orderData.status || "Unknown"}
                </Typography>
              </Box>

              {/* TOTAL AMOUNT */}

              <Typography
                variant="caption"
                sx={{
                  color: "#8B6B58",
                  fontWeight: 800,
                  letterSpacing: 0.5,
                }}
              >
                TOTAL AMOUNT
              </Typography>

              <Typography
                sx={{
                  color: "#D62828",
                  fontWeight: 900,
                  fontSize: { xs: 24, sm: 27 },
                  mt: 0.5,
                }}
              >
                ₹{orderData.totalPrice}
              </Typography>
            </Paper>
          </Grid>

          {/* ORDERED ITEMS */}

          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow: "0 6px 20px rgba(89,53,31,0.07)",
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 2,
                    backgroundColor: "#FFF0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShoppingBag sx={{ color: "#E85D04", fontSize: 23 }} />
                </Box>

                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 900,
                    fontSize: { xs: 17, sm: 19 },
                  }}
                >
                  Ordered Items
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "#F3E1D1", mb: 2.5 }} />

              <Stack spacing={1.5}>
                {orderData.items?.map((dish, index) => (
                  <Card
                    key={dish._id || dish.food?._id || index}
                    elevation={0}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: { xs: 1, sm: 1.5 },
                      py: 1.2,
                      borderRadius: 2,
                      backgroundColor: "#FFF8F0",
                      border: "1px solid #F3E1D1",
                      minWidth: 0,
                      width: "100%",
                      boxSizing: "border-box",
                      gap: { xs: 1, sm: 1.5 },
                    }}
                  >
                    {/* FOOD IMAGE */}

                    <CardMedia
                      component="img"
                      image={
                        dish.food?.image
                          ? getImageUrl(dish.food.image)
                          : "/food-png-6.png"
                      }
                      alt={dish.food?.foodname || "Food item"}
                      sx={{
                        width: { xs: 55, sm: 65 },
                        height: { xs: 55, sm: 65 },
                        borderRadius: 1.5,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />

                    {/* FOOD DETAILS */}

                    <CardContent
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        p: "0 !important",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#59351F",
                          fontWeight: 800,
                          fontSize: { xs: 12, sm: 14 },
                          overflowWrap: "anywhere",
                          lineHeight: 1.4,
                        }}
                      >
                        {dish.food?.foodname || "Food Item"}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#8B6B58",
                          fontSize: 12,
                          mt: 0.5,
                        }}
                      >
                        Quantity: {dish.quantity}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#8B6B58",
                          fontSize: 11,
                          mt: 0.3,
                        }}
                      >
                        Price: ₹{dish.food?.price ?? 0} each
                      </Typography>
                    </CardContent>

                    {/* ITEM SUBTOTAL */}

                    <Typography
                      sx={{
                        color: "#E85D04",
                        fontWeight: 900,
                        fontSize: { xs: 12, sm: 14 },
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                        ml: 0.5,
                      }}
                    >
                      ₹{(dish.food?.price ?? 0) * dish.quantity}
                    </Typography>
                  </Card>
                ))}

                {(!orderData.items || orderData.items.length === 0) && (
                  <Box sx={{ py: 4, textAlign: "center" }}>
                    <ShoppingBag
                      sx={{
                        fontSize: 45,
                        color: "#E8CBB3",
                        mb: 1,
                      }}
                    />

                    <Typography sx={{ color: "#8B6B58" }}>
                      No items found in this order.
                    </Typography>
                  </Box>
                )}
              </Stack>

              {/* ITEMS TOTAL */}

              <Divider sx={{ my: 2.5, borderColor: "#F3E1D1" }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "#FFF0E2",
                }}
              >
                <Typography
                  sx={{
                    color: "#59351F",
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  Grand Total
                </Typography>

                <Typography
                  sx={{
                    color: "#D62828",
                    fontWeight: 900,
                    fontSize: 20,
                  }}
                >
                  ₹{orderData.totalPrice}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* ACTION BUTTONS */}

        <Box
          sx={{
            mt: { xs: 3, md: 4 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          {/* BACK BUTTON */}

          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate("/order")}
            sx={{
              color: "#8B6B58",
              fontWeight: 800,
              textTransform: "none",
              justifyContent: { xs: "center", sm: "flex-start" },
              "&:hover": {
                backgroundColor: "#FFF0E2",
              },
            }}
          >
            Back to Orders
          </Button>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              width: { xs: "100%", sm: "auto" },
            }}
          >
            {/* DOWNLOAD INVOICE */}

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
                  startIcon={<ReceiptLong />}
                  disabled={loading}
                  sx={{
                    borderColor: "#E85D04",
                    color: "#E85D04",
                    borderRadius: 2,
                    px: 3,
                    py: 1.2,
                    fontWeight: 800,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      borderColor: "#D62828",
                      backgroundColor: "#FFF0E2",
                    },
                  }}
                >
                  {loading ? "Generating PDF..." : "Download Invoice"}
                </Button>
              )}
            </PDFDownloadLink>

            {/* DELETE ORDER */}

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
                fontWeight: 800,
                textTransform: "none",
                whiteSpace: "nowrap",
                boxShadow: "none",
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
