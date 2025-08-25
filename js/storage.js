// js/storage.js

export const getProducts = () => {
  return localStorage.products ? JSON.parse(localStorage.products) : [];
};

export const saveProducts = (products) => {
  localStorage.setItem("products", JSON.stringify(products));
};
