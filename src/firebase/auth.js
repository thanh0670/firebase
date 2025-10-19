import { auth } from "./config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

// Đăng ký tài khoản mới

export const register = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("Đăng ký thành công:", userCredential.user.email);
    return userCredential.user; // ✅ trả về user
  } catch (error) {
    console.error("Lỗi đăng ký:", error.message);
    throw error; // ✅ ném lỗi để xử lý bên ngoài
  }
};

// Đăng nhập
export const login = async (email, password) => {
  const user = await signInWithEmailAndPassword(auth, email, password);
  console.log("Đăng nhập thành công:", user.user.email);
};

// Đăng xuất
export const logout = async () => {
  try {
    await signOut(auth);
    console.log("Đã đăng xuất");
    alert("Bạn đã đăng xuất!");
  } catch (error) {
    console.error("Lỗi khi đăng xuất:", error);
  }
};

// check user đã đăng nhập chưa
export const checkUserLogin = (callback) => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log("Người dùng đã đăng nhập:", user.email);
      callback(user);
    } else {
      console.log("Chưa đăng nhập");
      callback(null);
    }
  });
};
