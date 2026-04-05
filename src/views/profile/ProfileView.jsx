import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

export default function ProfileView({
  username,
  name,
  password,
  currentPassword,
  error,
  ok,
  onUsernameChange,
  onNameChange,
  onPasswordChange,
  onCurrentPasswordChange,
  onSubmit,
}) {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: "primary.main" }}>
        Profile
      </Typography>
      <Card
        variant="outlined"
        sx={{ maxWidth: 480, boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1), 0px 8px 16px rgba(0, 0, 0, 0.1)" }}
      >
        <CardContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {ok && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {ok}
            </Alert>
          )}
          <Box component="form" onSubmit={onSubmit}>
            <Stack spacing={2}>
              <TextField label="Username" value={username} onChange={(e) => onUsernameChange(e.target.value)} />
              <TextField label="Name" value={name} onChange={(e) => onNameChange(e.target.value)} />
              <TextField
                label="New password"
                type="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
              />
              <TextField
                label="Current password"
                type="password"
                value={currentPassword}
                onChange={(e) => onCurrentPasswordChange(e.target.value)}
                required
              />
              <Button type="submit" variant="contained" color="primary" size="large">
                Save
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
