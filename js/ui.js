// js/ui.js

import { deleteData, updateData, deleteAll } from './app.js';

const tBody = document.querySelector("#tBody");
const deleteAllBtnContainer = document.getElementById("deleteAll");

export const DOMElements = {
  title: document.getElementById("title"),
  price: document.getElementById("price"),
  taxes: document.getElementById("taxes"),
  ads: document.getElementById("ads"),
  discount: document.getElementById("discount"),
  total: document.getElementById("total"),
  count: document.getElementById("count"),
  category: document.getElementById("category"),
  submit: document.getElementById("submit"),
  search: document.getElementById("search"),
  tBody: tBody,
  deleteAllBtnContainer: deleteAllBtnContainer,
};

export const getTotal = () => {
  if (DOMElements.price.value != "") {
    let result = +DOMElements.price.value + +DOMElements.taxes.value + +DOMElements.ads.value - +DOMElements.discount.value;
    DOMElements.total.innerHTML = result;
    DOMElements.total.style.background = "#040";
  } else {
    DOMElements.total.innerHTML = "";
    DOMElements.total.style.background = "#a00d02";
  }
};

export const showData = (products) => {
  getTotal();
  const lang = document.documentElement.lang;
  const updateText = lang === 'ar' ? 'تحديث' : 'Update';
  const deleteText = lang === 'ar' ? 'حذف' : 'Delete';

  const fragment = document.createDocumentFragment();
  products.forEach((product, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${i + 1}</td>
        <td>${product.title}</td>
        <td>${product.price}</td>
        <td>${product.taxes}</td>
        <td>${product.ads}</td>
        <td>${product.discount}</td>
        <td>${product.total}</td>
        <td>${product.category}</td>
        <td><button class="update-btn" data-index="${i}">${updateText}</button></td>
        <td><button class="delete-btn" data-index="${i}">${deleteText}</button></td>
    `;
    fragment.appendChild(tr);
  });

  tBody.innerHTML = ""; // Clear existing rows
  tBody.appendChild(fragment);

  if (products.length > 0) {
    const deleteAllText = lang === 'ar' ? `حذف الكل (${products.length})` : `Delete All (${products.length})`;
    deleteAllBtnContainer.innerHTML = `<button id="delete-all-btn">${deleteAllText}</button>`;
    document.getElementById('delete-all-btn').onclick = deleteAll;
  } else {
    deleteAllBtnContainer.innerHTML = '';
  }

  // Add event listeners for update and delete buttons
  document.querySelectorAll('.update-btn').forEach(btn => {
    btn.addEventListener('click', (e) => updateData(e.target.dataset.index));
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => deleteData(e.target.dataset.index));
  });
};

export const clearInputs = () => {
  DOMElements.title.value = "";
  DOMElements.price.value = "";
  DOMElements.taxes.value = "";
  DOMElements.ads.value = "";
  DOMElements.discount.value = "";
  DOMElements.total.innerHTML = "";
  DOMElements.count.value = "";
  DOMElements.category.value = "";
};

export const prepareUpdate = (product) => {
    DOMElements.title.value = product.title;
    DOMElements.price.value = product.price;
    DOMElements.taxes.value = product.taxes;
    DOMElements.ads.value = product.ads;
    DOMElements.discount.value = product.discount;
    getTotal();
    DOMElements.count.style.display = "none";
    DOMElements.category.value = product.category;
    DOMElements.submit.innerHTML = "Update";
    scroll({
        top: 0,
        behavior: "smooth",
    });
};
