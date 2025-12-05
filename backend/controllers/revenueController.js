import Order from "../models/Order.js";

// Thống kê doanh thu & bán chạy
export const getRevenueStats = async (req, res) => {
  try {
    // 1. Doanh thu theo ngày
    const dailyRevenueAgg = await Order.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          total: { $sum: "$totalPrice" },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    const dailyRevenue = dailyRevenueAgg.map((item) => ({ date: item._id, total: item.total }));

    // 2. Khách mua nhiều nhất
    const customerRevenueAgg = await Order.aggregate([
      {
        $group: {
          _id: "$userId",
          userName: { $first: "$customerName" },
          orders: { $sum: 1 },
          total: { $sum: "$totalPrice" },
        },
      },
      { $sort: { total: -1 } },
    ]);
    const customerRevenue = customerRevenueAgg.map((item) => ({
      userId: item._id,
      userName: item.userName,
      orders: item.orders,
      total: item.total,
    }));

    // 3. Sản phẩm bán chạy nhất
    const productRevenueAgg = await Order.aggregate([
      { $unwind: "$items" }, // tách từng sản phẩm trong đơn
      {
        $group: {
          _id: "$items.productId",
          name: { $first: "$items.name" },
          quantitySold: { $sum: "$items.quantity" },
          totalRevenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
        },
      },
      { $sort: { quantitySold: -1 } }, // sắp xếp sản phẩm bán nhiều nhất
      { $limit: 10 }, // top 10 sản phẩm
    ]);

    const topProducts = productRevenueAgg.map((item) => ({
      productId: item._id,
      name: item.name,
      quantitySold: item.quantitySold,
      totalRevenue: item.totalRevenue,
    }));

    res.json({ dailyRevenue, customerRevenue, topProducts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
