import React, { useEffect, useState } from "react";

function RevenueAdmin() {
  const [dailyRevenue, setDailyRevenue] = useState([]);
  const [customerRevenue, setCustomerRevenue] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [monthlyRevenue, setMonthlyRevenue] = useState({});
  const [yearlyRevenue, setYearlyRevenue] = useState({});

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/revenue/stats");
        const data = await res.json();
        setDailyRevenue(data.dailyRevenue);
        setCustomerRevenue(data.customerRevenue);

        // Sắp xếp sản phẩm bán chạy giảm dần
        const sortedProducts = data.topProducts.sort((a, b) => b.quantitySold - a.quantitySold);
        setTopProducts(sortedProducts);

        const monthRev = {};
        const yearRev = {};
        data.dailyRevenue.forEach((item) => {
          const date = new Date(item.date);
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
          const yearKey = `${date.getFullYear()}`;

          monthRev[monthKey] = (monthRev[monthKey] || 0) + item.total;
          yearRev[yearKey] = (yearRev[yearKey] || 0) + item.total;
        });
        setMonthlyRevenue(monthRev);
        setYearlyRevenue(yearRev);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRevenue();
  }, []);

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    flex: 1,
    minWidth: "250px",
    marginBottom: "20px",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "30px",
  };

  const thStyle = {
    borderBottom: "2px solid #1976d2",
    padding: "10px",
    textAlign: "left",
    background: "#f0f8ff",
  };

  const tdStyle = {
    borderBottom: "1px solid #eee",
    padding: "10px",
  };

  const top1Style = {
    background: "#fffae6",
    fontWeight: "700",
  };

  return (
    <div style={{ padding: "25px", fontFamily: "Arial, sans-serif", background: "#f4f4f9", minHeight: "100vh" }}>
      <h1 style={{ color: "#1976d2", marginBottom: "25px" }}>📊 Thống kê doanh thu & bán hàng</h1>

      {/* Bảng sản phẩm bán chạy */}
      <h2 style={{ color: "#1976d2", marginBottom: "10px" }}>🛒 Sản phẩm bán chạy</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Tên sản phẩm</th>
            <th style={thStyle}>Số lượng bán</th>
            <th style={thStyle}>Doanh thu</th>
          </tr>
        </thead>
        <tbody>
          {topProducts.map((p, index) => (
            <tr key={p.productId} style={index === 0 ? top1Style : {}}>
              <td style={tdStyle}>{index === 0 ? "🏆 " : ""}{p.name}</td>
              <td style={tdStyle}>{p.quantitySold}</td>
              <td style={tdStyle}>{p.totalRevenue.toLocaleString()} VNĐ</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Doanh thu theo ngày, tháng, năm */}
      <h2 style={{ color: "#1976d2", marginBottom: "10px" }}>💰 Doanh thu</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {/* Doanh thu theo ngày */}
        <div style={cardStyle}>
          <h3>Ngày</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {dailyRevenue.map((item) => (
              <li key={item.date} style={{ padding: "5px 0", borderBottom: "1px solid #eee" }}>
                {item.date}: <strong>{item.total.toLocaleString()} VNĐ</strong>
              </li>
            ))}
          </ul>
        </div>

        {/* Doanh thu theo tháng */}
        <div style={cardStyle}>
          <h3>Tháng</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {Object.entries(monthlyRevenue).map(([month, total]) => (
              <li key={month} style={{ padding: "5px 0", borderBottom: "1px solid #eee" }}>
                {month}: <strong>{total.toLocaleString()} VNĐ</strong>
              </li>
            ))}
          </ul>
        </div>

        {/* Doanh thu theo năm */}
        <div style={cardStyle}>
          <h3>Năm</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {Object.entries(yearlyRevenue).map(([year, total]) => (
              <li key={year} style={{ padding: "5px 0", borderBottom: "1px solid #eee" }}>
                {year}: <strong>{total.toLocaleString()} VNĐ</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Khách hàng mua nhiều nhất */}
      <h2 style={{ color: "#1976d2", marginBottom: "10px" }}>👤 Khách hàng mua nhiều nhất</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Tên khách hàng</th>
            <th style={thStyle}>Số đơn</th>
            <th style={thStyle}>Tổng tiền</th>
          </tr>
        </thead>
        <tbody>
          {customerRevenue.map((c, index) => (
            <tr key={c.userId} style={index === 0 ? top1Style : {}}>
              <td style={tdStyle}>{index === 0 ? "🏆 " : ""}{c.userName}</td>
              <td style={tdStyle}>{c.orders}</td>
              <td style={tdStyle}>{c.total.toLocaleString()} VNĐ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RevenueAdmin;
