import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);

    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      alert("Bạn cần đăng nhập trước khi thanh toán!");
      navigate("/login");
      return;
    }
    setUser(savedUser);
  }, [navigate]);

  const updateQuantity = (id, amount) => {
    const updated = cart.map((item) => {
      if (item._id === id) {
        const newQty = item.quantity + amount;
        return { ...item, quantity: Math.max(1, Math.min(newQty, item.stock)) };
      }
      return item;
    });
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleCheckout = async () => {
    if (!user) return alert("Bạn cần đăng nhập để thanh toán!");
    if (cart.length === 0) return alert("Giỏ hàng đang trống!");

    try {
      const orderData = { userId: user._id, userName: user.name, cart };
      const res = await fetch("http://localhost:5000/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Thanh toán thất bại!");
      alert("Thanh toán thành công!");
      localStorage.removeItem("cart");
      navigate("/");
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Lỗi server, vui lòng thử lại!");
    }
  };

  return (
    <div style={{ padding: "30px", background: "#f9f9f9", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#1976d2", marginBottom: "30px" }}>🧾 Thanh toán</h1>

      {cart.length === 0 ? (
        <h3 style={{ textAlign: "center", color: "#555" }}>Giỏ hàng trống</h3>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {cart.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "15px",
                gap: "20px",
                borderRadius: "12px",
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: "0 0 5px" }}>{item.name}</h3>
                <p style={{ margin: "0 0 10px" }}>Giá: <strong>{item.price.toLocaleString()} VNĐ</strong></p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button
                    onClick={() => updateQuantity(item._id, -1)}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#1976d2",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, 1)}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#1976d2",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    +
                  </button>
                  <span style={{ color: "gray" }}>(Kho: {item.stock})</span>
                </div>
              </div>
              <button
                onClick={() => removeItem(item._id)}
                style={{
                  background: "#ff4444",
                  color: "#fff",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                X
              </button>
            </div>
          ))}

          <div
            style={{
              marginTop: "20px",
              padding: "20px",
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ margin: 0 }}>Tổng tiền: <span style={{ color: "green" }}>{total.toLocaleString()} VNĐ</span></h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={handleCheckout}
                style={{
                  padding: "12px 25px",
                  borderRadius: "8px",
                  border: "none",
                  background: "green",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                ✅ Thanh toán
              </button>
              <button
                onClick={() => navigate("/")}
                style={{
                  padding: "12px 25px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#777",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                ⬅ Quay về
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;
