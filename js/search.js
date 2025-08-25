// js/search.js

import { DOMElements, showData } from './ui.js';
import { debounce } from './utils.js';

let searchMood = 'title';

const getSearchMood = (id) => {
    const lang = document.documentElement.lang;
    searchMood = (id === "searchTitle") ? "title" : "category";

    if (lang === 'ar') {
        const placeholderText = (searchMood === 'title') ? 'البحث بالعنوان' : 'البحث بالفئة';
        DOMElements.search.placeholder = placeholderText;
    } else {
        DOMElements.search.placeholder = "Search By " + searchMood.charAt(0).toUpperCase() + searchMood.slice(1);
    }

    DOMElements.search.focus();
    DOMElements.search.value = "";
    // We need access to the full product list to reset the view.
    // This will be passed in from app.js.
};

const searchData = (value, products) => {
    const lowerCaseValue = value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product[searchMood].toLowerCase().includes(lowerCaseValue)
    );
    showData(filteredProducts);
};

export const initSearch = (products) => {
    DOMElements.search.addEventListener('keyup', debounce((e) => searchData(e.target.value, products), 300));

    document.querySelector('.btnSearch').addEventListener('click', (e) => {
        if(e.target.tagName === 'BUTTON'){
            getSearchMood(e.target.id);
            showData(products); // Reset view after changing mood
        }
    });
};
