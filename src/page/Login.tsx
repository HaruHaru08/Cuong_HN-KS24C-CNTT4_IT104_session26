// import React from "react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

enum Role {
  ADMIN = "Admin",
  USER = "User",
}
interface User {
  email: string;
  password: string;
  role: string;
}
export default function Login() {
  const [user] = useState<User>({
    email: "admin123@gmail.com",
    password: "123456789",
    role: Role.ADMIN,
  });
  const [form, setForm] = useState<User>({
    email: "",
    password: "",
    role: "",
  });
  const navigate = useNavigate();
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      form.email === user.email &&
      form.password === user.password &&
      form.role === user.role
    ) {
      navigate("/account");
    } else {
      alert("Email hoặc Mật Khẩu Sai Hoặc Bạn Không có quyền đăng nhập");
      setForm({
        email: "",
        password: "",
        role: "",
      });
    }
  };
  return (
    <div>
      <h1>Trang Dang Nhap</h1>
      <form style={{ width: "200px" }} onSubmit={handleSubmit}>
        <p style={{ textAlign: "center" }}>Đăng Nhập</p>
        <div>
          <input
            type="text"
            placeholder="Nhập email"
            style={{ marginBottom: "10px", width: "200px" }}
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <br />
          <input
            type="text"
            placeholder="Nhập mật khẩu"
            style={{ marginBottom: "10px", width: "200px" }}
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          <br />
          <select
            name="role"
            value={form.role}
            style={{ width: "208px", marginBottom: "10px" }}
            onChange={handleChange}
          >
            <option value="">--Chọn quyền--</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
          <br />
          <button
            style={{
              width: "210px",
              backgroundColor: "#ffffff",
              border: "1px solid #edeff1",
            }}
          >
            Đăng Nhập
          </button>
        </div>
      </form>
    </div>
  );
}
