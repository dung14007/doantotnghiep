import express from "express";
import Product from "../models/Product.js";

const router = express.Router();


// ✅ GIẢM TỒN KHO SAU KHI THANH TOÁN
router.put("/reduce-stock", async (req, res) => {
  try {
    const { cart } = req.body;

    if (!cart || !Array.isArray(cart)) {
      return res.status(400).json({ message: "Cart không hợp lệ" });
    }

    for (const item of cart) {
      const product = await Product.findById(item._id);

      if (!product) continue;

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Sản phẩm "${product.name}" không đủ tồn kho!`,
        });
      }

      product.stock -= item.quantity;
      await product.save();
    }

    res.json({ message: "Cập nhật tồn kho thành công!" });
  } catch (error) {
    console.error("Lỗi giảm tồn kho:", error);
    res.status(500).json({ message: error.message });
  }
});


// ✅ Lấy tất cả sản phẩm
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


// ✅ Thêm sản phẩm
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


// ✅ Xoá sản phẩm
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xoá sản phẩm" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


// ✅ Sửa sản phẩm
router.put("/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

export default router;
