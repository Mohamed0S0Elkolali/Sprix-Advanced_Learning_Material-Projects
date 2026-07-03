const createProductCard = (product, onEdit, onDelete) => {
	const productCard = document.createElement("section");
	productCard.className = "product";
	productCard.innerHTML = `
		<h3>Product Name: ${product.name}</h3>
		<p>Product Price: ${product.price}$</p>
		<p>Product Quantity: ${product.quantity}</p>
		<p>Total Price: ${product.totalPrice}$</p>
		<button class="editBtn" data-id="${product.id}">Edit</button>
		<button class="deleteBtn" data-id="${product.id}">Delete</button>
	`;

	productCard
		.querySelector(".editBtn")
		.addEventListener("click", () => onEdit(product.id));
	productCard
		.querySelector(".deleteBtn")
		.addEventListener("click", () => onDelete(product.id));

	return productCard;
};

export const renderProducts = (
	products,
	productListElement,
	onEdit,
	onDelete,
) => {
	productListElement.innerHTML = "";
	const cards = products.map((product) =>
		createProductCard(product, onEdit, onDelete),
	);
	productListElement.append(...cards);
};
