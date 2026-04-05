import { useMutation, useQuery } from "@apollo/client/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CART_QUERY, CHECKOUT_MUTATION, REMOVE_CART_ITEM_MUTATION } from "../graphql/operations";
import { clientErrorMessage, mapCartItem, throwIfMutationError } from "../utils/gql";
import CartView from "../views/shop/CartView";

export default function Cart() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const { data, refetch } = useQuery(CART_QUERY);
  const [removeMut] = useMutation(REMOVE_CART_ITEM_MUTATION);
  const [checkoutMut] = useMutation(CHECKOUT_MUTATION);

  const cartData = data?.cart;
  const items = (cartData?.items || []).map(mapCartItem);
  const total = cartData?.total ?? 0;

  async function run(fn) {
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(clientErrorMessage(e));
    }
  }

  async function remove(productId) {
    return run(async () => {
      const { data: d } = await removeMut({ variables: { productId } });
      throwIfMutationError(d, "removeCartItem");
      await refetch();
    });
  }

  async function checkout() {
    return run(async () => {
      const { data: d } = await checkoutMut();
      throwIfMutationError(d, "checkout");
      await refetch();
      navigate("/orders");
    });
  }

  return (
    <CartView items={items} total={total} error={error} onRemove={remove} onCheckout={checkout} />
  );
}
