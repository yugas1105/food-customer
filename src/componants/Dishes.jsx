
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
        setallDishes(result.data.data);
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
    px: 1,
    py: 2.5,
    borderRadius: "25px",
    fontSize: "14px",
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
          backgroundColor: "rgb(249, 249, 249)",
          pt: 12,
          pb: 6,
          px: { xs: 2, md: 4 },
        }}
      >
        {/* Page Heading */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <RestaurantMenuIcon
            sx={{
              fontSize: 42,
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
            Explore Our Delicious Dishes
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#8B6B58",
              fontSize: "15px",
            }}
          >
            Fresh flavors, delicious meals and happiness in every bite!
          </Typography>
        </Box>

        {/* Category Filters */}
        <Stack
          direction="row"
          spacing={1.5}
          justifyContent="center"
          flexWrap="wrap"
          useFlexGap
          sx={{ mb: 4, gap: 1 }}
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

        {/* Dishes Grid */}
        <Grid container spacing={3}>
          {filterDishes.map((dish) => (
            <Grid
              item
              key={dish._id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  minHeight: 420,
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  borderRadius: "18px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  border: "1px solid #F3E1D1",
                  boxShadow:
                    "0 4px 15px rgba(89,53,31,0.08)",
                  transition: "all 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow:
                      "0 12px 28px rgba(89,53,31,0.18)",
                  },
                }}
              >
                {/* Food Image */}
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    image={getImageUrl(dish.image)}
                    alt={dish.foodname}
                    sx={{
                      height: 200,
                      objectFit: "cover",
                      transition: "transform 0.4s ease",

                      "&:hover": {
                        transform: "scale(1.04)",
                      },
                    }}
                  />

                  <Chip
                    label={dish.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      backgroundColor: "#E85D04",
                      color: "#fff",
                      fontWeight: 700,
                      textTransform: "capitalize",
                    }}
                  />
                </Box>

                {/* Food Details */}
                <CardContent sx={{ flexGrow: 1, p: 2.2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: "#59351F",
                      mb: 1,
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
                      mb: 2,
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
                      variant="caption"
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
                      fontSize: "13px",
                      borderRadius: "25px",
                      textTransform: "none",
                      py: 1,
                      boxShadow:
                        "0 4px 10px rgba(232,93,4,0.2)",

                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #D62828, #A4161A)",
                        boxShadow:
                          "0 6px 15px rgba(214,40,40,0.3)",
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
                      "&:hover": {
                        backgroundColor: "#FFE0C2",
                        color: "#D62828",
                        transform: "scale(1.1)",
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

        {/* No Dishes Found */}
        {filterDishes.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 8,
            }}
          >
            <RestaurantMenuIcon
              sx={{ fontSize: 60, color: "#E8CBB3" }}
            />

            <Typography
              variant="h6"
              sx={{
                color: "#59351F",
                fontWeight: 700,
                mt: 2,
              }}
            >
              No Dishes Found!
            </Typography>

            <Typography sx={{ color: "#8B817A", mt: 1 }}>
              Try selecting another category.
            </Typography>
          </Box>
        )}
      </Box>

      {/* Review Dialog */}
      <Dialog
        open={isOpenDialog}
        onClose={closeDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: "20px",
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
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          Share Your Review!

          <IconButton
            onClick={closeDialog}
            sx={{ color: "#fff" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={submitReviewData}>
          <DialogContent sx={{ p: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 800,
                color: "#59351F",
                mb: 1,
              }}
            >
              {selectedDish?.foodname}
            </Typography>

            <DialogContentText
              sx={{
                color: "#8B817A",
                mb: 2,
              }}
            >
              How was your food experience? Rate your dish!
            </DialogContentText>

            {/* Rating */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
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
                  fontSize: "30px",
                }}
              />

              <Typography
                variant="body2"
                sx={{
                  color: "#D62828",
                  fontWeight: 700,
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
              px: 3,
              pb: 3,
              gap: 1,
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
