
import React, { useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
  Container,
} from "@mui/material";

import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";

import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
  AddShoppingCart,
} from "@mui/icons-material";

import food1 from "../assets/foodpics/food1.jpg";
import food2 from "../assets/foodpics/food2.jpg";
import food3 from "../assets/foodpics/food3.jpg";
import food4 from "../assets/foodpics/food4.jpg";
import food5 from "../assets/foodpics/food5.jpg";

import dessert from "../assets/foodpics/dessert.png";
import juice from "../assets/foodpics/Juice1.png";
import pasta from "../assets/foodpics/pasta2.png";
import burgur from "../assets/foodpics/burgur-removebg-preview.png";
import newsticker from "../assets/foodpics/newsticker.png";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "./reduxwork/CartSlice";

import API from "../API";
import getImageUrl from "../utils/getImageUrl";

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const images = [
  {
    label: "Food 1",
    imgPath: food1,
    title: "Tasty Beginnings",
    caption: "Start your day with freshness",
  },
  {
    label: "Food 2",
    imgPath: food2,
    title: "Spicy Flavors",
    caption: "Add a kick to your meals",
  },
  {
    label: "Food 3",
    imgPath: food3,
    title: "Hearty Meals",
    caption: "For the hunger you deserve",
  },
  {
    label: "Food 4",
    imgPath: food4,
    title: "Refreshing Sips",
    caption: "Beverages for every mood",
  },
  {
    label: "Food 5",
    imgPath: food5,
    title: "Sweet Cravings",
    caption: "Desserts that melt your heart",
  },
];

const categories = [
  {
    title: "Appetizer",
    description: "Tasty starters to awaken your appetite.",
    image: pasta,
    category: "appetizer",
  },
  {
    title: "Main Course",
    description: "Hearty and tasty dishes to satisfy your hunger.",
    image: burgur,
    category: "main-course",
  },
  {
    title: "Beverage",
    description: "Refreshing drinks to complement every dish.",
    image: juice,
    category: "beverage",
  },
  {
    title: "Dessert",
    description: "Sweet treats to finish every meal.",
    image: dessert,
    category: "dessert",
  },
];

const Home = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [recentDish, setrecentDish] = useState([]);
  const [topDishes, settopDishes] = useState([]);

  const maxSteps = images.length;

  const navigator = useNavigate();
  const dispatcher = useDispatch();

  useEffect(() => {
    const fetchRecentDish = async () => {
      try {
        const result = await API.get("/api/fetchrecent");
        setrecentDish(result.data.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRecentDish();
  }, []);

  useEffect(() => {
    const fetchTopDish = async () => {
      try {
        const result = await API.get("/api/fetchtopdishes");
        settopDishes(result.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTopDish();
  }, []);

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);
  };

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  const sectionHeading = {
    fontWeight: 900,
    fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem" },
    letterSpacing: "-1px",
    background: "linear-gradient(90deg, #E85D04, #D62828)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textAlign: "center",
  };

  const sectionUnderline = {
    width: 75,
    height: 4,
    borderRadius: 5,
    background: "linear-gradient(90deg, #E85D04, #D62828)",
    mt: 1.2,
    mb: 1.5,
  };

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>

      {/* ================= HERO CAROUSEL ================= */}

      <Box
        sx={{
          width: "100%",
          position: "relative",
          overflow: "hidden",
          mt: { xs: 0, md: 1 },
        }}
      >
        <AutoPlaySwipeableViews
          index={activeStep}
          onChangeIndex={handleStepChange}
          interval={3000}
          enableMouseEvents
          axis="x"
          style={{ overflow: "hidden" }}
        >
          {images.map((step, index) => (
            <Box key={index} sx={{ position: "relative" }}>
              <Box
                component="img"
                src={step.imgPath}
                alt={step.label}
                sx={{
                  height: {
                    xs: 260,
                    sm: 380,
                    md: 480,
                    lg: 564,
                  },
                  width: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              {/* Carousel Text Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "flex-start",
                  textAlign: "left",
                  px: { xs: 3, sm: 5, md: 8 },
                  pb: { xs: 4, sm: 5, md: 7 },
                  boxSizing: "border-box",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.75), transparent 65%)",
                }}
              >
                <Box sx={{ width: "100%" }}>
                  <Typography
                    sx={{
                      fontSize: {
                        xs: "1.6rem",
                        sm: "2.5rem",
                        md: "3.2rem",
                        lg: "3.5rem",
                      },
                      fontWeight: 900,
                      lineHeight: 1.2,
                      textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      fontSize: {
                        xs: "0.85rem",
                        sm: "1rem",
                        md: "1.15rem",
                      },
                      textShadow: "1px 1px 5px rgba(0,0,0,0.6)",
                    }}
                  >
                    {step.caption}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </AutoPlaySwipeableViews>

        {/* Previous Button */}
        <IconButton
          onClick={handleBack}
          sx={{
            position: "absolute",
            top: "50%",
            left: { xs: 8, sm: 16, md: 25 },
            transform: "translateY(-50%)",
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.45)",
            width: { xs: 34, sm: 42, md: 48 },
            height: { xs: 34, sm: 42, md: 48 },
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.75)",
            },
          }}
        >
          <KeyboardArrowLeft
            sx={{ fontSize: { xs: 25, sm: 32, md: 38 } }}
          />
        </IconButton>

        {/* Next Button */}
        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            top: "50%",
            right: { xs: 8, sm: 16, md: 25 },
            transform: "translateY(-50%)",
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.45)",
            width: { xs: 34, sm: 42, md: 48 },
            height: { xs: 34, sm: 42, md: 48 },
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.75)",
            },
          }}
        >
          <KeyboardArrowRight
            sx={{ fontSize: { xs: 25, sm: 32, md: 38 } }}
          />
        </IconButton>
      </Box>

      {/* ================= CATEGORY SECTION ================= */}

      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mt: { xs: 5, sm: 7, md: 9 },
            mb: 4,
            textAlign: "center",
            px: 1,
          }}
        >
          <Typography sx={sectionHeading}>
            Specially Made for You! ✨
          </Typography>

          <Box sx={sectionUnderline} />

          <Typography
            sx={{
              color: "#8B6B58",
              fontSize: { xs: "0.85rem", sm: "1rem" },
            }}
          >
            Handpicked delights, just for your taste.
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 2, sm: 3 }}
          justifyContent="center"
          sx={{ mb: { xs: 6, md: 9 } }}
        >
          {categories.map((category) => (
            <Grid
              item
              xs={6}
              sm={6}
              md={4}
              lg={3}
              key={category.title}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card
                onClick={() =>
                  navigator("/dishes", {
                    state: category.category,
                  })
                }
                sx={{
                  width: "100%",
                  maxWidth: 260,
                  height: "100%",
                  cursor: "pointer",
                  borderRadius: 3,
                  overflow: "hidden",
                  textAlign: "center",
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-7px)",
                    boxShadow: 7,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={category.image}
                  alt={category.title}
                  sx={{
                    height: {
                      xs: 130,
                      sm: 170,
                      md: 190,
                    },
                    width: "100%",
                    objectFit: "contain",
                    p: 1,
                    boxSizing: "border-box",
                    transition: "transform 0.3s",
                    "&:hover": {
                      transform: "scale(1.06)",
                    },
                  }}
                />

                <CardContent
                  sx={{
                    px: { xs: 1, sm: 2 },
                    py: { xs: 1.5, sm: 2 },
                    "&:last-child": { pb: 2 },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: {
                        xs: "0.95rem",
                        sm: "1.1rem",
                      },
                      color: "#59351F",
                    }}
                  >
                    {category.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#777",
                      fontSize: {
                        xs: "0.7rem",
                        sm: "0.8rem",
                      },
                      mt: 0.7,
                      lineHeight: 1.5,
                    }}
                  >
                    {category.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* ================= RECENT DISHES ================= */}

        <Box sx={{ mb: { xs: 6, md: 9 } }}>
          <Typography
            sx={{
              textAlign: "center",
              fontWeight: 900,
              color: "#D62828",
              textShadow: "1px 1px #fbc02d",
              fontFamily: "cursive",
              fontSize: {
                xs: "1.45rem",
                sm: "2rem",
                md: "2.5rem",
              },
              px: 1,
              "@keyframes helloFlash": {
                from: { color: "#d32f2f" },
                to: { color: "#f57c00" },
              },
              animation: "helloFlash 1.5s infinite alternate",
            }}
          >
            Say Hello to Our Newest Dishes!
          </Typography>

          <Grid
            container
            spacing={{ xs: 2, sm: 3 }}
            justifyContent="center"
            sx={{ mt: { xs: 3, md: 5 } }}
          >
            {recentDish.map((dish, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                lg={3}
                key={dish._id || index}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: 290,
                    height: "100%",
                    mx: "auto",
                    borderRadius: 3,
                    boxShadow: 4,
                    position: "relative",
                    overflow: "visible",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: {
                        xs: "none",
                        md: "translateY(-7px)",
                      },
                      boxShadow: 8,
                    },
                  }}
                >
                  {/* NEW Sticker */}
                  <Box
                    component="img"
                    src={newsticker}
                    alt="New"
                    sx={{
                      position: "absolute",
                      top: -13,
                      left: -13,
                      width: { xs: 48, sm: 55 },
                      height: { xs: 48, sm: 55 },
                      zIndex: 10,
                      animation: "stickerFlash 1s infinite alternate",
                      "@keyframes stickerFlash": {
                        from: { transform: "rotate(-8deg) scale(1)" },
                        to: { transform: "rotate(8deg) scale(1.1)" },
                      },
                    }}
                  />

                  <CardMedia
                    component="img"
                    image={getImageUrl(dish.image)}
                    alt={dish.foodname}
                    onClick={() =>
                      navigator("/dishes", {
                        state: dish.category,
                      })
                    }
                    sx={{
                      height: { xs: 170, sm: 180, md: 190 },
                      width: "100%",
                      objectFit: "cover",
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                      cursor: "pointer",
                    }}
                  />

                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                      alignItems: "center",
                      px: 2,
                      py: 2,
                      "&:last-child": { pb: 2 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: "1rem", sm: "1.1rem" },
                        color: "#59351F",
                        textAlign: "center",
                      }}
                    >
                      {dish.foodname}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#777",
                        fontSize: "13px",
                        textAlign: "center",
                        minHeight: 38,
                        maxHeight: 38,
                        overflow: "hidden",
                      }}
                    >
                      {dish.description || "Tasty & freshly prepared"}
                    </Typography>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#388e3c",
                        fontSize: "1.1rem",
                      }}
                    >
                      ₹{dish.price}
                    </Typography>

                    <Typography
                      sx={{
                        backgroundColor: "#FFF0E2",
                        px: 1.8,
                        py: 0.6,
                        borderRadius: 20,
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#8B4513",
                        textTransform: "uppercase",
                      }}
                    >
                      {dish.category}
                    </Typography>

                    <IconButton
                      onClick={() => {
                        dispatcher(addItem(dish));
                      }}
                      aria-label="Add to cart"
                      sx={{
                        backgroundColor: "#E85D04",
                        color: "#fff",
                        borderRadius: "10px",
                        width: 42,
                        height: 42,
                        mt: 0.5,
                        "&:hover": {
                          backgroundColor: "#D62828",
                        },
                      }}
                    >
                      <AddShoppingCart fontSize="small" />
                    </IconButton>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* ================= BEST SELLING DISHES ================= */}

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            mb: { xs: 5, md: 8 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 4,
              px: 1,
            }}
          >
            <Typography sx={sectionHeading}>
              🔥 Best Selling Dishes
            </Typography>

            <Box sx={sectionUnderline} />

            <Typography
              sx={{
                color: "#8B6B58",
                fontSize: { xs: "0.85rem", sm: "1rem" },
                textAlign: "center",
              }}
            >
              Our most loved dishes, picked just for you!
            </Typography>
          </Box>

          <List
            sx={{
              width: "100%",
              maxWidth: 850,
              mx: "auto",
              px: { xs: 1, sm: 2 },
              boxSizing: "border-box",
            }}
          >
            {topDishes.map((dish, index) => (
              <ListItem
                key={dish._id || index}
                alignItems="center"
                sx={{
                  backgroundColor: "#FFF8F0",
                  border: "1px solid #F3E1D1",
                  borderRadius: 3,
                  mb: 2,
                  boxShadow: 2,
                  px: { xs: 1.5, sm: 2.5 },
                  py: { xs: 1.5, sm: 2 },
                  transition: "0.3s",
                  "&:hover": {
                    backgroundColor: "#FFE9D8",
                    transform: {
                      xs: "none",
                      md: "translateX(5px)",
                    },
                  },
                }}
              >
                <ListItemAvatar sx={{ minWidth: { xs: 65, sm: 80 } }}>
                  <Avatar
                    variant="rounded"
                    src={getImageUrl(dish.image)}
                    alt={dish.foodname}
                    sx={{
                      width: { xs: 52, sm: 65 },
                      height: { xs: 52, sm: 65 },
                      borderRadius: 2,
                    }}
                  />
                </ListItemAvatar>

                <ListItemText
                  sx={{ minWidth: 0, mr: 1 }}
                  primary={
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#59351F",
                        fontSize: {
                          xs: "0.85rem",
                          sm: "1rem",
                        },
                        overflowWrap: "anywhere",
                      }}
                    >
                      {dish.foodname}
                    </Typography>
                  }
                  secondary={
                    <Typography
                      component="span"
                      sx={{
                        display: "block",
                        color: "#8B6B58",
                        fontSize: {
                          xs: "0.68rem",
                          sm: "0.8rem",
                        },
                        mt: 0.5,
                        textTransform: "capitalize",
                      }}
                    >
                      {dish.category} | ⭐{" "}
                      {dish.averageRating?.toFixed(1) || "0.0"} / 5
                    </Typography>
                  }
                />

                <Box
                  sx={{
                    textAlign: "right",
                    flexShrink: 0,
                    minWidth: { xs: 65, sm: 90 },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#388e3c",
                      fontSize: {
                        xs: "0.85rem",
                        sm: "1rem",
                      },
                    }}
                  >
                    ₹{dish.price}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: {
                        xs: "0.65rem",
                        sm: "0.75rem",
                      },
                      color: "#8B6B58",
                      mt: 0.5,
                    }}
                  >
                    🛒 {dish.totalSold || 0} sold
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
