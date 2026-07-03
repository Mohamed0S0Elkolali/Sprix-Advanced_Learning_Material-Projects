const validationError = (message) => ({ isValid: false, message });

export function verifyInputs(name, price, quantity) {
	const rawName = String(name ?? "");
	const rawPrice = String(price ?? "");
	const rawQuantity = String(quantity ?? "");

	if (rawName === "" || rawPrice === "" || rawQuantity === "") {
		return validationError("Please fill in all fields.");
	}

	const parsedPrice = Number(rawPrice);
	const parsedQuantity = Number(rawQuantity);

	if (Number.isNaN(parsedPrice) || Number.isNaN(parsedQuantity)) {
		return validationError("Please fill in all fields with valid values.");
	}

	if (parsedPrice < 0 || parsedQuantity < 0) {
		return validationError("Price and quantity must be positive numbers.");
	}

	if (rawName.length < 2) {
		return validationError("Product name is too short.");
	}

	if (rawName.length > 50) {
		return validationError("Product name is too long.");
	}

	if (parsedPrice > 100000) {
		return validationError("Price is too big.");
	}

	if (parsedQuantity > 10000) {
		return validationError("Quantity is too much.");
	}

	return {
		isValid: true,
		name: rawName,
		price: parsedPrice,
		quantity: Math.trunc(parsedQuantity),
		message: "",
	};
}
