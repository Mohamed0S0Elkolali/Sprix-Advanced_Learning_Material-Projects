import { verifyInputs } from "./productManagerLogic.js";
import {
	clearProductsFromStorage,
	loadProductsFromStorage,
	saveProductsToStorage,
} from "./storage.js";
import { renderProducts } from "./renderProducts.js";

export const initializeProductManager = ({
	productNameInput,
	productPriceInput,
	productQuantityInput,
	addProductButton,
	resetProductsButton,
	productListElement,
	messageElement,
}) => {
	let products = [];
	let productNumber = Math.round(Math.random() * 1000);
	let editingProductId = null;

	const showMessage = (text, color = "red") => {
		messageElement.textContent = text;
		messageElement.style.color = color;
	};

	const resetForm = () => {
		productNameInput.value = "";
		productPriceInput.value = "";
		productQuantityInput.value = "";
	};

	const saveAndRender = () => {
		saveProductsToStorage(products);
		renderProducts(products, productListElement, startEdit, deleteProduct);
	};

	const startEdit = (id) => {
		const product = products.find((item) => item.id === id);
		if (!product) return;

		productNameInput.value = product.name;
		productPriceInput.value = product.price;
		productQuantityInput.value = product.quantity;
		editingProductId = id;
		addProductButton.textContent = "Update";
		showMessage("Editing product...", "#4b0082");
	};

	const deleteProduct = (id) => {
		products = products.filter((item) => item.id !== id);
		saveAndRender();
	};

	const createProduct = (validation) => ({
		id: productNumber,
		name: validation.name,
		price: validation.price,
		quantity: validation.quantity,
		totalPrice: validation.price * validation.quantity,
	});

	const addOrUpdateProduct = () => {
		const validation = verifyInputs(
			productNameInput.value,
			productPriceInput.value,
			productQuantityInput.value,
		);

		if (!validation.isValid) {
			showMessage(validation.message);
			return;
		}

		if (editingProductId !== null) {
			products = products.map((product) =>
				product.id === editingProductId
					? {
							...product,
							name: validation.name,
							price: validation.price,
							quantity: validation.quantity,
							totalPrice: validation.price * validation.quantity,
						}
					: product,
			);
			editingProductId = null;
			addProductButton.textContent = "Add";
			showMessage("Product updated successfully.", "green");
		} else {
			products.push(createProduct(validation));
			productNumber += 1;
			showMessage("Product added successfully.", "green");
		}

		saveAndRender();
		resetForm();
	};

	const resetProducts = () => {
		products = [];
		productNumber = Math.round(Math.random() * 1000);
		editingProductId = null;
		addProductButton.textContent = "Add";
		clearProductsFromStorage();
		renderProducts(products, productListElement, startEdit, deleteProduct);
		showMessage("Products reset.", "#4b0082");
		resetForm();
	};

	addProductButton.addEventListener("click", addOrUpdateProduct);
	resetProductsButton.addEventListener("click", resetProducts);

	const savedProducts = loadProductsFromStorage();
	products = savedProducts;
	if (products.length > 0) {
		productNumber = Math.max(...products.map((product) => product.id)) + 1;
	}

	saveAndRender();
};
