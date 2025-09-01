import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { Wallet } from "@mui/icons-material";
import Logo from "../assets/img/logo.svg";

export default function Navbar() {
  return (
    <AppBar
      sx={{ backgroundColor: "#212124", boxShadow: "none" }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left Side */}
        <Box display="flex" alignItems="center" gap={1}>
           <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 1,
            }}
          >
            <img
              src={Logo}
              alt="Logo"
              style={{ width: "40px", height: "40px", objectFit: "contain" }}
            />
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 500,
              fontSize: { xs: "1rem", sm: "1.2rem" }, // smaller on mobile
            }}
          >
            Token Portfolio
          </Typography>
        </Box>

        {/* Right Side */}
        <Box>
          {/* Show button on md+ screens */}
          <Button
            variant="contained"
            startIcon={<Wallet />}
            sx={{
              backgroundColor: "#A9E851",
              color: "#000",
              border: "1px solid #1F6619",
              borderRadius: "100px",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "#A9E851",
              },
            }}
          >
            Connect Wallet
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
