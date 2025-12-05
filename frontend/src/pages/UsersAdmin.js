import React, { useEffect, useState } from "react";
import axios from "axios";
import "./admin1.css"; // vẫn dùng CSS riêng nếu muốn

const UsersAdmin = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", isAdmin: false });

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Lỗi tải user:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = async () => {
    try {
      await axios.post("http://localhost:5000/api/users", form);
      alert("Thêm user thành công");
      setForm({ name: "", email: "", password: "", isAdmin: false });
      fetchUsers();
    } catch (error) {
      alert("Lỗi thêm user: " + error.response?.data?.message);
    }
  };

  const handleEdit = async () => {
    try {
      await axios.put(`http://localhost:5000/api/users/${editingUser._id}`, form);
      alert("Cập nhật user thành công");
      setEditingUser(null);
      setForm({ name: "", email: "", password: "", isAdmin: false });
      fetchUsers();
    } catch (error) {
      alert("Lỗi cập nhật user");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa user này?")) {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      alert("Đã xóa user");
      fetchUsers();
    }
  };

  const handleSelectUser = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      isAdmin: user.isAdmin,
    });
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", background: "#f4f4f9", minHeight: "100vh" }}>
      <h2 style={{ color: "#1976d2", marginBottom: "20px" }}>👥 Quản lý người dùng</h2>

      {/* Form thêm/sửa */}
      <div style={formContainerStyle}>
        <input
          type="text"
          placeholder="Tên"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={inputStyle}
        />
        <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <input
            type="checkbox"
            checked={form.isAdmin}
            onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
          />{" "}
          Admin
        </label>
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button onClick={editingUser ? handleEdit : handleAdd} style={primaryButton}>
            {editingUser ? "Cập nhật" : "Thêm"}
          </button>
          {editingUser && (
            <button onClick={() => setEditingUser(null)} style={secondaryButton}>
              Huỷ
            </button>
          )}
        </div>
      </div>

      {/* Bảng user */}
      <div style={{ marginTop: "30px", overflowX: "auto" }}>
        <table style={tableStyle}>
          <thead style={theadStyle}>
            <tr>
              <th style={thStyle}>Tên</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Admin</th>
              <th style={thStyle}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={trStyle}>
                <td style={tdStyle}>{u.name}</td>
                <td style={tdStyle}>{u.email}</td>
                <td style={tdStyle}>{u.isAdmin ? "✅" : "❌"}</td>
                <td style={tdStyle}>
                  <button onClick={() => handleSelectUser(u)} style={editButton}>Sửa</button>
                  <button onClick={() => handleDelete(u._id)} style={deleteButton}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Styles
const formContainerStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  display: "flex",
  flexWrap: "wrap",
  gap: "15px",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  flex: "1 1 200px",
};

const primaryButton = {
  padding: "8px 16px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const secondaryButton = {
  padding: "8px 16px",
  background: "#aaa",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#fff",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const theadStyle = {
  background: "#1976d2",
  color: "#fff",
};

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
};

const editButton = {
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  background: "#1976d2",
  color: "#fff",
  cursor: "pointer",
  marginRight: "5px",
};

const deleteButton = {
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  background: "red",
  color: "#fff",
  cursor: "pointer",
};

export default UsersAdmin;
