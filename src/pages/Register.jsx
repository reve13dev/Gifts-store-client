import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../models/useAuth";
import { clientErrorMessage } from "../utils/gql";
import RegisterView from "../views/auth/RegisterView";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await register(username, password, name);
      navigate("/");
    } catch (err) {
      setError(clientErrorMessage(err, "Registration failed"));
    }
  }

  return (
    <RegisterView
      name={name}
      username={username}
      password={password}
      error={error}
      onNameChange={setName}
      onUsernameChange={setUsername}
      onPasswordChange={setPassword}
      onSubmit={onSubmit}
    />
  );
}
