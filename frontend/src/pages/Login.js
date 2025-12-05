import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", form);
      const user = res.data.user;
      const token = res.data.token;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      alert("Đăng nhập thành công!");

      if (user.isAdmin) navigate("/admin");
      else navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi đăng nhập");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Bên trái: ảnh */}
      <div
        style={{
          flex: 1,
          
          backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD0qRKzH7KdrzLe1ESZToeQXE6PeYiwLwZvA&s')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Bên phải: form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f5f5f5",
          padding: "20px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#fff",
            padding: "40px 30px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <h1 style={{ textAlign: "center", color: "#1976d2", marginBottom: "20px" }}>
            ADIDAS STORE
          </h1>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#1976d2",
              color: "#fff",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#1565c0")}
            onMouseLeave={(e) => (e.target.style.background = "#1976d2")}
          >
            Đăng nhập
          </button>
          <p style={{ fontSize: "14px", color: "#555", textAlign: "center" }}>
            Chưa có tài khoản?{" "}
            <Link to="/register" style={{ color: "#1976d2", fontWeight: "bold" }}>
              Đăng ký
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
