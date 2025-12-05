import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user.js"; // đường dẫn tới model User
import dotenv from "dotenv";
dotenv.config();

const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/adidas";

async function seedAdmin() {
  try {
    await mongoose.connect(MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Đã kết nối MongoDB");

    const adminEmail = "admin@gmail.com";
    const password = "admin123"; // mật khẩu mặc định
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      // Admin đã tồn tại → cập nhật password
      await User.updateOne(
        { email: adminEmail },
        { $set: { password: hashedPassword, isAdmin: true } }
      );
      console.log("Admin đã tồn tại. Password được cập nhật thành:", password);
    } else {
      // Admin chưa có → tạo mới
      const admin = new User({
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        isAdmin: true,
      });
      await admin.save();
      console.log("Admin mới đã được tạo:");
      console.log("Email:", adminEmail);
      console.log("Password:", password);
    }
  } catch (err) {
    console.error("Lỗi khi tạo/update admin:", err);
  } finally {
    mongoose.disconnect();
  }
}

// Gọi hàm
seedAdmin();
