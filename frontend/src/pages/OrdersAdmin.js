import React, { useEffect, useState } from "react";

function OrdersAdmin() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Lỗi fetch đơn hàng:", err));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", background: "#f4f4f9", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px", color: "#1976d2" }}>🛒 Quản lý đơn hàng</h2>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <thead style={{ background: "#1976d2", color: "white" }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Khách hàng</th>
              <th style={thStyle}>Tổng tiền</th>
              <th style={thStyle}>Ngày tạo</th>
              <th style={thStyle}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "15px" }}>Không có đơn hàng</td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o._id} style={trStyle}>
                  <td style={tdStyle}>{o._id}</td>
                  <td style={tdStyle}>{o.customerName}</td>
                  <td style={tdStyle}>{o.totalPrice?.toLocaleString()}₫</td>
                  <td style={tdStyle}>{new Date(o.createdAt).toLocaleString()}</td>
                  <td style={tdStyle}>
                    <button
                      style={buttonStyle}
                      onClick={() => alert(`Chi tiết đơn hàng ${o._id}`)}
                    >
                      Chi tiết
                    </button>
                    <button
                      style={{ ...buttonStyle, background: "red", marginLeft: "8px" }}
                      onClick={() => alert(`Hủy đơn ${o._id}`)}
                    >
                      Hủy
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "12px 15px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px 15px",
  borderBottom: "1px solid #eee",
};

const trStyle = {
  transition: "background 0.3s",
  cursor: "pointer",
};

const buttonStyle = {
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  background: "#1976d2",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "500",
  transition: "0.3s",
};

export default OrdersAdmin;
