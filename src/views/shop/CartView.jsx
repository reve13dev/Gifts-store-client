import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemSecondaryAction from "@mui/material/ListItemSecondaryAction";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";

export default function CartView({ items, total, error, onRemove, onCheckout }) {
  const disabled = !items?.length;
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: "primary.main" }}>
        Cart
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <List disablePadding>
        {items.map((item) => (
          <Box key={item.product_id}>
            <ListItem alignItems="flex-start">
              <ListItemText
                primary={item.name}
                secondary={`Qty ${item.quantity} × ₹${item.unit_price} = ₹${item.line_total?.toFixed(2)}`}
              />
              <ListItemSecondaryAction>
                <Button color="error" size="small" onClick={() => onRemove(item.product_id)}>
                  Remove
                </Button>
              </ListItemSecondaryAction>
            </ListItem>
            <Divider component="li" />
          </Box>
        ))}
      </List>
      <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
        <Typography variant="h6">Total: ₹{total?.toFixed(2)}</Typography>
        <Button variant="contained" color="primary" size="large" disabled={disabled} onClick={onCheckout}>
          Place order
        </Button>
      </Box>
    </Box>
  );
}
