import { Box, Button, Divider, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../custom/CustomAlert";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import API from "../API";

const Register = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const submitCustomerData = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reqFormData = Object.fromEntries(formData.entries());

    try {
      await API.post("/api/createcustomer", {
        ...reqFormData,
        address: {
          street: reqFormData["street"],
          city: reqFormData["city"],
          postalCode: reqFormData["postalCode"],
        },
      });
      showAlert("Customer Registered Successfully", "success");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: { xs: 2, sm: 3 },
        pb: 6,
        mt: 10,
      }}
    >
      <Box
        component="form"
        onSubmit={submitCustomerData}
        sx={{
          width: "100%",
          maxWidth: 850,
          backgroundColor: "#fff",
          border: "1px solid #F3E1D1",
          boxShadow: "0 12px 35px rgba(89, 53, 31, 0.10)",
          borderRadius: 4,
          p: { xs: 2.5, sm: 4, md: 5 },
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: 1 }}>
          <Box
            sx={{
              width: 70,
              height: 70,
              mx: "auto",
              mb: 2,
              borderRadius: "50%",
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <RestaurantIcon sx={{ fontSize: 38 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#59351F",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Create Account
          </Typography>

          <Typography variant="body2" sx={{ color: "#8B6B58", mt: 1 }}>
            Join FoodKart and enjoy delicious food at your doorstep!
          </Typography>
        </Box>

        {/* Personal Information */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#59351F",
              fontWeight: 700,
              mb: 2,
            }}
          >
            Personal Information
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <TextField
              type="text"
              name="name"
              label="Enter your name"
              variant="outlined"
              size="small"
              fullWidth
              required
            />

            <TextField
              type="email"
              name="email"
              label="Enter your email"
              variant="outlined"
              size="small"
              fullWidth
              required
            />

            <TextField
              type="password"
              name="password"
              label="Enter password"
              variant="outlined"
              size="small"
              fullWidth
              required
            />

            <TextField
              type="tel"
              name="Phone"
              label="Enter mobile number"
              variant="outlined"
              size="small"
              fullWidth
              required
            />
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#F3E1D1" }} />

        {/* Address Information */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#59351F",
              fontWeight: 700,
              mb: 2,
            }}
          >
            Delivery Address
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <TextField
              type="text"
              name="street"
              label="Enter street"
              placeholder="e.g. Plot No 2, Anand Road"
              variant="outlined"
              size="small"
              fullWidth
              required
              sx={{ gridColumn: { xs: "auto", sm: "1 / -1" } }}
            />

            <TextField
              type="text"
              name="city"
              label="Enter city"
              variant="outlined"
              size="small"
              fullWidth
              required
            />

            <TextField
              type="text"
              name="postalCode"
              label="Enter postal code"
              variant="outlined"
              size="small"
              fullWidth
              required
            />
          </Box>
        </Box>

        {/* Register Button */}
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
          Create Account
        </Button>
      </Box>
    </Box>
  );
};

export default Register;
