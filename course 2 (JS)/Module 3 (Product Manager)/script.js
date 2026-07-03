import { initializeProductManager } from "./productManagerApp.js";

const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const productQuantityInput = document.getElementById("productQuantity");
const addProductButton = document.getElementById("addPrdctBtn");
const resetProductsButton = document.getElementById("resetPrdctsBtn");
const productListElement = document.getElementById("productList");
const messageElement = document.getElementById("tip");

initializeProductManager({
	productNameInput,
	productPriceInput,
	productQuantityInput,
	addProductButton,
	resetProductsButton,
	productListElement,
	messageElement,
});
