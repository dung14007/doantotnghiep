import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { getOrders, checkoutOrder,getRevenue } from "../controllers/orderController.js";
const router = express.Router();



router.get("/", getOrders);
router.get("/revenue", getRevenue);
router.post("/checkout", checkoutOrder);
// Lấy tất cả đơn hàng
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server" });
  }
});
// Tạo đơn hàng (checkout)
router.post("/", async (req, res) => {
  try {
    const { userName, cart } = req.body;

    if (!cart || cart.length === 0) {
      return res.status(400).json({ message: "Giỏ hàng trống" });
    }

    if (!userName) {
      return res.status(400).json({ message: "Thiếu tên người dùng" });
    }

    // Kiểm tra tồn kho
    for (const item of cart) {
      const product = await Product.findById(item._id);
      if (!product) {
        return res.status(404).json({ message: `Không tìm thấy sản phẩm: ${item.name}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Sản phẩm ${item.name} không đủ tồn kho`,
        });
      }
    }

    // Giảm tồn kho
    for (const item of cart) {
      const product = await Product.findById(item._id);
      product.stock -= item.quantity;
      await product.save();
    }

    // Tính tổng tiền
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Tạo đơn hàng
    const newOrder = await Order.create({
      customerName: userName,
      items: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      totalPrice,
      status: "pending",
    });

    return res.status(201).json({
      message: "Thanh toán thành công",
      order: newOrder,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

export default router;
