import express from "express";
import { ProductController } from "../controllers/productController.js";
import {
  validateProductId,
  validateCreateProduct,
  validateUpdateProduct,
  validateQueryParams
} from "../middlewares/productValidation.js";

const router = express.Router();
const productController = new ProductController();

// GET /products - Get all products with optional filtering
router.get("/", validateQueryParams, productController.getAllProducts.bind(productController));

// GET /products/:id - Get product by ID
router.get("/:id", validateProductId, productController.getProductById.bind(productController));

// POST /products - Create new product
router.post("/", validateCreateProduct, productController.createProduct.bind(productController));

// PUT /products/:id - Update product by ID
router.put("/:id", validateProductId, validateUpdateProduct, productController.updateProduct.bind(productController));

// DELETE /products/:id - Delete product by ID
router.delete("/:id", validateProductId, productController.deleteProduct.bind(productController));

export default router;
