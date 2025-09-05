import { db } from "../utils/db.js";
import { ObjectId } from "mongodb";

export class ProductRepository {
  constructor() {
    this.collection = db.collection("products");
  }

  async findAll(query = {}, limit = 10) {
    try {
      const products = await this.collection.find(query).limit(limit).toArray();
      return products;
    } catch (error) {
      throw new Error(`Database error in findAll: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const productId = new ObjectId(id);
      const product = await this.collection.findOne({ _id: productId });
      return product;
    } catch (error) {
      throw new Error(`Database error in findById: ${error.message}`);
    }
  }

  async create(productData) {
    try {
      const newProduct = { ...productData, created_at: new Date() };
      const result = await this.collection.insertOne(newProduct);
      return { id: result.insertedId, ...newProduct };
    } catch (error) {
      throw new Error(`Database error in create: ${error.message}`);
    }
  }

  async updateById(id, updateData) {
    try {
      const productId = new ObjectId(id);
      const updatedData = { ...updateData, modified_at: new Date() };
      
      const result = await this.collection.updateOne(
        { _id: productId },
        { $set: updatedData }
      );
      
      if (result.matchedCount === 0) {
        return null; // Product not found
      }
      
      return { id: productId, ...updatedData };
    } catch (error) {
      throw new Error(`Database error in updateById: ${error.message}`);
    }
  }

  async deleteById(id) {
    try {
      const productId = new ObjectId(id);
      const result = await this.collection.deleteOne({ _id: productId });
      
      if (result.deletedCount === 0) {
        return false; // Product not found
      }
      
      return true;
    } catch (error) {
      throw new Error(`Database error in deleteById: ${error.message}`);
    }
  }
}
