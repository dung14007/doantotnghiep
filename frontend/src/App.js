// Home.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";

function Home() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [category, setCategory] = useState("Tất cả");
  const [expandedDesc, setExpandedDesc] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [addedProducts, setAddedProducts] = useState({});
  
  const navigate = useNavigate();
  const productsPerPage = 9; // 3 dòng x 3 cột

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));

    updateCartCount();
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exist = cart.find((item) => item._id === product._id);
    if (exist) exist.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    setAddedProducts((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedProducts((prev) => ({ ...prev, [product._id]: false }));
    }, 1500); // hiện "Đã thêm" 1.5s
  };

  const buyNow = (product) => {
    addToCart(product);
    navigate("/checkout");
  };

  const categories = [
    "Tất cả",
    "Quần áo nam",
    "Quần áo nữ",
    "Giày nam",
    "Giày nữ",
    "Tất",
    "Găng tay",
    "Phụ kiện",
    "Bóng",
    "Đồ trẻ em",
  ];

  const filteredProducts =
    category === "Tất cả"
      ? products
      : products.filter((p) => p.category === category);

  // Phân trang
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div>
      <Navbar cartCount={cartCount} />

      {/* Banner */}
      <div
        style={{
          width: "100%",
          height: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "url('https://cdn2.fptshop.com.vn/unsafe/800x0/hinh_nen_adidas_13_5691baeffa.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "10px",
          margin: "20px auto",
          color: "white",
        }}
      ></div>

      <h1
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
          textAlign: "center",
        }}
      >
        Adidas Store
      </h1>

      {/* Menu danh mục */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          margin: "20px 0",
          flexWrap: "wrap",
          position: "sticky",
          top: 0,
          background: "#fff",
          zIndex: 1000,
          padding: "10px 0",
          borderBottom: "1px solid #ddd",
        }}
      >
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCategory(c);
              setCurrentPage(1);
            }}
            style={{
              padding: "8px 15px",
              borderRadius: "5px",
              border: "1px solid #333",
              background: c === category ? "#333" : "#fff",
              color: c === category ? "#fff" : "#333",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* List sản phẩm */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "30px",
          padding: "0 100px 50px 100px",
          justifyContent: "center",
        }}
      >
        {currentProducts.map((p) => (
          <div
            key={p._id}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "480px",
              maxHeight: "480px",
            }}
          >
            {/* Hình ảnh */}
            <div
              style={{
                width: "100%",
                height: "200px",
                borderRadius: "10px",
                overflow: "hidden",
                marginBottom: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f5f5f5",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                  transition: "transform 0.3s",
                }}
              />
            </div>

            <h3>{p.name}</h3>

            <p style={{ fontWeight: "bold", color: "#1976d2" }}>
              {p.price.toLocaleString()} VNĐ
            </p>

            <p style={{ color: "#555", fontSize: "14px", flexGrow: 1 }}>
              {expandedDesc[p._id]
                ? p.description
                : `${p.description.slice(0, 60)}...`}
              {p.description.length > 60 && (
                <span
                  onClick={() =>
                    setExpandedDesc({
                      ...expandedDesc,
                      [p._id]: !expandedDesc[p._id],
                    })
                  }
                  style={{
                    color: "#1976d2",
                    cursor: "pointer",
                    marginLeft: "5px",
                  }}
                >
                  {expandedDesc[p._id] ? "Thu gọn" : "Xem thêm"}
                </span>
              )}
            </p>

            <p style={{ fontWeight: "bold" }}>Tồn kho: {p.stock}</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                onClick={() => buyNow(p)}
                disabled={p.stock <= 0}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "10px",
                  border: "none",
                  background: "black",
                  color: "white",
                  cursor: p.stock > 0 ? "pointer" : "not-allowed",
                }}
                onMouseEnter={(e) => (e.target.style.background = "#333")}
                onMouseLeave={(e) => (e.target.style.background = "black")}
              >
                Mua ngay
              </button>
              <button
                onClick={() => addToCart(p)}
                disabled={p.stock <= 0}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "10px",
                  border: "none",
                  background: p.stock > 0 ? "#1976d2" : "#aaa",
                  color: "white",
                  cursor: p.stock > 0 ? "pointer" : "not-allowed",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.background = p.stock > 0 ? "#145ea8" : "#aaa")
                }
                onMouseLeave={(e) =>
                  (e.target.style.background = p.stock > 0 ? "#1976d2" : "#aaa")
                }
              >
                {addedProducts[p._id] ? "Đã thêm" : p.stock > 0 ? "Thêm giỏ" : "Hết hàng"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "50px",
        }}
      >
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setCurrentPage(num)}
            style={{
              padding: "8px 12px",
              borderRadius: "5px",
              border: "1px solid #333",
              background: num === currentPage ? "#333" : "#fff",
              color: num === currentPage ? "#fff" : "#333",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div>
        <div style={{ background: "#1a1a1a", color: "#f5f5f5", padding: "30px 20px" }}>
          <h1 style={{ fontWeight: "500", padding: "0 200px", textAlign: "center" }}>
            CỬA HÀNG THỂ THAO ADIDAS – HIỆU NĂNG, PHONG CÁCH & ĐỔI MỚI TỪ NĂM 1949
          </h1>
          <p style={{ fontSize: "16px", lineHeight: "1.5", fontWeight: "500", padding: "0 200px" }}>
            Thể thao nâng cao sức khoẻ. Giúp bạn luôn tĩnh tâm. Kết nối chúng ta. Thông qua thể thao, chúng ta có sức mạnh để thay đổi cuộc sống—bằng những câu chuyện về các vận động viên truyền cảm hứng, công nghệ đột phá và bằng cách giúp bạn đứng lên và vận động.
<br />
Tìm kiếm trang phục thể thao hiệu suất cao được ứng dụng công nghệ tiên tiến nhất để giúp bạn bứt phá giới hạn. Dù bạn là một runner, cầu thủ bóng rổ, cầu thủ bóng đá hay đơn giản chỉ là người yêu thích vận động, cửa hàng thể thao của chúng tôi chính là nơi dành cho bạn. Chúng tôi giúp bạn tập luyện chăm chỉ hơn, chạy nhanh hơn và tiến xa hơn với những sản phẩm luôn đồng hành cùng từng chuyển động và mục tiêu của bạn.
<br />
Khám phá cửa hàng trực tuyến của adidas để cập nhật những bộ sưu tập mới nhất, nơi công nghệ tiên tiến hòa quyện cùng phong cách. Cửa hàng thể thao adidas mang đến trang phục hiệu năng cao cho mọi cấp độ—dù bạn là vận động viên chuyên nghiệp, người yêu thể thao hay chỉ mới bắt đầu hành trình tập luyện. Với cửa hàng trực tuyến của chúng tôi, bạn có thể tiếp cận những trang bị mới nhất, được thiết kế để chuyển động, dù bạn ở bất kỳ đâu.
<br />
Cửa hàng thể thao adidas không chỉ là nơi mua sắm—đây còn là không gian dành cho những người sáng tạo muốn nâng tầm cuộc chơi và định nghĩa lại giới hạn của bản thân. Tại adidas, chúng tôi hợp tác với những tên tuổi hàng đầu trong ngành để cùng sáng tạo, đảm bảo từng món đồ không chỉ hỗ trợ vận động mà còn thể hiện cá tính và phong cách sống năng động. Dù môn thể thao của bạn là gì, cửa hàng thể thao adidas luôn sẵn sàng đồng hành, giúp bạn tiến từng bước vững chắc trên hành trình chinh phục đỉnh cao.
   
          </p>
        </div>

        {/* Phần danh mục */}
        <div style={{ background: "#f9f9f9", color: "#333", padding: "40px 20px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              justifyContent: "space-between",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
           
      {/* Sản phẩm */}
      <div>
        <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>SẢN PHẨM</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "1.8" }}>
          <li>Giày</li>
          <li>Quần áo</li>
          <li>Phụ kiện</li>
          <li>Hàng Mới Về</li>
          <li>Release Dates</li>
          <li>Top Sellers</li>
          <li>Member exclusives</li>
          <li>Outlet</li>
        </ul>
      </div>

      {/* Thể thao */}
      <div>
        <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>THỂ THAO</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "1.8" }}>
          <li>Chạy</li>
          <li>Đánh gôn</li>
          <li>Gym & Training</li>
          <li>Bóng đá</li>
          <li>Bóng Rổ</li>
          <li>Quần vợt</li>
          <li>Ngoài trời</li>
          <li>Bơi lội</li>
          <li>Motorsport</li>
        </ul>
      </div>

      {/* Bộ sưu tập */}
      <div>
        <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>BỘ SƯU TẬP</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "1.8" }}>
          <li>Pharrell Williams</li>
          <li>Ultra Boost</li>
          <li>Pureboost</li>
          <li>Predator</li>
          <li>Superstar</li>
          <li>Stan Smith</li>
          <li>NMD</li>
          <li>Adicolor</li>
        </ul>
      </div>

      {/* Thông tin & hỗ trợ */}
      <div>
        <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>THÔNG TIN VỀ CÔNG TY</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "1.8" }}>
          <li>Giới Thiệu Về Chúng Tôi</li>
          <li>Cơ Hội Nghề Nghiệp</li>
          <li>Tin tức</li>
          <li>adidas stories</li>
        </ul>
        <h3 style={{ fontWeight: "bold", margin: "20px 0 10px 0" }}>HỖ TRỢ</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "1.8" }}>
          <li>Trợ Giúp</li>
          <li>Công cụ tìm kiếm cửa hàng</li>
          <li>Biểu Đồ Kích Cỡ</li>
          <li>Thanh toán</li>
          <li>Giao hàng</li>
          <li>Trả Hàng & Hoàn Tiền</li>
          <li>Khuyến mãi</li>
          <li>Trợ Giúp Dịch Vụ Khách Hàng</li>
        </ul>
      </div>
    </div>
  </div>
        

        {/* Phần bản quyền */}
        <div style={{ background: "#111", color: "#fff", padding: "20px", textAlign: "center", fontSize: "14px" }}>
          <p>THEO DÕI CHÚNG TÔI | Cài Đặt Cookie | Chính sách Bảo mật | Điều Khoản và Điều Kiện</p>
          <p>© 2025 Công ty TNHH adidas Việt Nam</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
