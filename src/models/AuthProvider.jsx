import { useApolloClient } from "@apollo/client/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LOGIN_MUTATION, ME_QUERY, REGISTER_MUTATION } from "../graphql/operations";
import { throwIfMutationError } from "../utils/gql";
import { AuthContext } from "./authContext";

function gqlUserToApp(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    name: u.name,
    is_admin: u.isAdmin,
  };
}

export function AuthProvider({ children }) {
  const client = useApolloClient();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await client.query({ query: ME_QUERY, fetchPolicy: "network-only" });
      setUser(gqlUserToApp(data.me));
      if (!data.me) {
        localStorage.removeItem("token");
      }
    } catch {
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(
    async (username, password) => {
      const { data } = await client.mutate({
        mutation: LOGIN_MUTATION,
        variables: { username, password },
      });
      if (data.login.error) {
        throw new Error(data.login.error);
      }
      localStorage.setItem("token", data.login.accessToken);
      const u = gqlUserToApp(data.login.user);
      setUser(u);
      return u;
    },
    [client]
  );

  const register = useCallback(
    async (username, password, name) => {
      const { data } = await client.mutate({
        mutation: REGISTER_MUTATION,
        variables: { username, password, name: name || null },
      });
      throwIfMutationError(data, "register");
      localStorage.setItem("token", data.register.accessToken);
      const u = gqlUserToApp(data.register.user);
      setUser(u);
      return u;
    },
    [client]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
    void client.clearStore();
  }, [client]);

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      refresh,
      setUser,
    }),
    [user, loading, login, register, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
