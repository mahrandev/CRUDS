// js/app.js

import { getProducts, saveProducts } from './storage.js';
import { DOMElements, getTotal, showData, clearInputs, prepareUpdate } from './ui.js';
import { initTheme } from './theme.js';
import { initSearch } from './search.js';

let dataProducts = getProducts();
let mood = "create";
let tmp;

// Main Create/Update Logic
const handleSubmit = () => {
  const newProduct = {
    title: DOMElements.title.value.toLowerCase(),
    price: DOMElements.price.value,
    taxes: DOMElements.taxes.value,
    ads: DOMElements.ads.value,
    discount: DOMElements.discount.value,
    total: DOMElements.total.innerHTML,
    count: DOMElements.count.value,
    category: DOMElements.category.value.toLowerCase(),
  };

  if (DOMElements.title.value && DOMElements.price.value && DOMElements.category.value && newProduct.count < 100) {
    if (mood === "create") {
        if (newProduct.count > 1) {
            for (let i = 0; i < newProduct.count; i++) {
                dataProducts.push(newProduct);
            }
        } else {
            dataProducts.push(newProduct);
        }
    } else {
      dataProducts[tmp] = newProduct;
      mood = "create";
      DOMElements.submit.innerHTML = "Create";
      DOMElements.count.style.display = "block";
    }
    clearInputs();
  } else {
      console.error("Please fill all required fields and ensure count is less than 100.");
      return;
  }

  saveProducts(dataProducts);
  showData(dataProducts);
};

// Delete single item
export const deleteData = (i) => {
  dataProducts.splice(i, 1);
  saveProducts(dataProducts);
  showData(dataProducts);
};

// Delete all items
export const deleteAll = () => {
  dataProducts = [];
  saveProducts(dataProducts);
  showData(dataProducts);
};

// Prepare for update
export const updateData = (i) => {
  const product = dataProducts[i];
  prepareUpdate(product);
  mood = "update";
  tmp = i;
};

// Event Listeners
const addEventListeners = () => {
    DOMElements.price.addEventListener('keyup', getTotal);
    DOMElements.taxes.addEventListener('keyup', getTotal);
    DOMElements.ads.addEventListener('keyup', getTotal);
    DOMElements.discount.addEventListener('keyup', getTotal);
    DOMElements.submit.addEventListener('click', handleSubmit);
};

// Initialize App
const init = () => {
  addEventListeners();
  initTheme();
  initSearch(dataProducts);
  showData(dataProducts);
};

// Run the app
init();
