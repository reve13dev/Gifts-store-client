function withFetchHint(msg) {
  if (msg === "Failed to fetch" || msg === "NetworkError when attempting to fetch resource.") {
    return `${msg} — start the Rails API (e.g. port 3000) and use “npm run dev” so /api is proxied, or set VITE_API_URL to the API base.`;
  }
  return msg;
}

/** Apollo errors, network failures, or plain Error from mutations / useQuery. */
export function clientErrorMessage(err, fallback = "Request failed") {
  if (!err) return fallback;
  if (typeof err === "string") return withFetchHint(err);
  const gql = err.graphQLErrors?.[0]?.message;
  if (gql) return gql;
  if (err.networkError) {
    return withFetchHint(err.networkError.message || fallback);
  }
  if (err.message) return withFetchHint(err.message);
  return fallback;
}

export function mapProduct(p) {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    quantity: p.quantity,
    manufacturing_date: p.manufacturingDate,
    category_id: p.categoryId,
  };
}

export function mapCartItem(i) {
  return {
    product_id: i.productId,
    name: i.name,
    quantity: i.quantity,
    unit_price: i.unitPrice,
    line_total: i.lineTotal,
  };
}

export function mapOrder(pay) {
  return {
    payment_id: pay.paymentId,
    amount: pay.amount,
    payment_date_time: pay.paymentDateTime,
    orders: (pay.orders || []).map((o) => ({
      product_id: o.productId,
      quantity: o.quantity,
      price: o.price,
      datetime: o.datetime,
    })),
  };
}

export function throwIfMutationError(data, fieldName) {
  const err = data?.[fieldName]?.error;
  if (err) {
    throw new Error(err);
  }
}
