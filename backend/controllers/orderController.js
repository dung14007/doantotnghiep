import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Lấy tất cả đơn hàng (dành cho admin)
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Lỗi getOrders:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
export const getRevenue = async (req, res) => {
  try {
    const orders = await Order.find({}); // Lấy tất cả đơn hàng

    // Chỉ tính các đơn đã thanh toán (hoặc status: "completed")
    const revenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    res.json({ revenue, count: orders.length });
  } catch (err) {
    console.error("Lỗi getRevenue:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
// Checkout / tạo đơn hàng
export const checkoutOrder = async (req, res) => {
  try {
    const { userId, userName, cart } = req.body;

    if (!cart || cart.length === 0) {
      return res.status(400).json({ message: "Giỏ hàng trống" });
    }
    if (!userId || !userName) {
      return res.status(400).json({ message: "Thiếu thông tin người dùng" });
    }

    // Kiểm tra tồn kho
    for (const item of cart) {
      const product = await Product.findById(item._id);
      if (!product) {
        return res.status(404).json({ message: `Sản phẩm không tồn tại: ${item.name}` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Sản phẩm ${item.name} không đủ tồn kho` });
      }
    }

    // Giảm tồn kho
    for (const item of cart) {
      const product = await Product.findById(item._id);
      product.stock -= item.quantity;
      await product.save();
    }

    // Tính tổng tiền
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Tạo đơn hàng
    const newOrder = await Order.create({
      userId,
      customerName: userName,
      items: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      totalPrice,
      status: "pending",
    });

    res.status(201).json({ message: "Thanh toán thành công", order: newOrder });
  } catch (err) {
    console.error("Lỗi checkoutOrder:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
