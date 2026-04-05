import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

const BASIS_OPTIONS = [
  { value: "name", label: "Product name" },
  { value: "category", label: "Category" },
  { value: "price", label: "Max price" },
  { value: "availability", label: "In stock" },
];

export default function HomeView({
  greetingName,
  basis,
  search,
  onBasisChange,
  onSearchChange,
  onApplySearch,
  products,
  loading,
  error,
  onAddToCart,
}) {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: "primary.main" }}>
        Shop
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Hello, {greetingName}!
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }} alignItems={{ sm: "center" }}>
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel id="basis-label">Search by</InputLabel>
          <Select
            labelId="basis-label"
            label="Search by"
            value={basis}
            onChange={(e) => onBasisChange(e.target.value)}
          >
            {BASIS_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Search (optional)"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <Button variant="outlined" onClick={onApplySearch}>
          Apply
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress color="primary" />
        </Box>
      )}

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
        }}
      >
        {!loading &&
          products.map((p) => <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />)}
      </Box>
    </Box>
  );
}

function ProductCard({ product: p, onAddToCart }) {
  const [q, setQ] = useState(1);
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h3" gutterBottom>
          {p.name}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight={600}>
          ₹{p.price}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Stock: {p.quantity}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, flexWrap: "wrap", gap: 1 }}>
        {p.quantity > 0 ? (
          <>
            <TextField
              type="number"
              size="small"
              inputProps={{ min: 1, max: p.quantity }}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              sx={{ width: 88 }}
            />
            <Button variant="contained" color="primary" size="small" onClick={() => onAddToCart(p.id, q)}>
              Add to cart
            </Button>
          </>
        ) : (
          <Button disabled size="small" color="error">
            Out of stock
          </Button>
        )}
      </CardActions>
    </Card>
  );
}
