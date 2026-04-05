import { useMutation, useQuery } from "@apollo/client/react";
import { useState } from "react";
import { ADD_CART_ITEM_MUTATION, SHOP_PRODUCTS_QUERY } from "../graphql/operations";
import { useAuth } from "../models/useAuth";
import { clientErrorMessage, mapProduct, throwIfMutationError } from "../utils/gql";
import HomeView from "../views/shop/HomeView";

export default function Home() {
  const { user } = useAuth();
  const [basis, setBasis] = useState("name");
  const [search, setSearch] = useState("");
  const [appliedBasis, setAppliedBasis] = useState("name");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [cartError, setCartError] = useState("");

  const { data, loading, error: queryError } = useQuery(SHOP_PRODUCTS_QUERY, {
    variables: {
      basis: appliedSearch.trim() ? appliedBasis : null,
      search: appliedSearch.trim() || null,
    },
    fetchPolicy: "network-only",
    skip: !user,
  });

  const [addToCartMutation] = useMutation(ADD_CART_ITEM_MUTATION);

  const products = (data?.shopProducts || []).map(mapProduct);
  const loadError = queryError ? clientErrorMessage(queryError) : "";
  const error = cartError || loadError;

  async function addToCart(productId, quantity) {
    setCartError("");
    try {
      const { data: d } = await addToCartMutation({
        variables: { productId: Number(productId), quantity: Number(quantity) },
      });
      throwIfMutationError(d, "addCartItem");
    } catch (e) {
      setCartError(clientErrorMessage(e, "Failed to add to cart"));
    }
  }

  function applySearch() {
    setAppliedBasis(basis);
    setAppliedSearch(search);
  }

  if (!user) return null;

  return (
    <HomeView
      greetingName={user.name || user.username}
      basis={basis}
      search={search}
      onBasisChange={setBasis}
      onSearchChange={setSearch}
      onApplySearch={applySearch}
      products={products}
      loading={loading}
      error={error}
      onAddToCart={addToCart}
    />
  );
}
