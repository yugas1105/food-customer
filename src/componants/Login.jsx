import { Box, Button, TextField, Typography, Card ,Divider } from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./reduxwork/UserSlice";
import API from "../API";

const Login = () => {
  let navigator = useNavigate();
  let dispatcher = useDispatch();

  let logInCustomerData = async (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let loginData = Object.fromEntries(formData.entries());

    try {
      let result = await API.post("/api/dologin", loginData);
      console.log("FDATA", result.data.data);
      dispatcher(loginUser(result.data.data));

      // alert("Login Successfull")
      navigator("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Box
        sx={{
          minHeight: "85vh",
          width: "100%",
          mt: 8,
          px: 2,
          py: 5,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFF",
          boxSizing: "border-box",
        }}
      >
        <Card
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 440,
            borderRadius: 4,
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
            boxShadow: "0 12px 35px rgba(89, 53, 31, 0.10)",
            overflow: "hidden",
          }}
        >
          <Box
            component="form"
            onSubmit={logInCustomerData}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
              p: { xs: 3, sm: 4 },
            }}
          >
            {/* Login Icon */}
            {/* <Box
              sx={{
                width: 75,
                height: 75,
                borderRadius: "50%",
                backgroundColor: "#FFF0E2",
                color: "#E85D04",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 1,
              }}
            >
              <RestaurantIcon sx={{ fontSize: 42 }} />
            </Box> */}

            {/* Heading */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#59351F",
                textAlign: "center",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Welcome Back!
            </Typography>

            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                color: "#8B6B58",
                mb: 1,
              }}
            >
              Login to your FoodKart account
            </Typography>

            {/* Email */}
            <TextField
              type="email"
              name="email"
              label="Enter your email"
              variant="outlined"
              fullWidth
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&.Mui-focused fieldset": {
                    borderColor: "#E85D04",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#E85D04",
                },
              }}
            />

            {/* Password */}
            <TextField
              type="password"
              name="password"
              label="Enter password"
              variant="outlined"
              fullWidth
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&.Mui-focused fieldset": {
                    borderColor: "#E85D04",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#E85D04",
                },
              }}
            />

            {/* Login Button */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 1,
                py: 1.4,
                borderRadius: 2.5,
                fontSize: 16,
                fontWeight: 700,
                textTransform: "capitalize",
                background: "linear-gradient(135deg, #E85D04, #D62828)",
                boxShadow: "0 5px 14px rgba(232, 93, 4, 0.25)",
                "&:hover": {
                  background: "linear-gradient(135deg, #D62828, #A4161A)",
                  boxShadow: "0 7px 18px rgba(214, 40, 40, 0.3)",
                },
              }}
            >
              Login
            </Button>

            <Divider sx={{ borderColor: "#F3E1D1" }} />

            {/* Register Link */}
            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                color: "#8B6B58",
              }}
            >
              Don't have an account?{" "}
              <Box
                component="span"
                onClick={() => navigator("/register")}
                sx={{
                  color: "#E85D04",
                  fontWeight: 700,
                  cursor: "pointer",
                  "&:hover": {
                    color: "#D62828",
                    textDecoration: "underline",
                  },
                }}
              >
                Register here
              </Box>
            </Typography>
          </Box>
        </Card>
      </Box>
    </>
  );
};

export default Login;
