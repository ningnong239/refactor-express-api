import { ProductService } from "../services/productService.js";

export class ProductController {
  constructor() {
    this.productService = new ProductService();
  }

  async getAllProducts(req, res) {
    try {
      const { keywords, category } = req.query;
      const filters = { keywords, category };

      const result = await this.productService.getAllProducts(filters);
      
      if (result.success) {
        return res.status(200).json({
          success: true,
          data: result.data,
          count: result.count
        });
      } else {
        return res.status(500).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Internal server error: ${error.message}`
      });
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const result = await this.productService.getProductById(id);
      
      if (result.success) {
        return res.status(200).json({
          success: true,
          data: result.data
        });
      } else {
        const statusCode = result.message === "Product not found" ? 404 : 500;
        return res.status(statusCode).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Internal server error: ${error.message}`
      });
    }
  }

  async createProduct(req, res) {
    try {
      const productData = req.body;
      const result = await this.productService.createProduct(productData);
      
      if (result.success) {
        return res.status(201).json({
          success: true,
          data: result.data,
          message: result.message
        });
      } else {
        const statusCode = result.message.includes("required") ? 400 : 500;
        return res.status(statusCode).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Internal server error: ${error.message}`
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const result = await this.productService.updateProduct(id, updateData);
      
      if (result.success) {
        return res.status(200).json({
          success: true,
          data: result.data,
          message: result.message
        });
      } else {
        const statusCode = result.message === "Product not found" ? 404 : 
                          result.message.includes("required") ? 400 : 500;
        return res.status(statusCode).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Internal server error: ${error.message}`
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const result = await this.productService.deleteProduct(id);
      
      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message
        });
      } else {
        const statusCode = result.message === "Product not found" ? 404 : 500;
        return res.status(statusCode).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Internal server error: ${error.message}`
      });
    }
  }
}
