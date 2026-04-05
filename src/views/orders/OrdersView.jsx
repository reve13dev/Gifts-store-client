import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";

export default function OrdersView({ orders, error }) {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: "primary.main" }}>
        My orders
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {orders.map((pay) => (
          <Card key={pay.payment_id} variant="outlined" sx={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600}>
                Payment #{pay.payment_id} — ₹{pay.amount?.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {pay.payment_date_time}
              </Typography>
              <List dense disablePadding>
                {pay.orders?.map((o, i) => (
                  <ListItem key={i} disableGutters>
                    <ListItemText
                      primary={`Product #${o.product_id}`}
                      secondary={`× ${o.quantity} @ ₹${o.price}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
