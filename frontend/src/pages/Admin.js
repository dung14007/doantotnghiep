import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";
import ProductsAdmin from "./ProductsAdmin"; // CRUD sản phẩm
// Bạn có thể tạo thêm các file khác sau này: UsersAdmin.js, OrdersAdmin.js, StatsAdmin.js
import UsersAdmin from "./UsersAdmin";
import OrdersAdmin from "./OrdersAdmin";   // 👈 thêm vào
import RevenueAdmin from "./RevenueAdmin";

function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("products");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.isAdmin) {
      alert("Bạn không có quyền admin!");
      navigate("/");
    }
  }, [navigate]);

  const renderTab = () => {
    switch (activeTab) {
      case "products":
        return <ProductsAdmin />; // 👈 Hiển thị CRUD sản phẩm
      case "users":
  return <UsersAdmin />; // 👈 Gọi component quản lý người dùng

      case "orders":
        return <OrdersAdmin />;     // 👈 đổi thành component thật

      case "stats":
        return <RevenueAdmin />;
      default:
        return <h2>Chọn mục bên trái để xem</h2>;
    }
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li
            onClick={() => setActiveTab("products")}
            className={activeTab === "products" ? "active" : ""}
          >
            👕 Sản phẩm
          </li>
          <li
            onClick={() => setActiveTab("users")}
            className={activeTab === "users" ? "active" : ""}
          >
            👤 Người dùng
          </li>
          <li
            onClick={() => setActiveTab("orders")}
            className={activeTab === "orders" ? "active" : ""}
          >
            🛒 Đơn hàng
          </li>
          <li
            onClick={() => setActiveTab("stats")}
            className={activeTab === "stats" ? "active" : ""}
          >
            📊 Doanh thu
          </li>
        </ul>
      </aside>

      {/* Nội dung */}
      <main className="content">{renderTab()}</main>
    </div>
  );
}

export default Admin;
