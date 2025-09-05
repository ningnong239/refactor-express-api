import { ProductRepository } from "../repositories/productRepository.js";

export class ProductService {
  constructor() {
    this.productRepository = new ProductRepository();
  }

  async getAllProducts(filters = {}) {
    try {
      const { keywords, category } = filters;
      const query = {};

      // Build query based on filters
      if (keywords) {
        query.name = new RegExp(keywords, "i");
      }
      if (category) {
        query.category = new RegExp(category, "i");
      }

      const products = await this.productRepository.findAll(query);
      return {
        success: true,
        data: products,
        count: products.length
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getProductById(id) {
    try {
      if (!id) {
        return {
          success: false,
          message: "Product ID is required"
        };
      }

      const product = await this.productRepository.findById(id);
      
      if (!product) {
        return {
          success: false,
          message: "Product not found"
        };
      }

      return {
        success: true,
        data: product
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async createProduct(productData) {
    try {
      // Validate required fields
      if (!productData.name || !productData.category) {
        return {
          success: false,
          message: "Name and category are required fields"
        };
      }

      const newProduct = await this.productRepository.create(productData);
      
      return {
        success: true,
        data: newProduct,
        message: `Product with ID ${newProduct.id} has been created successfully`
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async updateProduct(id, updateData) {
    try {
      if (!id) {
        return {
          success: false,
          message: "Product ID is required"
        };
      }

      const updatedProduct = await this.productRepository.updateById(id, updateData);
      
      if (!updatedProduct) {
        return {
          success: false,
          message: "Product not found"
        };
      }

      return {
        success: true,
        data: updatedProduct,
        message: `Product with ID ${id} has been updated successfully`
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async deleteProduct(id) {
    try {
      if (!id) {
        return {
          success: false,
          message: "Product ID is required"
        };
      }

      const deleted = await this.productRepository.deleteById(id);
      
      if (!deleted) {
        return {
          success: false,
          message: "Product not found"
        };
      }

      return {
        success: true,
        message: `Product with ID ${id} has been deleted successfully`
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }
}
