import { db, auth } from "./config.js";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

// Thêm dữ liệu
export const addProduct = async (data) => {
  const user = auth.currentUser;
  if (!user) return alert("Bạn cần đăng nhập để thêm dữ liệu!");

  await addDoc(collection(db, "products"), {
    ...data,
    createdBy: user.uid,
    createdAt: new Date(),
  });
  alert("Đăng bài thành công");
};

// Lấy dữ liệu (mọi người đều có thể xem)
export const getProducts = async () => {
  const snapshot = await getDocs(collection(db, "products"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// Sửa dữ liệu
export const updateProduct = async (id, newData) => {
  const user = auth.currentUser;
  if (!user) return alert("Bạn cần đăng nhập để cập nhật!");

  const docRef = doc(db, "products", id);
  await updateDoc(docRef, newData);
  alert("Đã cập nhật!");
};

// Xóa dữ liệu
export const deleteProduct = async (id) => {
  const user = auth.currentUser;
  if (!user) return alert("Bạn cần đăng nhập để xóa!");

  const docRef = doc(db, "products", id);
  await deleteDoc(docRef);
  alert("Đã xóa!");
};
