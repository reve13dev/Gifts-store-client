import { gql } from "@apollo/client";

export const ME_QUERY = gql`
  query Me {
    me {
      id
      username
      name
      isAdmin
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($username: String!, $password: String!) {
    login(username: $username, password: $password) {
      accessToken
      error
      user {
        id
        username
        name
        isAdmin
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($username: String!, $password: String!, $name: String) {
    register(username: $username, password: $password, name: $name) {
      accessToken
      error
      user {
        id
        username
        name
        isAdmin
      }
    }
  }
`;

export const UPDATE_ME_MUTATION = gql`
  mutation UpdateMe($username: String!, $password: String!, $currentPassword: String!, $name: String) {
    updateMe(
      username: $username
      password: $password
      currentPassword: $currentPassword
      name: $name
    ) {
      error
      user {
        id
        username
        name
        isAdmin
      }
    }
  }
`;

export const SHOP_PRODUCTS_QUERY = gql`
  query ShopProducts($basis: String, $search: String) {
    shopProducts(basis: $basis, search: $search) {
      id
      name
      price
      quantity
      manufacturingDate
      categoryId
    }
  }
`;

export const CART_QUERY = gql`
  query Cart {
    cart {
      items {
        productId
        name
        quantity
        unitPrice
        lineTotal
      }
      total
    }
  }
`;

export const ADD_CART_ITEM_MUTATION = gql`
  mutation AddCartItem($productId: Int!, $quantity: Int!) {
    addCartItem(productId: $productId, quantity: $quantity) {
      ok
      error
    }
  }
`;

export const REMOVE_CART_ITEM_MUTATION = gql`
  mutation RemoveCartItem($productId: Int!) {
    removeCartItem(productId: $productId) {
      ok
      error
    }
  }
`;

export const CHECKOUT_MUTATION = gql`
  mutation Checkout {
    checkout {
      status
      error
    }
  }
`;

export const ORDERS_QUERY = gql`
  query Orders {
    orders {
      paymentId
      amount
      paymentDateTime
      orders {
        productId
        quantity
        price
        datetime
      }
    }
  }
`;

export const ADMIN_CATEGORY_MAP_QUERY = gql`
  query AdminCategoryMap {
    adminCategoryMap
    adminProducts {
      id
      name
      price
      quantity
      manufacturingDate
      categoryId
    }
  }
`;

export const CREATE_CATEGORY_MUTATION = gql`
  mutation CreateCategory($cName: String!) {
    createCategory(cName: $cName) {
      categoryName
      status
      error
    }
  }
`;

export const UPDATE_CATEGORY_MUTATION = gql`
  mutation UpdateCategory($id: ID!, $cName: String!) {
    updateCategory(id: $id, cName: $cName) {
      categoryName
      status
      error
    }
  }
`;

export const DELETE_CATEGORY_MUTATION = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id) {
      status
      error
    }
  }
`;

export const CREATE_PRODUCT_MUTATION = gql`
  mutation CreateProduct(
    $productName: String!
    $price: String!
    $quantity: String!
    $manufacturingDate: String!
    $categoryId: String!
  ) {
    createProduct(
      productName: $productName
      price: $price
      quantity: $quantity
      manufacturingDate: $manufacturingDate
      categoryId: $categoryId
    ) {
      productName
      status
      error
    }
  }
`;

export const UPDATE_PRODUCT_MUTATION = gql`
  mutation UpdateProduct(
    $id: ID!
    $productName: String!
    $price: String!
    $quantity: String!
    $manufacturingDate: String!
    $categoryId: String!
  ) {
    updateProduct(
      id: $id
      productName: $productName
      price: $price
      quantity: $quantity
      manufacturingDate: $manufacturingDate
      categoryId: $categoryId
    ) {
      productName
      status
      error
    }
  }
`;

export const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id) {
      status
      error
    }
  }
`;
