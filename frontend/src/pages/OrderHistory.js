import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5000/api/orders/user/${user._id}`)
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, [user]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Bạn có chắc muốn hủy đơn này?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setOrders((prev) => prev.filter((order) => order._id !== orderId));
        alert("Đơn hàng đã được hủy!");
      } else {
        alert("Hủy đơn thất bại.");
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi hủy đơn.");
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "1000px", margin: "0 auto" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#1976d2",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
        onMouseEnter={(e) => (e.target.style.background = "#145ea8")}
        onMouseLeave={(e) => (e.target.style.background = "#1976d2")}
      >
        ← Quay về trang chủ
      </button>

      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#1976d2" }}>
        📦 Lịch sử mua hàng
      </h1>

      {orders.length === 0 ? (
        <h3 style={{ textAlign: "center", color: "#555" }}>
          Bạn chưa mua sản phẩm nào.
        </h3>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                marginBottom: "15px",
              }}
            >
              <h2 style={{ color: "#333" }}>🧾 Mã đơn: {order._id}</h2>
              <p style={{ fontWeight: "bold", color: "#555" }}>
                Ngày đặt: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

            <p style={{ fontWeight: "bold", color: "#1976d2", marginBottom: "10px" }}>
              Tổng tiền: {order.totalPrice.toLocaleString()} VNĐ
            </p>

            <h3 style={{ marginBottom: "10px", color: "#333" }}>Sản phẩm đã mua:</h3>
            <div style={{ paddingLeft: "10px" }}>
              {order.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "8px 0",
                    borderBottom: "1px solid #eee",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>• {item.name} x {item.quantity}</span>
                  <span style={{ fontWeight: "bold" }}>{item.price.toLocaleString()}đ</span>
                </div>
              ))}
            </div>

            {/* Nút hủy đơn */}
            {order.status === "pending" && (
              <button
                onClick={() => cancelOrder(order._id)}
                style={{
                  marginTop: "15px",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#d32f2f",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
                onMouseEnter={(e) => (e.target.style.background = "#b71c1c")}
                onMouseLeave={(e) => (e.target.style.background = "#d32f2f")}
              >
                ❌ Hủy đơn hàng
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;
