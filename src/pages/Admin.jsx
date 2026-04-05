import { useMutation, useQuery } from "@apollo/client/react";
import { useCallback, useState } from "react";
import {
  ADMIN_CATEGORY_MAP_QUERY,
  CREATE_CATEGORY_MUTATION,
  CREATE_PRODUCT_MUTATION,
  DELETE_CATEGORY_MUTATION,
  DELETE_PRODUCT_MUTATION,
  UPDATE_CATEGORY_MUTATION,
  UPDATE_PRODUCT_MUTATION,
} from "../graphql/operations";
import { clientErrorMessage, mapProduct, throwIfMutationError } from "../utils/gql";
import AdminCatalogView from "../views/admin/AdminCatalogView";

export default function Admin() {
  const [actionError, setActionError] = useState("");

  const { data, loading, error, refetch } = useQuery(ADMIN_CATEGORY_MAP_QUERY);

  const [createCat] = useMutation(CREATE_CATEGORY_MUTATION);
  const [updateCat] = useMutation(UPDATE_CATEGORY_MUTATION);
  const [deleteCat] = useMutation(DELETE_CATEGORY_MUTATION);
  const [createProd] = useMutation(CREATE_PRODUCT_MUTATION);
  const [updateProd] = useMutation(UPDATE_PRODUCT_MUTATION);
  const [deleteProd] = useMutation(DELETE_PRODUCT_MUTATION);

  const categoryRecord = data?.adminCategoryMap ?? null;
  const products = (data?.adminProducts || []).map(mapProduct);

  const load = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const run = async (fn) => {
    setActionError("");
    try {
      await fn();
      await load();
    } catch (e) {
      setActionError(clientErrorMessage(e));
      throw e;
    }
  };

  const onCreateCategory = (name) =>
    run(async () => {
      const { data: d } = await createCat({ variables: { cName: name } });
      throwIfMutationError(d, "createCategory");
    });

  const onUpdateCategory = (id, name) =>
    run(async () => {
      const { data: d } = await updateCat({ variables: { id: String(id), cName: name } });
      throwIfMutationError(d, "updateCategory");
    });

  const onDeleteCategory = (id) => {
    if (!window.confirm(`Delete category ${id}? Products in this category are soft-deleted too.`)) return;
    return run(async () => {
      const { data: d } = await deleteCat({ variables: { id: String(id) } });
      throwIfMutationError(d, "deleteCategory");
    });
  };

  const onCreateProduct = (d) =>
    run(async () => {
      const { data: res } = await createProd({
        variables: {
          productName: d.product_name,
          price: String(d.price),
          quantity: String(d.quantity),
          manufacturingDate: d.manufacturing_date,
          categoryId: String(d.category_id),
        },
      });
      throwIfMutationError(res, "createProduct");
    });

  const onUpdateProduct = (id, d) =>
    run(async () => {
      const { data: res } = await updateProd({
        variables: {
          id: String(id),
          productName: d.product_name,
          price: String(d.price),
          quantity: String(d.quantity),
          manufacturingDate: d.manufacturing_date,
          categoryId: String(d.category_id),
        },
      });
      throwIfMutationError(res, "updateProduct");
    });

  const onDeleteProduct = (id) => {
    if (!window.confirm(`Delete product ${id}?`)) return;
    return run(async () => {
      const { data: d } = await deleteProd({ variables: { id: String(id) } });
      throwIfMutationError(d, "deleteProduct");
    });
  };

  const loadError = error ? clientErrorMessage(error) : "";

  return (
    <AdminCatalogView
      categoryRecord={categoryRecord}
      products={products}
      loading={loading}
      error={loadError}
      actionError={actionError}
      onClearActionError={() => setActionError("")}
      onCreateCategory={onCreateCategory}
      onUpdateCategory={onUpdateCategory}
      onDeleteCategory={onDeleteCategory}
      onCreateProduct={onCreateProduct}
      onUpdateProduct={onUpdateProduct}
      onDeleteProduct={onDeleteProduct}
    />
  );
}
