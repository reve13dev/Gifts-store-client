import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./models/useAuth";
import AppLayout from "./views/layout/AppLayout";
import Admin from "./pages/Admin";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function AuthGate({ children, requireAdmin }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (requireAdmin && !user.is_admin) return <Navigate to="/" replace />;
  return children;
}

function ShopHome() {
  const { user } = useAuth();
  if (user?.is_admin) return <Navigate to="/admin" replace />;
  return <Home />;
}

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
        <Route
          path="/"
          element={
            <AuthGate>
              <ShopHome />
            </AuthGate>
          }
        />
        <Route
          path="/admin"
          element={
            <AuthGate requireAdmin>
              <Admin />
            </AuthGate>
          }
        />
        <Route
          path="/cart"
          element={
            <AuthGate>
              <Cart />
            </AuthGate>
          }
        />
        <Route
          path="/orders"
          element={
            <AuthGate>
              <Orders />
            </AuthGate>
          }
        />
        <Route
          path="/profile"
          element={
            <AuthGate>
              <Profile />
            </AuthGate>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
