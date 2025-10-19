// src/layouts/LayoutHomePage.jsx
import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router";
import Noavatar from "../assets/images/Noavatar.jpg";
import { useAuth } from "../context/AuthContext";
import CayBut from "../assets/svgs/cay_but";
import AvatarModal from "./components/AvatarModal"; // ✅ Import modal (sẽ tạo ở bước sau)
import { logout } from "../firebase/auth";

const LayoutHomePage = () => {
  const { user, userData } = useAuth();

  // ✅ Khai báo state mở modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const avatarURL = userData?.avatar || Noavatar;
  const displayName = userData?.name || user?.email || "Người dùng mới";

  useEffect(() => {
    console.log("haha");
  }, [isModalOpen]);

  return (
    <div className="w-screen h-screen flex">
      {/* Sidebar */}
      <div className="w-[18%] p-4 bg-gray-200 flex flex-col items-center gap-4 relative">
        <div className="relative">
          <img
            src={avatarURL}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border border-gray-400"
          />
          {/* Nút chỉnh avatar */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute bottom-[30px] right-[40px]"
          >
            <CayBut />
          </button>
        </div>
        <div className="font-semibold">{displayName}</div>

        <Link to="/">Home</Link>
        {!user ? (
          <Link to="/login">Login / Register</Link>
        ) : (
          <div className=" flex flex-col gap-[20px] justify-center items-center">
            <Link to="/postdata">My Post</Link>

            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-[82%] p-6">
        <Outlet />
      </div>

      {/* Avatar Modal */}
      {isModalOpen && (
        <AvatarModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default LayoutHomePage;
