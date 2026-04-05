import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../models/useAuth";
import MainNav from "./MainNav";

export default function AppLayout() {
  const { user, logout } = useAuth();
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
      <MainNav user={user} onLogout={logout} />
      <Container component="main" maxWidth="lg" sx={{ py: 3, flex: 1 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
