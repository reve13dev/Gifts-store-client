import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from "@apollo/client";

// Dev: leave unset so uri is "/api/graphql" (Vite proxy). Production: set VITE_API_URL to the API origin, e.g. https://grocery-api.onrender.com (no trailing slash).
const base = import.meta.env.VITE_API_URL || "";
if (import.meta.env.PROD && !base) {
  console.warn(
    "VITE_API_URL is not set. GraphQL requests will go to the frontend origin and fail. Set VITE_API_URL in your host (e.g. Vercel) to your Rails API base URL."
  );
}

const httpLink = new HttpLink({
  uri: `${base}/api/graphql`,
});

const authLink = new ApolloLink((operation, forward) => {
  const token = localStorage.getItem("token");
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }));
  return forward(operation);
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { fetchPolicy: "network-only" },
    query: { fetchPolicy: "network-only" },
  },
});
