
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  Stack,
  TextField,
  Typography,
  IconButton,
  Container,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./reduxwork/CartSlice";

import AddIcon from "@mui/icons-material/Add";
import StarsIcon from "@mui/icons-material/Stars";
import CloseIcon from "@mui/icons-material/Close";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";

import { useLocation } from "react-router-dom";
import Rating from "@mui/material/Rating";
import { useAlert } from "../custom/CustomAlert";
import API from "../API";
import getImageUrl from "../utils/getImageUrl";

const labels = {
  1: "Poor",
  1.5: "Poor",
  2: "Ok",
  2.5: "Ok",
  3: "Good",
  3.5: "Good",
  4: "Very Good",
  4.5: "Excellent",
  5: "Excellent",
};

const categories = [
  { label: "All", value: "All" },
  { label: "Appetizer", value: "appetizer" },
  { label: "Dessert", value: "dessert" },
  { label: "Beverage", value: "beverage" },
  { label: "Main Course", value: "main-course" },
];

const Dishes = () => {
  const location = useLocation();
  const dishCategory = location.state;

  const { userData } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const { showAlert } = useAlert();

  const [allDishes, setallDishes] = useState([]);

  const [selectedCategory, setselectedCategory] = useState(
    dishCategory || "All"
  );

  const [filterDishes, setfilterDishes] = useState([]);
  const [selectedDish, setselectedDish] = useState(null);
  const [isOpenDialog, setisOpenDialog] = useState(false);
  const [allReviews, setallReviews] = useState(0);

  // Fetch all dishes
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const result = await API.get("/api/fetchfood");
        setallDishes(result.data.data || []);
      } catch (error) {
        console.log(error);
        showAlert("Unable to fetch dishes", "error");
      }
    };

    fetchDishes();
  }, []);

  // Filter dishes by category
  useEffect(() => {
    const filtered = allDishes.filter(
      (dish) =>
        selectedCategory === "All" ||
        dish.category === selectedCategory
    );

    setfilterDishes(filtered);
  }, [selectedCategory, allDishes]);

  // Open review dialog
  const openDialog = (dish) => {
    setselectedDish(dish);
    setallReviews(0);
    setisOpenDialog(true);
  };

  // Close review dialog
  const closeDialog = () => {
    setselectedDish(null);
    setallReviews(0);
    setisOpenDialog(false);
  };

  // Submit review
  const submitReviewData = async (e) => {
    e.preventDefault();

    if (allReviews === 0) {
      showAlert("Please select a rating", "warning");
      return;
    }

    const reviewData = new FormData(e.target);
    const reqReviewData = Object.fromEntries(reviewData.entries());

    try {
      await API.post("/api/createreview", reqReviewData);

      showAlert("Review Submitted Successfully!", "success");
      closeDialog();
    } catch (error) {
      console.log(error);
      showAlert("Unable to submit review", "error");
    }
  };

  // Category chip styling
  const chipStyle = (category) => ({
    px: { xs: 1, sm: 1.5 },
    py: { xs: 2, sm: 2.5 },
    borderRadius: "25px",
    fontSize: { xs: "11px", sm: "13px", md: "14px" },
    fontWeight: 700,
    cursor: "pointer",

    backgroundColor:
      selectedCategory === category ? "#E85D04" : "#FFF8F0",

    color: selectedCategory === category ? "#fff" : "#59351F",

    border:
      selectedCategory === category
        ? "1px solid #E85D04"
        : "1px solid #E8CBB3",

    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor:
        selectedCategory === category ? "#D62828" : "#FFE6D0",
      borderColor: "#E85D04",
      transform: "translateY(-2px)",
    },
  });

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#FFF8F0",
          pt: { xs: 10, sm: 11, md: 12 },
          pb: { xs: 4, md: 6 },
          px: { xs: 1.5, sm: 2.5, md: 4 },
        }}
      >
        <Container maxWidth="xl">

          {/* ================= PAGE HEADING ================= */}

          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 3, sm: 4, md: 5 },
              px: 1,
            }}
          >
            <RestaurantMenuIcon
              sx={{
                fontSize: { xs: 34, sm: 40, md: 46 },
                color: "#E85D04",
                mb: 1,
              }}
            />

            <Typography
              sx={{
                fontWeight: 900,
                color: "#59351F",
                fontSize: {
                  xs: "1.5rem",
                  sm: "2rem",
                  md: "2.5rem",
                },
                mb: 1,
              }}
            >
              Explore Our Delicious Dishes
            </Typography>

            <Box
              sx={{
                width: 75,
                height: 4,
                borderRadius: 5,
                background:
                  "linear-gradient(90deg, #E85D04, #D62828)",
                mx: "auto",
                mb: 1.5,
              }}
            />

            <Typography
              sx={{
                color: "#8B6B58",
                fontSize: { xs: "12px", sm: "14px", md: "15px" },
              }}
            >
              Fresh flavors, delicious meals and happiness in every bite!
            </Typography>
          </Box>

          {/* ================= CATEGORY FILTERS ================= */}

          <Box
            sx={{
              mb: { xs: 3, md: 5 },
              width: "100%",
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
              flexWrap="wrap"
              useFlexGap
              sx={{
                gap: { xs: 0.8, sm: 1.2 },
                px: { xs: 0, sm: 1 },
              }}
            >
              {categories.map((category) => (
                <Chip
                  key={category.value}
                  label={category.label}
                  onClick={() =>
                    setselectedCategory(category.value)
                  }
                  variant={
                    selectedCategory === category.value
                      ? "filled"
                      : "outlined"
                  }
                  sx={chipStyle(category.value)}
                />
              ))}
            </Stack>
          </Box>

          {/* ================= DISHES GRID ================= */}

          <Grid
            container
            spacing={{ xs: 2, sm: 2.5, md: 3 }}
            justifyContent="center"
          >
            {filterDishes.map((dish) => (
              <Grid
                item
                key={dish._id}
                xs={12}
                sm={6}
                md={4}
                lg={3}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: { xs: 380, sm: "none" },
                    minHeight: { xs: 390, sm: 410, md: 420 },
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
                      transform: {
                        xs: "none",
                        md: "translateY(-7px)",
                      },
                      boxShadow: {
                        xs: "0 4px 15px rgba(89,53,31,0.08)",
                        md: "0 12px 28px rgba(89,53,31,0.18)",
                      },
                    },
                  }}
                >
                  {/* Food Image */}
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
                        height: {
                          xs: 190,
                          sm: 190,
                          md: 200,
                        },
                        width: "100%",
                        objectFit: "cover",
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

                  {/* Category Label */}
                  <Box
                    sx={{
                      px: 2,
                      pt: 1.5,
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: "#E85D04",
                        backgroundColor: "#FFF1E6",
                        px: 1.3,
                        py: 0.6,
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
                      p: 2,
                      pt: 1.2,
                      "&:last-child": {
                        pb: 2,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#59351F",
                        mb: 0.8,
                        fontSize: {
                          xs: "1rem",
                          sm: "1.05rem",
                          md: "1.1rem",
                        },
                        overflowWrap: "anywhere",
                      }}
                    >
                      {dish.foodname}
                    </Typography>

                    <Typography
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
                      {dish.description || "Freshly prepared and delicious."}
                    </Typography>

                    {/* Price */}
                    <Typography
                      sx={{
                        color: "#D62828",
                        fontWeight: 900,
                        fontSize: {
                          xs: "1.1rem",
                          sm: "1.2rem",
                        },
                        mt: 1,
                        mb: 0.8,
                      }}
                    >
                      ₹ {dish.price}
                    </Typography>

                    {/* Ratings */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 0.8,
                      }}
                    >
                      <Rating
                        size="small"
                        value={Number(dish.averageratings) || 0}
                        precision={0.5}
                        readOnly
                      />

                      <Typography
                        sx={{
                          color: "#8B817A",
                          fontSize: "12px",
                        }}
                      >
                        {dish.averageratings
                          ? Number(dish.averageratings).toFixed(1)
                          : "No ratings yet"}
                      </Typography>
                    </Box>
                  </CardContent>

                  {/* Card Actions */}
                  <CardActions
                    sx={{
                      p: 2,
                      pt: 0,
                      justifyContent: "space-between",
                      gap: 1,
                    }}
                  >
                    <Button
                      onClick={() => dispatch(addItem(dish))}
                      variant="contained"
                      startIcon={<AddIcon />}
                      sx={{
                        flex: 1,
                        background:
                          "linear-gradient(135deg, #E85D04, #D62828)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: {
                          xs: "12px",
                          sm: "13px",
                        },
                        borderRadius: "25px",
                        textTransform: "none",
                        py: 1,

                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #D62828, #A4161A)",
                        },
                      }}
                    >
                      Add to Cart
                    </Button>

                    <IconButton
                      onClick={() => openDialog(dish)}
                      aria-label="Write a review"
                      sx={{
                        color: "#E85D04",
                        backgroundColor: "#FFF0E2",
                        borderRadius: "12px",
                        width: 40,
                        height: 40,
                        flexShrink: 0,

                        "&:hover": {
                          backgroundColor: "#FFE0C2",
                          color: "#D62828",
                        },
                      }}
                    >
                      <StarsIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* ================= NO DISHES FOUND ================= */}

          {filterDishes.length === 0 && (
            <Box
              sx={{
                textAlign: "center",
                py: { xs: 6, md: 8 },
              }}
            >
              <RestaurantMenuIcon
                sx={{
                  fontSize: 60,
                  color: "#E8CBB3",
                }}
              />

              <Typography
                sx={{
                  color: "#59351F",
                  fontWeight: 700,
                  mt: 2,
                  fontSize: { xs: "1.1rem", sm: "1.3rem" },
                }}
              >
                No Dishes Found!
              </Typography>

              <Typography
                sx={{
                  color: "#8B817A",
                  mt: 1,
                  fontSize: "14px",
                }}
              >
                Try selecting another category.
              </Typography>
            </Box>
          )}
        </Container>
      </Box>

      {/* ================= REVIEW DIALOG ================= */}

      <Dialog
        open={isOpenDialog}
        onClose={closeDialog}
        fullWidth
        maxWidth="xs"
        fullScreen={false}
        PaperProps={{
          sx: {
            width: "100%",
            m: { xs: 2, sm: 3 },
            borderRadius: { xs: "16px", sm: "20px" },
            backgroundColor: "#FFF8F0",
            overflow: "hidden",
          },
        }}
      >
        {/* Dialog Heading */}
        <DialogTitle
          sx={{
            background:
              "linear-gradient(135deg, #E85D04, #D62828)",
            color: "#fff",
            fontWeight: 800,
            fontSize: { xs: "1.1rem", sm: "1.25rem" },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pr: 1.5,
          }}
        >
          Share Your Review!

          <IconButton
            onClick={closeDialog}
            sx={{ color: "#fff" }}
            aria-label="Close review dialog"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={submitReviewData}>
          <DialogContent
            sx={{
              p: { xs: 2, sm: 3 },
            }}
          >
            <Typography
              sx={{
                fontWeight: 800,
                color: "#59351F",
                mb: 1,
                fontSize: "1.05rem",
              }}
            >
              {selectedDish?.foodname}
            </Typography>

            <DialogContentText
              sx={{
                color: "#8B817A",
                mb: 2,
                fontSize: "14px",
              }}
            >
              How was your food experience? Rate your dish!
            </DialogContentText>

            {/* Rating */}
            <Box
              sx={{
                display: "flex",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                gap: 1,
                mb: 3,
              }}
            >
              <Rating
                name="rating"
                precision={0.5}
                value={allReviews}
                onChange={(event, newValue) =>
                  setallReviews(newValue || 0)
                }
                sx={{
                  color: "#E85D04",
                  fontSize: { xs: "28px", sm: "32px" },
                }}
              />

              <Typography
                sx={{
                  color: "#D62828",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                {labels[allReviews] || "Rate this dish"}
              </Typography>
            </Box>

            {/* Comment */}
            <TextField
              type="text"
              name="comment"
              label="Write your feedback"
              variant="outlined"
              multiline
              rows={3}
              fullWidth
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "#fff",

                  "&.Mui-focused fieldset": {
                    borderColor: "#E85D04",
                  },
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#E85D04",
                },
              }}
            />

            {/* Hidden Fields */}
            <input
              type="hidden"
              name="food"
              value={selectedDish?._id || ""}
            />

            <input
              type="hidden"
              name="customer"
              value={userData?._id || ""}
            />

            <input
              type="hidden"
              name="rating"
              value={allReviews}
            />
          </DialogContent>

          {/* Dialog Actions */}
          <DialogActions
            sx={{
              px: { xs: 2, sm: 3 },
              pb: 3,
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Button
              onClick={closeDialog}
              sx={{
                color: "#59351F",
                fontWeight: 700,
                textTransform: "none",
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              type="submit"
              disabled={allReviews === 0}
              sx={{
                background:
                  "linear-gradient(135deg, #E85D04, #D62828)",
                color: "#fff",
                fontWeight: 700,
                px: 3,
                borderRadius: "25px",
                textTransform: "none",

                "&:hover": {
                  background:
                    "linear-gradient(135deg, #D62828, #A4161A)",
                },
              }}
            >
              Submit Review
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
};

export default Dishes;
