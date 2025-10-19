import React, { useState } from "react";
import { Link, useNavigate } from "react-router"; // ✅ sửa import đúng
import MatMo from "../../assets/svgs/mat_mo";
import MatNham from "../../assets/svgs/mat_nham";
import { register } from "../../firebase/auth";

const ResPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorConfirmPwd, setErrorConfirmPwd] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    let isValid = true;

    // Reset lỗi trước khi kiểm tra lại
    setErrorEmail("");
    setErrorPassword("");
    setErrorConfirmPwd("");

    if (!email.endsWith("@gmail.com")) {
      setErrorEmail("Email phải kết thúc bằng @gmail.com");
      isValid = false;
    }

    if (password.length < 6) {
      setErrorPassword("Mật khẩu phải có ít nhất 6 ký tự");
      isValid = false;
    }

    if (password !== confirmPwd) {
      setErrorConfirmPwd("Mật khẩu nhập lại không khớp");
      isValid = false;
    }

    if (!isValid) return;

    try {
      const user = await register(email, password);
      if (user) {
        alert("Đăng ký thành công!");
        navigate("/");
      }
    } catch (error) {
      setErrorEmail("Email này đã được đăng ký hoặc không hợp lệ");
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50">
      <div className="w-[320px] border border-gray-300 flex flex-col items-center p-6 gap-4 bg-white rounded-xl shadow-md">
        <h1 className="text-[22px] font-bold">Đăng Ký</h1>

        {/* Email */}
        <div className="w-[220px] flex flex-col gap-1">
          <input
            type="email"
            className={`border h-[40px] w-full px-3 rounded-lg focus:outline-none ${
              errorEmail ? "border-red-500" : "border-black"
            }`}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errorEmail && (
            <p className="text-red-500 text-sm mt-1">{errorEmail}</p>
          )}
        </div>

        {/* Password */}
        <div className="relative w-[220px] flex flex-col gap-1">
          <input
            type={showPassword ? "text" : "password"}
            className={`border h-[40px] w-full px-3 rounded-lg pr-10 focus:outline-none ${
              errorPassword ? "border-red-500" : "border-black"
            }`}
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[10px]"
          >
            {showPassword ? <MatMo /> : <MatNham />}
          </button>
          {errorPassword && (
            <p className="text-red-500 text-sm mt-1">{errorPassword}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="relative w-[220px] flex flex-col gap-1">
          <input
            type={showConfirmPwd ? "text" : "password"}
            className={`border h-[40px] w-full px-3 rounded-lg pr-10 focus:outline-none ${
              errorConfirmPwd ? "border-red-500" : "border-black"
            }`}
            placeholder="Nhập lại mật khẩu"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            className="absolute right-3 top-[10px]"
          >
            {showConfirmPwd ? <MatMo /> : <MatNham />}
          </button>
          {errorConfirmPwd && (
            <p className="text-red-500 text-sm mt-1">{errorConfirmPwd}</p>
          )}
        </div>

        {/* Nút đăng ký */}
        <button
          onClick={handleRegister}
          className="w-[150px] h-[40px] bg-green-600 text-white rounded-full hover:bg-green-700 transition"
        >
          Đăng Ký
        </button>

        {/* Chuyển hướng đăng nhập */}
        <div className="flex flex-row gap-1 text-[15px]">
          <p>Bạn đã có tài khoản?</p>
          <Link to="/Login" className="text-red-600 hover:underline">
            Đăng Nhập
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResPage;
