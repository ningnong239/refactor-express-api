import express from "express";
import cors from "cors";
import { client } from "./utils/db.js";
import productRoutes from "./routes/productRoute.js";

const init = async () => {
  await client.connect();
  const app = express();
  const port = 4001;

  // `cors` เป็น Middleware ที่ทำให้ Client ใดๆ ตามที่กำหนด
  // สามารถสร้าง Request มาหา Server เราได้
  // ในโค้ดบรรทัดล่างนี้คือให้ Client ไหนก็ได้สามารถสร้าง Request มาหา Server ได้
  app.use(cors());

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use("/products", productRoutes);

  // Health check endpoint
  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "Hello World! API is running",
      timestamp: new Date().toISOString()
    });
  });

  // 404 handler
  app.use("*", (req, res) => {
    res.status(404).json({
      success: false,
      message: "Route not found"
    });
  });

  // Error handling middleware
  app.use((error, req, res, next) => {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  });

  app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
  });
};

init();