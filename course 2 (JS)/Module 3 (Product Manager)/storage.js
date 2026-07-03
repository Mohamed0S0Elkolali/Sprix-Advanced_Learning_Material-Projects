const PRODUCTS_KEY = "products";

export const saveProductsToStorage = (products) => {
	localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const loadProductsFromStorage = () => {
	const savedProducts = localStorage.getItem(PRODUCTS_KEY);
	if (!savedProducts) return [];

	try {
		const parsedProducts = JSON.parse(savedProducts);
		return Array.isArray(parsedProducts) ? parsedProducts : [];
	} catch {
		return [];
	}
};

export const clearProductsFromStorage = () => {
	localStorage.removeItem(PRODUCTS_KEY);
};
