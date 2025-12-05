import React, { useState, useEffect } from "react";

function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "",
    stock: "",
  });
  const [editId, setEditId] = useState(null);
  const [categories, setCategories] = useState([
    "Giày","Giày nam","Giày nữ","Quần áo","Quần áo nam","Quần áo nữ",
    "Tất","Đồ trẻ em","Phụ kiện","Găng tay","Bóng"
  ]);
  const [newCategory, setNewCategory] = useState("");
  const [message, setMessage] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setMessage("❌ Lỗi khi lấy sản phẩm");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://localhost:5000/api/products/${editId}`
      : "http://localhost:5000/api/products";

    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", price: "", description: "", image: "", category: "", stock: "" });
      setEditId(null);
      fetchProducts();
      setMessage(editId ? "✅ Cập nhật sản phẩm thành công" : "✅ Thêm sản phẩm thành công");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage("❌ Lỗi khi lưu sản phẩm");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa sản phẩm này?")) return;
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
      setMessage("✅ Xóa sản phẩm thành công");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage("❌ Lỗi khi xóa sản phẩm");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setForm({ ...form, category: newCategory });
      setMessage(`✅ Thêm danh mục "${newCategory}" thành công`);
      setNewCategory("");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div style={{ padding: "25px", fontFamily: "Arial, sans-serif", background: "#f9f9f9", minHeight: "100vh" }}>
      <h2 style={{ color: "#1976d2", marginBottom: "15px" }}>👟 Quản lý sản phẩm</h2>

      {message && (
        <div style={{
          marginBottom: "15px",
          padding: "10px",
          borderRadius: "6px",
          background: "#d4edda",
          color: "#155724",
          fontWeight: "bold",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>{message}</div>
      )}

      {/* Form thêm/sửa */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "10px",
          marginBottom: "30px",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}
      >
        <input type="text" placeholder="Tên sản phẩm" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="number" placeholder="Giá" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
        <input type="text" placeholder="Ảnh (URL)" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} required />
        <input type="text" placeholder="Mô tả" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

        <div style={{ display: "flex", gap: "5px" }}>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required style={{ flex: 1 }}>
            <option value="">-- Chọn danh mục --</option>
            {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
          </select>
          <input type="text" placeholder="Thêm mới" value={newCategory} onChange={e => setNewCategory(e.target.value)} style={{ flex: 1 }} />
          <button type="button" onClick={handleAddCategory} style={{ flex: 0.5, background: "#1976d2", color: "#fff", border: "none", borderRadius: "5px" }}>➕</button>
        </div>

        <input type="number" placeholder="Tồn kho" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
        <button type="submit" style={{ background: "#1976d2", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>
          {editId ? "💾 Cập nhật" : "➕ Thêm mới"}
        </button>
      </form>

      {/* Danh sách sản phẩm */}
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
        <thead>
          <tr style={{ background: "#1976d2", color: "#fff" }}>
            <th style={{ padding: "10px" }}>Ảnh</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Danh mục</th>
            <th>Tồn kho</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.slice().sort((a,b)=>a.category.localeCompare(b.category)).map(p => (
            <tr key={p._id} style={{ borderBottom: "1px solid #ddd", transition: "0.3s" }} >
              <td>
                <img src={p.image} alt={p.name} style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "5px" }} />
              </td>
              <td>{p.name}</td>
              <td>{Number(p.price).toLocaleString()}đ</td>
              <td>{p.category}</td>
              <td>{p.stock}</td>
              <td>
                <button onClick={() => handleEdit(p)} style={{ background: "#ffcc00", border: "none", padding: "5px 10px", marginRight: "5px", cursor: "pointer", borderRadius: "5px" }}>✏️</button>
                <button onClick={() => handleDelete(p._id)} style={{ background: "#ff4444", color: "#fff", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "5px" }}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsAdmin;
