import express from "express";
import { getRevenueStats } from "../controllers/revenueController.js";

const router = express.Router();

// Lấy thống kê tổng hợp: doanh thu theo ngày, khách mua nhiều, sản phẩm bán chạy
router.get("/stats", getRevenueStats);

export default router;
