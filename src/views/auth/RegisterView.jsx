import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

export default function RegisterView({
  name,
  username,
  password,
  error,
  onNameChange,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
}) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 4,
        alignItems: "center",
        minHeight: "calc(100vh - 160px)",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
      }}
    >
      <Box sx={{ mb: { xs: 4, md: 10 } }}>
        <Typography variant="h3" component="h1" sx={{ color: "primary.main", fontWeight: 700, mb: 1 }}>
          Join us
        </Typography>
        <Typography variant="h5" color="text.secondary">
          Create your account in seconds.
        </Typography>
      </Box>
      <Box>
        <Card
          elevation={0}
          sx={{
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1), 0px 8px 16px rgba(0, 0, 0, 0.1)",
            maxWidth: 400,
            mx: "auto",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Register
            </Typography>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <Box component="form" onSubmit={onSubmit}>
              <Stack spacing={2}>
                <TextField label="Name" value={name} onChange={(e) => onNameChange(e.target.value)} />
                <TextField
                  label="Username"
                  value={username}
                  onChange={(e) => onUsernameChange(e.target.value)}
                  autoComplete="username"
                  required
                />
                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <Button type="submit" variant="contained" color="primary" size="large" fullWidth>
                  Create account
                </Button>
              </Stack>
            </Box>
            <Typography sx={{ mt: 2, textAlign: "center" }}>
              <Link component={RouterLink} to="/login" color="secondary">
                Already have an account?
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
