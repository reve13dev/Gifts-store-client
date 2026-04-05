import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { UPDATE_ME_MUTATION } from "../graphql/operations";
import { useAuth } from "../models/useAuth";
import { clientErrorMessage, throwIfMutationError } from "../utils/gql";
import ProfileView from "../views/profile/ProfileView";

function ProfileForm({ user, refresh }) {
  const [updateMe] = useMutation(UPDATE_ME_MUTATION);
  const [username, setUsername] = useState(user.username || "");
  const [name, setName] = useState(user.name || "");
  const [password, setPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setOk("");
    try {
      const { data } = await updateMe({
        variables: {
          username,
          name: name || null,
          password,
          currentPassword: currentPassword,
        },
      });
      throwIfMutationError(data, "updateMe");
      setOk("Saved.");
      await refresh();
    } catch (err) {
      setError(clientErrorMessage(err));
    }
  }

  return (
    <ProfileView
      username={username}
      name={name}
      password={password}
      currentPassword={currentPassword}
      error={error}
      ok={ok}
      onUsernameChange={setUsername}
      onNameChange={setName}
      onPasswordChange={setPassword}
      onCurrentPasswordChange={setCurrentPassword}
      onSubmit={onSubmit}
    />
  );
}

export default function Profile() {
  const { user, refresh } = useAuth();
  const formKey = `${user.username}|${user.name ?? ""}`;
  return <ProfileForm key={formKey} user={user} refresh={refresh} />;
}
