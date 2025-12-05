import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cart-updated", updateCartCount);

    return () => {
      window.removeEventListener("cart-updated", updateCartCount);
    };
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        padding: "15px 30px",
        background: "#141414",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Menu trái */}
      <div style={{ display: "flex", alignItems: "center", gap: "25px", fontSize: "16px", fontWeight: "500" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "20px", fontWeight: "700" }}>
          Adidas Store
        </Link>
        <Link to="/" style={linkStyle}>Trang chủ</Link>
        <Link to="/news" style={linkStyle}>Tin tức</Link>
      </div>

      {/* Menu phải */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* Lịch sử mua hàng */}
        {user && (
          <Link to="/order-history" style={{ ...linkStyle, fontSize: "16px" }}>
            📜 Lịch sử mua hàng
          </Link>
        )}

        {/* Giỏ hàng */}
        <div
          style={{
            position: "relative",
            cursor: "pointer",
            fontSize: "22px",
          }}
          onClick={() => navigate("/checkout")}
        >
          🛒
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-12px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 7px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {cartCount}
            </span>
          )}
        </div>

        {/* Đăng nhập / Đăng xuất */}
        {!user ? (
          <>
            <Link to="/register" style={authLinkStyle}>Đăng ký</Link>
            <Link to="/login" style={authLinkStyle}>Đăng nhập</Link>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span>Xin chào, <b>{user.name}</b></span>
            <button
              onClick={handleLogout}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "#b71c1c"}
              onMouseLeave={(e) => e.target.style.background = "red"}
            >
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

// Style riêng cho link menu
const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "5px",
  transition: "0.3s",
  fontWeight: "500",
  fontSize: "15px",
  cursor: "pointer",
};

// Style cho link đăng nhập/đăng ký
const authLinkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  background: "#1976d2",
  fontWeight: "bold",
  transition: "0.3s",
  cursor: "pointer",
};

export default Navbar;
