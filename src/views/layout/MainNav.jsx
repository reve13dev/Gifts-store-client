import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

export default function MainNav({ user, onLogout }) {
  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Toolbar sx={{ gap: 1, flexWrap: "wrap" }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            flexGrow: { xs: 1, sm: 0 },
            mr: { sm: 3 },
            fontWeight: 800,
            color: "primary.main",
            textDecoration: "none",
          }}
        >
          Grocery
        </Typography>
        {user && (
          <>
            {!user.is_admin && (
              <Button color="inherit" component={RouterLink} to="/">
                Shop
              </Button>
            )}
            {user.is_admin && (
              <Button color="inherit" component={RouterLink} to="/admin">
                Admin
              </Button>
            )}
            <Button color="inherit" component={RouterLink} to="/cart" startIcon={<ShoppingCartOutlinedIcon />}>
              Cart
            </Button>
            <Button color="inherit" component={RouterLink} to="/orders">
              Orders
            </Button>
            <Button color="inherit" component={RouterLink} to="/profile">
              Profile
            </Button>
            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </>
        )}
        {!user && (
          <>
            <Box sx={{ flexGrow: 1 }} />
            <Button color="inherit" component={RouterLink} to="/login">
              Login
            </Button>
            <Button variant="contained" color="primary" component={RouterLink} to="/register">
              Register
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
