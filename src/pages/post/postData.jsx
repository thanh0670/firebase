import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { addProduct } from "../../firebase/firebaseFunctions";
import { useAuth } from "../../context/AuthContext";
import Noavatar from "../../assets/images/Noavatar.jpg";

const PostData = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state
  const { user, userData } = useAuth();
  const navigate = useNavigate();

  const avatarURL = userData?.avatar || null;
  const displayName = userData?.email || user.email || "No Name";

  useEffect(() => {
    console.log({ userData, user });
  }, [user, userData]);
  const handlePost = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Vui lòng nhập đầy đủ tiêu đề và nội dung!");
      return;
    }

    const postData = { avatar: avatarURL, email: displayName, title, content };

    try {
      setLoading(true); // ✅ Bắt đầu loading
      await addProduct(postData);
      navigate("/");
    } catch (error) {
      console.error("Lỗi khi đăng bài:", error);
      alert("Đăng bài thất bại!");
    } finally {
      setLoading(false); // ✅ Tắt loading
    }
  };

  return (
    <div className="w-[100%] h-[100%] flex flex-col justify-start items-center">
      <div className="w-[600px] h-[400px] border border-black flex flex-col">
        <div className="flex flex-row justify-start items-center gap-[200px] mt-[20px] ml-[20px]">
          <h1>Từ</h1>
          <div className="flex flex-row justify-center items-center">
            <img
              src={avatarURL || Noavatar}
              alt="avatar"
              className="w-[30px] h-[30px] rounded-full object-cover border border-gray-400"
            />
            <div className="ml-2">{displayName}</div>
          </div>
        </div>

        <div className="w-full border border-gray-300 my-2"></div>

        <input
          type="text"
          className="border-none outline-none w-[90%] ml-[20px]"
          placeholder="Tiêu đề"
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="w-full border border-gray-300 my-2"></div>

        <textarea
          className="w-[90%] h-[100%] ml-[20px] resize-none border-none outline-none text-[20px]"
          placeholder="Nội dung"
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>

      <button
        className={`w-[150px] h-[40px] bg-green-600 text-white rounded-full mt-[40px] transition ${
          loading ? "opacity-50 cursor-not-allowed" : "hover:bg-green-700"
        }`}
        onClick={handlePost}
        disabled={loading}
      >
        {loading ? "Đang đăng..." : "Đăng Bài"}
      </button>
    </div>
  );
};

export default PostData;
