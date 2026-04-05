import { useQuery } from "@apollo/client/react";
import { ORDERS_QUERY } from "../graphql/operations";
import { clientErrorMessage, mapOrder } from "../utils/gql";
import OrdersView from "../views/orders/OrdersView";

export default function Orders() {
  const { data, error: qError } = useQuery(ORDERS_QUERY);
  const orders = (data?.orders || []).map(mapOrder);
  const error = qError ? clientErrorMessage(qError) : "";

  return <OrdersView orders={orders} error={error} />;
}
