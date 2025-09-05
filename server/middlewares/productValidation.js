// Validation middleware for product operations

export const validateProductId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Product ID is required"
    });
  }

  // Check if ID is a valid MongoDB ObjectId format
  const objectIdRegex = /^[0-9a-fA-F]{24}$/;
  if (!objectIdRegex.test(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID format"
    });
  }

  next();
};

export const validateCreateProduct = (req, res, next) => {
  const { name, category, price, description } = req.body;
  const errors = [];

  // Required field validation
  if (!name || name.trim() === "") {
    errors.push("Name is required");
  }

  if (!category || category.trim() === "") {
    errors.push("Category is required");
  }

  // Optional field validation
  if (price !== undefined && (isNaN(price) || price < 0)) {
    errors.push("Price must be a positive number");
  }

  if (description && typeof description !== "string") {
    errors.push("Description must be a string");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors
    });
  }

  next();
};

export const validateUpdateProduct = (req, res, next) => {
  const { name, category, price, description } = req.body;
  const errors = [];

  // Check if at least one field is provided for update
  if (!name && !category && price === undefined && !description) {
    return res.status(400).json({
      success: false,
      message: "At least one field must be provided for update"
    });
  }

  // Validate provided fields
  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    errors.push("Name must be a non-empty string");
  }

  if (category !== undefined && (typeof category !== "string" || category.trim() === "")) {
    errors.push("Category must be a non-empty string");
  }

  if (price !== undefined && (isNaN(price) || price < 0)) {
    errors.push("Price must be a positive number");
  }

  if (description !== undefined && typeof description !== "string") {
    errors.push("Description must be a string");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors
    });
  }

  next();
};

export const validateQueryParams = (req, res, next) => {
  const { keywords, category } = req.query;

  // Validate keywords parameter
  if (keywords !== undefined && typeof keywords !== "string") {
    return res.status(400).json({
      success: false,
      message: "Keywords must be a string"
    });
  }

  // Validate category parameter
  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({
      success: false,
      message: "Category must be a string"
    });
  }

  next();
};
