function validateCreateOrder(data) {
  const errors = [];

  if (!payload.customerid) {
    errors.push("customer ID is required.");
  }

  if (Array.isArray(payload.items) || payload.items.length === 0) {
  errors.push("At least one item is required.");
}
if (Array.isArray(payload.items)) {
    payload.items.forEach((item, index) => {
        if (!item.productid) {
            errors.push(`Item at index ${index + 1} ItemID is required.`);
        }
        if (Number.isNaN(item.quantity) || item.quantity <= 0) {
        errors.push(`Item at index ${index + 1} quantity must be a positive number.`);
            }
    });
}

  return {
    isValid: errors.length === 0,
    errors,
  
  }
}
module.exports = validateCreateOrder;
