import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import MatMo from "../../assets/svgs/mat_mo";
import MatNham from "../../assets/svgs/mat_nham";
import { login } from "../../firebase/auth";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("username:", username);
  }, [username]);

  useEffect(() => {
    console.log("password:", password);
  }, [password]);

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      await login(username, password);
      alert("Đăng nhập thành công!");
      navigate("/"); // về trang chủ
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      alert("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-[300px] border border-black flex flex-col items-center p-[20px] gap-[20px] bg-white rounded-xl shadow-md">
        <h1 className="text-[20px] font-bold">Login</h1>

        {/* Username */}
        <input
          type="text"
          className="border border-black h-[40px] w-[220px] px-3 rounded-lg focus:outline-none"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password + Icon Mắt */}
        <div className="relative w-[220px]">
          <input
            type={showPassword ? "text" : "password"}
            className="border border-black h-[40px] w-full px-3 pr-10 rounded-lg focus:outline-none"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <MatMo /> : <MatNham />}
          </button>
        </div>

        <button
          onClick={handleLogin}
          className="w-[150px] h-[40px] bg-green-600 text-white rounded-full flex justify-center items-center hover:bg-green-700 transition"
        >
          Đăng Nhập
        </button>

        <div className="flex flex-row gap-[6px] text-[15px]">
          <p>Nếu chưa có tài khoản?</p>
          <Link to="/Register" className="text-red-600 hover:underline">
            Đăng Ký
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
