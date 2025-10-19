import React, { useState } from "react";
import { uploadToCloudinary } from "../../cloudinary/cloudinaryService";
import { auth, db } from "../../firebase/config";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const AvatarModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewURL(URL.createObjectURL(selectedFile));
    }
  };

  const handleSave = async () => {
    if (!file) {
      alert("Vui lòng chọn ảnh trước khi lưu!");
      return;
    }

    setLoading(true);

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        alert("Bạn chưa đăng nhập!");
        return;
      }

      const userId = currentUser.uid;

      // 1️⃣ Upload file lên Cloudinary để nhận URL
      const newAvatarUrl = await uploadToCloudinary(file);

      // 2️⃣ Tham chiếu đến tài liệu Firestore
      const userRef = doc(db, "users", userId);
      const docSnap = await getDoc(userRef);

      if (docSnap.exists()) {
        // ✅ Document đã tồn tại → update
        await updateDoc(userRef, {
          avatar: newAvatarUrl,
          updatedAt: new Date(),
        });
      } else {
        // ❌ Document chưa tồn tại → tạo mới
        await setDoc(userRef, {
          avatar: newAvatarUrl,
          createdAt: new Date(),
          email: currentUser.email,
        });
      }

      alert("Lưu avatar thành công!");
      onClose();
    } catch (error) {
      console.error("Lỗi lưu avatar:", error);
      alert("Có lỗi xảy ra khi lưu avatar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-md text-center">
        <h2 className="text-lg font-semibold mb-4">Cập nhật Avatar</h2>

        {previewURL ? (
          <img
            src={previewURL}
            alt="Preview"
            className="w-40 h-40 object-cover rounded-full mx-auto mb-4 border"
          />
        ) : (
          <div className="w-40 h-40 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
            Chưa chọn ảnh
          </div>
        )}

        <input type="file" onChange={handleFileChange} className="mb-4" />

        <div className="flex justify-center gap-4">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Đang lưu..." : "Lưu Avatar"}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvatarModal;
