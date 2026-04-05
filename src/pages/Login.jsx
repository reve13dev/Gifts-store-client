import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../models/useAuth";
import { clientErrorMessage } from "../utils/gql";
import LoginView from "../views/auth/LoginView";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const u = await login(username, password);
      navigate(u.is_admin ? "/admin" : "/");
    } catch (err) {
      setError(clientErrorMessage(err, "Login failed"));
    }
  }

  return (
    <LoginView
      username={username}
      password={password}
      error={error}
      onUsernameChange={setUsername}
      onPasswordChange={setPassword}
      onSubmit={onSubmit}
    />
  );
}
