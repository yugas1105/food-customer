import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";

import {
  ArrowBack,
  Person,
  Email,
  Phone,
  LocationOn,
  ShoppingBag,
  Delete,
  Print,
  ReceiptLong,
  Restaurant,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import API from "../API"; // Change this path if your API file is elsewhere

const OrderDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const orderData =
    location.state?.orderData ||
    location.state?.order ||
    location.state;

  // Handle missing order data
  if (!orderData || !orderData._id) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          p: 3,
        }}
      >
        <ShoppingBag sx={{ fontSize: 65, color: "#E85D04", mb: 2 }} />

        <Typography variant="h5" fontWeight={700} color="#59351F">
          Order Details Not Found
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          We couldn't find the requested order information.
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/order")}
          sx={{
            backgroundColor: "#E85D04",
            "&:hover": { backgroundColor: "#D62828" },
            borderRadius: 2,
            textTransform: "none",
          }}
        >
          Back to Orders
        </Button>
      </Box>
    );
  }

  const customer = orderData.customer || {};

  const items = orderData.items || [];

  const status = orderData.status || "Pending";

  const statusColor =
    status.toLowerCase() === "delivered"
      ? "success"
      : status.toLowerCase() === "cancelled"
      ? "error"
      : status.toLowerCase() === "pending"
      ? "warning"
      : "info";

  const getFoodDetails = (item) => {
    // Supports the existing item structure: item.dish.food
    return item?.dish?.food || item?.food || {};
  };

  const getQuantity = (item) => {
    return (
      item?.dish?.quantity ||
      item?.quantity ||
      item?.Qty ||
      1
    );
  };

  const getItemPrice = (item) => {
    const food = getFoodDetails(item);
    return Number(food?.price || 0);
  };

  const calculatedTotal = items.reduce((total, item) => {
    return total + getItemPrice(item) * getQuantity(item);
  }, 0);

  const totalAmount = Number(
    orderData.totalPrice ?? orderData.totalAmount ?? calculatedTotal
  );

  const handleDeleteOrder = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmed) return;

    try {
      await API.delete("/api/deleteorder", {
        data: {
          orderId: orderData._id,
        },
      });

      alert("Order deleted successfully!");
      navigate("/order");
    } catch (error) {
      console.error("Delete order error:", error);
      alert(
        error.response?.data?.message || "Unable to delete order."
      );
    }
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const detailRow = (Icon, label, value) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={2}
      sx={{ py: 1.5 }}
    >
      <Avatar
        sx={{
          width: 40,
          height: 40,
          backgroundColor: "#FFF0E2",
          color: "#E85D04",
        }}
      >
        <Icon fontSize="small" />
      </Avatar>

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          fontWeight={600}
        >
          {label}
        </Typography>

        <Typography
          variant="body2"
          fontWeight={600}
          color="#59351F"
          sx={{ overflowWrap: "anywhere" }}
        >
          {value || "Not Available"}
        </Typography>
      </Box>
    </Stack>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 3, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: 1500, mx: "auto" }}>
        {/* PAGE HEADER */}
        <Box
          sx={{
            mb: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#59351F"
              sx={{
                fontSize: { xs: "1.7rem", sm: "2rem" },
              }}
            >
              Order Details
            </Typography>

            <Typography
              variant="body2"
              color="#8B6B58"
              sx={{ mt: 0.5 }}
            >
              View your order information and purchased items.
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              flexWrap="wrap"
              sx={{ mt: 1.5 }}
            >
              <Typography
                variant="body2"
                color="#8B6B58"
                fontWeight={600}
              >
                Order ID:
              </Typography>

              <Typography
                variant="body2"
                fontWeight={700}
                color="#59351F"
                sx={{ overflowWrap: "anywhere" }}
              >
                {orderData._id}
              </Typography>

              <Chip
                label={status}
                color={statusColor}
                size="small"
                sx={{
                  fontWeight: 700,
                  textTransform: "capitalize",
                }}
              />
            </Stack>
          </Box>

          {/* ICON-ONLY BACK BUTTON */}
          <Button
            onClick={() => navigate("/order")}
            aria-label="Back to orders"
            sx={{
              minWidth: 46,
              width: 46,
              height: 46,
              flexShrink: 0,
              borderRadius: "12px",
              color: "#E85D04",
              backgroundColor: "#FFF0E2",
              border: "1px solid #F3E1D1",
              "&:hover": {
                backgroundColor: "#FFE0C2",
              },
            }}
          >
            <ArrowBack />
          </Button>
        </Box>

        {/* MAIN CONTENT */}
        <Grid container spacing={3} alignItems="stretch">
          {/* CUSTOMER INFORMATION */}
          <Grid item xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                borderRadius: 3,
                border: "1px solid #F1E4D9",
                backgroundColor: "#FFFFFF",
              }}
            >
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 2 }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                    }}
                  >
                    <Person />
                  </Avatar>

                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={800}
                      color="#59351F"
                    >
                      Customer Information
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Customer and delivery details
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ mb: 1 }} />

                {detailRow(
                  Person,
                  "Customer Name",
                  customer.name
                )}

                {detailRow(
                  Email,
                  "Email Address",
                  customer.email
                )}

                {detailRow(
                  Phone,
                  "Phone Number",
                  customer.Phone || customer.phone
                )}

                <Divider sx={{ my: 1 }} />

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mt: 1, mb: 1 }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                    }}
                  >
                    <LocationOn />
                  </Avatar>

                  <Typography
                    variant="subtitle1"
                    fontWeight={800}
                    color="#59351F"
                  >
                    Delivery Address
                  </Typography>
                </Stack>

                <Box sx={{ pl: 1 }}>
                  <Typography
                    variant="body2"
                    color="#59351F"
                    fontWeight={600}
                  >
                    {customer.address?.street || "Street not available"}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="#8B6B58"
                    sx={{ mt: 0.5 }}
                  >
                    {customer.address?.city || ""}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="#8B6B58"
                  >
                    {customer.address?.postalCode || ""}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* ORDERED ITEMS */}
          <Grid item xs={12} md={8}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                borderRadius: 3,
                border: "1px solid #F1E4D9",
                backgroundColor: "#FFFFFF",
              }}
            >
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 2 }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                    }}
                  >
                    <ShoppingBag />
                  </Avatar>

                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={800}
                      color="#59351F"
                    >
                      Ordered Items
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      {items.length} item(s) in this order
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ mb: 2 }} />

                {/* FOOD ITEM CARDS */}
                <Stack spacing={2}>
                  {items.length > 0 ? (
                    items.map((item, index) => {
                      const food = getFoodDetails(item);
                      const quantity = getQuantity(item);
                      const price = getItemPrice(item);
                      const subtotal = price * quantity;

                      return (
                        <Card
                          key={food._id || item._id || index}
                          elevation={0}
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            minHeight: 135,
                            p: { xs: 1, sm: 1.5 },
                            borderRadius: 2.5,
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #F1E4D9",
                            transition: "all 0.25s ease",
                            "&:hover": {
                              borderColor: "#E85D04",
                              boxShadow:
                                "0 5px 15px rgba(89,53,31,0.08)",
                              transform: "translateY(-2px)",
                            },
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: { xs: 65, sm: 90 },
                              height: { xs: 65, sm: 90 },
                              backgroundColor: "#FFF0E2",
                              color: "#E85D04",
                              flexShrink: 0,
                            }}
                          >
                            <Restaurant
                              sx={{ fontSize: { xs: 30, sm: 38 } }}
                            />
                          </Avatar>

                          {/* FOOD DETAILS */}
                          <CardContent
                            sx={{
                              flex: 1,
                              minWidth: 0,
                              p: "0 16px !important",
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              fontWeight={800}
                              color="#59351F"
                              sx={{
                                overflowWrap: "anywhere",
                              }}
                            >
                              {food.name || "Food Item"}
                            </Typography>

                            <Typography
                              variant="body2"
                              color="#8B6B58"
                              sx={{ mt: 0.5 }}
                            >
                              ₹{price.toFixed(2)} × {quantity}
                            </Typography>

                            <Chip
                              label={`Qty: ${quantity}`}
                              size="small"
                              sx={{
                                mt: 1,
                                backgroundColor: "#FFF0E2",
                                color: "#E85D04",
                                fontWeight: 700,
                              }}
                            />
                          </CardContent>

                          {/* SUBTOTAL */}
                          <Box
                            sx={{
                              ml: "auto",
                              px: { xs: 1, sm: 3 },
                              minWidth: { xs: 75, sm: 125 },
                              textAlign: "right",
                              alignSelf: "stretch",
                              borderLeft: "1px solid #F3E1D1",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              fontWeight={600}
                            >
                              Subtotal
                            </Typography>

                            <Typography
                              variant="h6"
                              fontWeight={800}
                              color="#E85D04"
                              sx={{
                                fontSize: {
                                  xs: "0.95rem",
                                  sm: "1.2rem",
                                },
                              }}
                            >
                              ₹{subtotal.toFixed(2)}
                            </Typography>
                          </Box>
                        </Card>
                      );
                    })
                  ) : (
                    <Box
                      sx={{
                        py: 5,
                        textAlign: "center",
                      }}
                    >
                      <ShoppingBag
                        sx={{
                          fontSize: 45,
                          color: "#D8C4B5",
                          mb: 1,
                        }}
                      />

                      <Typography color="text.secondary">
                        No items found in this order.
                      </Typography>
                    </Box>
                  )}
                </Stack>

                {/* TOTAL AMOUNT */}
                <Box
                  sx={{
                    mt: 3,
                    p: 2.5,
                    borderRadius: 2,
                    backgroundColor: "#FFF8F0",
                    border: "1px solid #F3E1D1",
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box>
                      <Typography
                        variant="body2"
                        color="#8B6B58"
                        fontWeight={600}
                      >
                        Total Order Amount
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        Including all ordered items
                      </Typography>
                    </Box>

                    <Typography
                      variant="h5"
                      fontWeight={900}
                      color="#E85D04"
                    >
                      ₹{totalAmount.toFixed(2)}
                    </Typography>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* BOTTOM ACTIONS */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="flex-end"
          spacing={2}
          sx={{ mt: 3, width: "100%" }}
        >
          <Button
            variant="outlined"
            startIcon={<Print />}
            onClick={handlePrintInvoice}
            sx={{
              borderColor: "#E85D04",
              color: "#E85D04",
              borderRadius: 2,
              px: 3,
              py: 1.2,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                borderColor: "#D62828",
                backgroundColor: "#FFF0E2",
              },
            }}
          >
            Print Invoice
          </Button>

          <Button
            variant="contained"
            startIcon={<Delete />}
            onClick={handleDeleteOrder}
            sx={{
              backgroundColor: "#D62828",
              borderRadius: 2,
              px: 3,
              py: 1.2,
              fontWeight: 700,
              textTransform: "none",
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
  );
};

export default OrderDetails;